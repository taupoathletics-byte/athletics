import { useEffect, useMemo, useRef, useState } from 'react'
import { Copy, KeyRound, Printer, Search } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { buttonVariants } from '@/components/ui/button'
import { historySeasons } from '@/data/history'
import { athleteModel, formatSeason } from '@/lib/results'
import type { FamilyMember, ResultRow } from '@/lib/results'
import { AllResults } from '@/components/results/AllResults'
import { ComparisonView } from '@/components/results/ComparisonView'
import { PersonalBests } from '@/components/results/PersonalBests'
import { PrintRecord } from '@/components/results/PrintRecord'
import { ProgressView } from '@/components/results/ProgressView'

const CURRENT_SEASON = '2026-27'
type View = 'progress' | 'comparison' | 'all'

export default function MyResults() {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'ok'>('idle')
  const [message, setMessage] = useState('')
  const [data, setData] = useState<{ members: FamilyMember[]; records: ResultRow[] }>({ members: [], records: [] })

  const [showLookup, setShowLookup] = useState(false)
  const [lookupFirst, setLookupFirst] = useState('')
  const [lookupLast, setLookupLast] = useState('')
  const [lookupDob, setLookupDob] = useState('')
  const [lookupStatus, setLookupStatus] = useState<'idle' | 'loading' | 'error' | 'ok'>('idle')
  const [lookupMessage, setLookupMessage] = useState('')
  const [foundCode, setFoundCode] = useState('')
  const [foundFirst, setFoundFirst] = useState('')
  const [copied, setCopied] = useState(false)
  const [view, setView] = useState<View>('progress')
  const [showRecords, setShowRecords] = useState(false)
  const [printTarget, setPrintTarget] = useState<number | null>(null)
  const resultsRef = useRef<HTMLDivElement>(null)

  // The emailed link ends "#code=ABCD2345". The part after "#" never reaches a
  // server or log; take the code from it, then clear it from the address bar
  // so it isn't left in history or a shared screenshot.
  useEffect(() => {
    const m = window.location.hash.match(/code=([A-Za-z0-9 ]+)/)
    if (!m) return
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setCode(m[1])
    void lookup(m[1])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  useEffect(() => {
    if (printTarget == null) return
    document.body.dataset.printing = '1'
    const reset = () => {
      delete document.body.dataset.printing
      setPrintTarget(null)
    }
    window.addEventListener('afterprint', reset, { once: true })
    const timer = window.setTimeout(() => window.print(), 60)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('afterprint', reset)
      delete document.body.dataset.printing
    }
  }, [printTarget])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    await lookup(code)
  }

  async function lookup(raw: string) {
    const c = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, '')
    if (c.length < 6) {
      setStatus('error')
      setMessage('Enter the access code you were given.')
      return
    }
    setStatus('loading')
    setMessage('')
    try {
      const seasons = [...new Set([...historySeasons, CURRENT_SEASON])].join(',')
      const res = await fetch(`/api/myrecords?seasons=${encodeURIComponent(seasons)}`, {
        headers: { 'X-Access-Code': c },
      })
      const json = await res.json().catch(() => ({}))
      if (res.status === 404) {
        setStatus('error')
        setMessage(json.error || 'No family matches that access code.')
        return
      }
      if (!res.ok) {
        setStatus('error')
        setMessage(json.error || 'Could not load your results. Try again shortly.')
        return
      }
      setData({ members: json.members || [], records: json.records || [] })
      setStatus('ok')
    } catch {
      setStatus('error')
      setMessage('Could not reach the results service. Try again shortly.')
    }
  }

  async function findCode(e: React.FormEvent) {
    e.preventDefault()
    setLookupStatus('loading')
    setLookupMessage('')
    try {
      const res = await fetch('/api/myrecords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName: lookupFirst, lastName: lookupLast, birthDate: lookupDob }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setLookupStatus('error')
        setLookupMessage(json.error || 'No member matches those details. Check the spelling and date of birth.')
        return
      }
      setLookupStatus('ok')
      setFoundCode(json.code || '')
      setFoundFirst(json.firstName || '')
    } catch {
      setLookupStatus('error')
      setLookupMessage('Could not reach the results service. Try again shortly.')
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(foundCode)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  async function viewResults() {
    if (!foundCode) return
    setShowLookup(false)
    setCode(foundCode)
    await lookup(foundCode)
    resultsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const latestDate = useMemo(() => data.records.map((r) => r.date).filter(Boolean).sort().pop() || '', [data.records])
  const models = useMemo(
    () => data.members.map((member) => athleteModel(member, data.records, latestDate)).filter((model) => model.rows.length > 0),
    [data.members, data.records, latestDate],
  )
  const familyRows = useMemo(() => models.flatMap((model) => model.rows), [models])
  const familyNames = data.members.map((m) => m.name).join(', ')

  return (
    <>
      <div className="print:hidden">
        <PageHero
          eyebrow="Athletes & families"
          title="My Results"
          subtitle="Enter your family access code to see your children's recorded results."
          photo={35}
        />

        <section className="container-page section-pad">
          <form onSubmit={submit} className="mx-auto max-w-xl rounded-xl bg-white p-gutter-md shadow-soft">
            <div className="flex items-center gap-2 text-primary">
              <KeyRound className="h-5 w-5" aria-hidden />
              <label htmlFor="code" className="font-semibold text-on-surface">
                Access code
              </label>
            </div>
            <p className="mt-1 text-sm text-on-surface-variant">
              Your family access code is the same for every child in your family. Can&rsquo;t find it? Look it up below with
              your child&rsquo;s name and date of birth.
            </p>
            <div className="mt-3 flex gap-2">
              <input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. K7XQ2MP9"
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 rounded-lg border-2 border-outline-variant bg-white px-4 py-2.5 font-mono text-lg uppercase tracking-widest text-on-surface outline-none transition-colors focus:border-primary"
              />
              <button type="submit" className={buttonVariants({ size: 'lg' })} disabled={status === 'loading'}>
                {status === 'loading' ? '…' : 'View'}
              </button>
            </div>
            {status === 'error' && <p className="mt-3 text-sm font-semibold text-error">{message}</p>}
          </form>

          <div className="mx-auto mt-4 max-w-xl text-center">
            <button
              type="button"
              onClick={() => setShowLookup((v) => !v)}
              className="text-sm font-semibold text-primary underline underline-offset-2 hover:no-underline"
            >
              Can&rsquo;t find your access code?
            </button>
          </div>

          {showLookup && (
            <form onSubmit={findCode} className="mx-auto mt-4 max-w-xl rounded-xl bg-white p-gutter-md shadow-soft">
              <div className="flex items-center gap-2 text-primary">
                <Search className="h-5 w-5" aria-hidden />
                <h2 className="font-semibold text-on-surface">Find your access code</h2>
              </div>
              <p className="mt-1 text-sm text-on-surface-variant">
                Enter one child&rsquo;s details to look up your family&rsquo;s code.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="lookup-first" className="text-sm font-semibold text-on-surface">
                    First name
                  </label>
                  <input
                    id="lookup-first"
                    value={lookupFirst}
                    onChange={(e) => setLookupFirst(e.target.value)}
                    autoComplete="off"
                    className="mt-1 w-full rounded-lg border-2 border-outline-variant bg-white px-4 py-2.5 text-on-surface outline-none transition-colors focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="lookup-last" className="text-sm font-semibold text-on-surface">
                    Last name
                  </label>
                  <input
                    id="lookup-last"
                    value={lookupLast}
                    onChange={(e) => setLookupLast(e.target.value)}
                    autoComplete="off"
                    className="mt-1 w-full rounded-lg border-2 border-outline-variant bg-white px-4 py-2.5 text-on-surface outline-none transition-colors focus:border-primary"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="lookup-dob" className="text-sm font-semibold text-on-surface">
                    Date of birth
                  </label>
                  <input
                    id="lookup-dob"
                    type="date"
                    value={lookupDob}
                    onChange={(e) => setLookupDob(e.target.value)}
                    className="mt-1 w-full rounded-lg border-2 border-outline-variant bg-white px-4 py-2.5 text-on-surface outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`${buttonVariants({ size: 'lg' })} mt-4 w-full`}
                disabled={lookupStatus === 'loading'}
              >
                {lookupStatus === 'loading' ? 'Looking up…' : 'Find code'}
              </button>
              {lookupStatus === 'error' && <p className="mt-3 text-sm font-semibold text-error">{lookupMessage}</p>}

              {lookupStatus === 'ok' && (
                <div className="mt-4 rounded-lg bg-surface-container-low p-4 text-center">
                  <p className="text-sm text-on-surface-variant">
                    Your family access code{foundFirst ? ` for ${foundFirst}` : ''} is
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold uppercase tracking-[0.2em] text-primary">{foundCode}</p>
                  <div className="mt-3 flex flex-wrap justify-center gap-3">
                    <button type="button" onClick={copyCode} className={buttonVariants({ variant: 'outline' })}>
                      <Copy className="mr-1.5 h-4 w-4" aria-hidden />
                      {copied ? 'Copied' : 'Copy code'}
                    </button>
                    <button type="button" onClick={viewResults} className={buttonVariants({})}>
                      View my results
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}

          {status === 'ok' && (
            <div ref={resultsRef} className="mx-auto mt-8 max-w-5xl">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-on-surface">Your family&rsquo;s results</h2>
                  <p className="mt-1 text-sm text-on-surface-variant">{familyNames}</p>
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
                  <input
                    type="checkbox"
                    checked={showRecords}
                    onChange={(e) => setShowRecords(e.target.checked)}
                    className="h-4 w-4 rounded border-outline-variant text-primary"
                  />
                  Show club records
                </label>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-b border-outline-variant" role="tablist" aria-label="Results views">
                {(['progress', 'comparison', 'all'] as View[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={view === tab}
                    onClick={() => setView(tab)}
                    className={`-mb-px border-b-2 px-3 py-2 text-sm font-semibold capitalize transition-colors ${
                      view === tab
                        ? 'border-signal text-signal'
                        : 'border-transparent text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab === 'all' ? 'All results' : tab}
                  </button>
                ))}
                <p className="w-full pb-2 text-xs text-on-surface-variant sm:ml-auto sm:w-auto">
                  Track times are hand-timed. Distances are in metres.
                </p>
              </div>

              {view === 'all' ? (
                <div className="mt-5">
                  <AllResults rows={familyRows} showAthlete />
                </div>
              ) : (
                <div className="mt-6 space-y-10">
                  {models.map((model, index) => (
                    <section key={model.member.name} aria-labelledby={`athlete-${index}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 id={`athlete-${index}`} className="text-xl font-bold text-on-surface">
                            {model.member.name}
                          </h3>
                          <p className="text-sm text-on-surface-variant">
                            Grade {model.member.grade || '—'} · {model.member.gender || '—'}
                            {model.seasons.length ? ` · ${formatSeason(model.seasons[model.seasons.length - 1])}` : ''}
                          </p>
                        </div>
                        <button type="button" onClick={() => setPrintTarget(index)} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                          <Printer className="h-4 w-4" aria-hidden />
                          Print my season
                        </button>
                      </div>

                      <div className="mt-4">
                        <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Personal bests</h4>
                        <PersonalBests member={model.member} pbs={model.pbs} showRecords={showRecords} />
                      </div>

                      <div className="mt-6">
                        {view === 'progress' ? (
                          <ProgressView member={model.member} groups={model.progress} showRecords={showRecords} />
                        ) : (
                          <ComparisonView member={model.member} comparison={model.comparison} showRecords={showRecords} />
                        )}
                      </div>
                    </section>
                  ))}
                </div>
              )}

              {!models.length && (
                <p className="mt-4 rounded-xl bg-white p-gutter-sm text-on-surface-variant shadow-soft">
                  No results recorded yet — they&rsquo;ll appear here as the season progresses.
                </p>
              )}
            </div>
          )}
        </section>
      </div>

      {models.map((model, index) => (
        <PrintRecord key={`print-${model.member.name}`} model={model} target={printTarget === index} />
      ))}
    </>
  )
}
