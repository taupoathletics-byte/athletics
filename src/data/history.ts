/**
 * Historical club-night measurements, imported from the club's spreadsheets.
 * GENERATED FILE — edit the CSV and re-run:
 *   node scripts/import_measurements.mjs data/measurements/2024-25.csv data/measurements/2025-26.csv
 *
 * These are marks recorded before a season was entered in Notion, so athlete
 * names are matched to current members by their normalized name (spelling
 * variants between the sheets are merged). Athletes who are no longer
 * registered still appear here but cannot sign in (access codes come from
 * Notion membership).
 */

export interface HistoryMark {
  event: string
  date: string
  result: string
  /** e.g. "2025-26" */
  season: string
}

export interface AthleteHistory {
  name: string
  marks: HistoryMark[]
}

export const history: AthleteHistory[] = [
  {
    "name": "Abhijot Sing",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "19:66",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:40:62",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.55",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "39.04",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:06:6",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "13.21",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.2",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:63",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Addie Lee",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:82",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:33:64",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.56",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.79",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "7:51:81",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "10.81",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.05",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "18.46",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "38.69",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Agam Schneider",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "19:50",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:52:73",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "1.76",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.24",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "12.29",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "6.4",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.8",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "20.86",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "51.81",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "1.85",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "12:63",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Alexandra Murphy",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:00",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:28:41",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.73",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.87",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "9.54",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "10.41",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.1",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "16.70",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "40.14",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:36:5",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "9.57",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.38",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:32",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Alice Waterworth",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.39",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Allyson Thompson",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "22:12",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "2:12:92",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "1.53",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.14",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "52.90",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Amy Powell",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.68",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "21.39",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "54.55",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Arbie Weston",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "19:33",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:48:30",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.28",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "2.39",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "12.24",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "7.3",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.85",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "47.67",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:59:6",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.1",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Archer Tattle",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "21:15",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "2:02:11",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.32",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.13",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "47.13",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Archie Colvin",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "14:90",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:30:98",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.67",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "8:02:13",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "10.98",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "16.10",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:90",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Ari Houghton Smith",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.23",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Arizona Keys",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "15.2",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.16",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:26:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.32",
        "season": "2024-25"
      },
      {
        "event": "1500m",
        "date": "2025-02-13",
        "result": "7:48:55",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "31..32",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "4.08",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "12.1",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "13:60",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:16:09",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "4.36",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "14.52",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "31.19",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:17:7",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "14.44",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "4.04",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Arlo Alker",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "13.11",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Arlo Anderson",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:64",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:28:15",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.99",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.75",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "9.98",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "10.02",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.95",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "36.55",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:23:1",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.73",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:87",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Aubrey Ferris",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.78",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Austin Pask",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "13.18",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.4",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "2:51:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.87",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "27.83",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "16.81",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:14:89",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "12:09",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:13:23",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "5.07",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "7.18",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "5:36:05",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "17.32",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.65",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "27.87",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "2:48:92",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "21.11",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "4.98",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Beauden Turnbull",
    "marks": [
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:45:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.96",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "33.75",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-02-20",
        "result": "1.1",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.57",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "15.74",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:24:20",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "14:04",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:32:01",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "4",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.69",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "19.29",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.15",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "15.10",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "32.81",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "20.1",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "8:70",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Bella Mason",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "20.98",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.08",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.87",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "19.43",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "53.72",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.9",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "3.55",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:43:96",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "17:96",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:57:28",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.2",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "1.79",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.74",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "3.74",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.8",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "44.89",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:59:7",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.13",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:50",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Benjamin King",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.8",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:56:85",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.25",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "19.81",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "40.61",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "10.61",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:37:66",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "17:34",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:35:34",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.25",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.17",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:43:19",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.25",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "18.91",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "44.69",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Benji Farrar",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.31",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "5:13:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.31",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.33",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "16.48",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Billy Alker",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.56",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Bodhi Mends",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "19:15",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:42:96",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.48",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.29",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.11",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "6.18",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.8",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "41.81",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:48:0",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.44",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Braxton Mansfield",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.72",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.76",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "4:18:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.21",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "17.55",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Brody Stulen",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:54",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:33:10",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.52",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.82",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Brooke Mercer",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "14.89",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.16",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.6",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "20.24",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "13:22",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:45:72",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "7.91",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "18.52",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.2",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "13.67",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:12:00",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "25.53",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.58",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "8:69",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Brooks Harrison",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.87",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Campbell Sinclair",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "14.7",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.91",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "40.94",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.54",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "10.55",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:90",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:32:81",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.94",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.09",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Cara Wills",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "17.5",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.64",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "42.15",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Carter Nagel",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.16",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:30:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.61",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "36.66",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.6",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "13.74",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:33:89",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Carter Swetman",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.26",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Chance Anker",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.99",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:35:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.18",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "35.82",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-02-20",
        "result": "1",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.4",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "14.96",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:23:37",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:54",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:25:54",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.67",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.86",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:26:99",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "16.19",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "37.98",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Chloe Dumble",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "19.19",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.94",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.9",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.35",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "35.57",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.7",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "2:04:78",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Cierra Brand",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:54",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:44:38",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.65",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.28",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "19.31",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "39.54",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:32:06",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.63",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Clara Reedy",
    "marks": [
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.03",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Connor White",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "15.83",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:05:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.42",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "35.24",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-02-20",
        "result": "1.05",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.17",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "13.35",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:23:12",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:34",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:22:18",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.83",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.55",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:16:49",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "16.25",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.2",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "16.04",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "32.81",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "2:59:1",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "16.87",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.63",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:75",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Cooper Sheehan",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "17:35",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.23",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.57",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.08",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.2",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.95",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "17.61",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "38.21",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Daisy Bennett",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "23:17",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:52:73",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "1.56",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "2.8",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "14.35",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "5.11",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "13:40",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "David Haver",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.07",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.98",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "34.16",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.52",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "12.6",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Donovan Wallace",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:56",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:32:04",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.26",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.22",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "5:58:52",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "14.23",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.1",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Dylan Fullwood",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.65",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.35",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.92",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:23:09",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "7.21",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "16.97",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "37.52",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "20.56",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:24:91",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:37",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:21:95",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.38",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.27",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:06:66",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "17.85",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "17.12",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Ella Durno",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "19.67",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.77",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "5.03",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "2:04:20",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Ella Mutton",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "19.64",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.2",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.8",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.18",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "2:10:39",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Ella Rathbone",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "26.27",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.76",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "21.31",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "5.29",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "3:12:00",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "23:60",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "2:00:68",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "1.35",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "2.89",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "13.45",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "5.36",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.8",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:19:7",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "1.92",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Elsie Fisher",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "21:54",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:59:36",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "1.73",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.51",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "13.34",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "6",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.8",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "49.85",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Emmett Bond",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.79",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:02:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.87",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "35.79",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.5",
        "season": "2024-25"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:12:83",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "13.61",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.15",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "14.16",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "32.58",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:01:06",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "18.96",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.3",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:37",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Emmy Reedy",
    "marks": [
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.69",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Ethan Lang",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:28",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:15:90",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.04",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:05:41",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "19.13",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.15",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "13.91",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "32.21",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "2:57:38",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "20.59",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:04",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Ethan Main",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "18.39",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "4:09:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.59",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "36.22",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-02-20",
        "result": "1",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.26",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Evalyn Lang",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:54",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:38:63",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.61",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.65",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "9:22:43",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "6.6",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "19.51",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "43.39",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:39:7",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "9.67",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.63",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:17",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Evie Tepavac",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "18.98",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.96",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.6",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Ezra Short",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.14",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.91",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:35:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.01",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "16.22",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "36.83",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.98",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "12.31",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:32:69",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:74",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:21:94",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.44",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.53",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "9.47",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "17.56",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.05",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "16.33",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "35.10",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:13:8",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "18.03",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.23",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "8:99",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Frankie Mends",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "19:55",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:43:88",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.89",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.27",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.09",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "9.83",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.95",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "42.64",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "10.07",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.67",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Gareth McHale",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.8",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "2:59:66",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "3.71",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "16.57",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "37.01",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.04",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "11.29",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:22:70",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "17:85",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:17:98",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.03",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.58",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "5:39:97",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "11.67",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "17.65",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "35.00",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "2:47:8",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "12.96",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.92",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:35",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Geordie Westbury",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.75",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "37.37",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:49:49",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Georgia James",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:36",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:33:71",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.33",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "2.37",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.46",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "7.54",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.8",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "38.43",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:35:7",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.32",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:27",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Georgia Lempriere-Webb",
    "marks": [
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:42:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.46",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "40.12",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-02-20",
        "result": "1.07",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "10.34",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:33:95",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:55",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:30:16",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.46",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.93",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "7:44:75",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "12.03",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "16.74",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "36.05",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:32:6",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "17.05",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.38",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:62",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Goldie Broad",
    "marks": [
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "20.92",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "48.37",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "1.9",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "6.3",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "2:03:61",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "20:39",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:44:66",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.22",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "2.9",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "12.71",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "5.29",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.85",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "47.80",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:01:9",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.38",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Grace Painter",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "23:00",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "2:05:05",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "1.76",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "2.24",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "13.65",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "4.03",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.75",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "22.92",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "45.98",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "12:77",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Gracie Penhearow",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "17.45",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.07",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "3.96",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Greta Robins",
    "marks": [
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "13.02",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "6.32",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "22.37",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "46.87",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:33:5",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Hades Tuhi",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.82",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "4.08",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "2:23:41",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Harlow Brown",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "20.55",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.47",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "2:09:30",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Harvey Peirce",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.06",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.76",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "3.31",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "2:45:60",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Henrik Lewis",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.83",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "2.66",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "18.14",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "50",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "1.88",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:54:77",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:41",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:45:68",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.24",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.13",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.52",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.34",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "44.61",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "7.46",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.38",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Hinetiari Stoevelaar",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.98",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "4:32:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "3.55",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "18.73",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.51",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:39:61",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:83",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:28:56",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.11",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.5",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "17.09",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "36.28",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:39:5",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "10.68",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.86",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Hudson Bennett",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "14.53",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.8",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.2",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "20:59",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.73",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.17 (2kg not 1.5kg)",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "5.27",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.9",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "17.5",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:88",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Hudson Bragg",
    "marks": [
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "4:36:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.22",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "18.83",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.51",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Hunter Fell",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:15",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.47",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.51",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.8",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Hunter Smith",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "20:35",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:51:02",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.64",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.09",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.43",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "6.6",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:00:06",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.4",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:40",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Indie Stewart",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.07",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Isla Baldwin",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "21:22",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:53:48",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.77",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.28",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "12.51",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "6.09",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.75",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "49.66",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:51",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Isla Symonds",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.98",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "4:32:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "3.67",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "20.42",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "43.84",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.41",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "7.05",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:46:93",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Izabel Robati",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.43",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.31",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Jack Donoghue",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.92",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.78",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Jack Durno",
    "marks": [
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "18.61",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.22",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "5.35",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:47:65",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Jack Gibson",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:92",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:14:63",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.69",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Jack Rangi",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "17:30",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:28:40",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.76",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.64",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.87",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "9.22",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.05",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "37.21",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:18:6",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "11.06",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.68",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:47",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Jacob Dickison",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "18.82",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "4:00:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "6.42",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "34.25",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-02-20",
        "result": "1.07",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.4",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:34:29",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.2",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "17.41",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "38.90",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:42:6",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "16.88",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Jake Westbury",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.92",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "37.79",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Jayden Comber",
    "marks": [
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "14.82",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "31.67",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:40:7",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "13.47",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:21",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Jessica Rakei",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "15.82",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:25:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.8",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "35.34",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-02-20",
        "result": "1.07",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.58",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "17.79",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:22:68",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "14:45",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:19:86",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.81",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.67",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "7:08:48",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "16.33",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.15",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "15.34",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "30.41",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:13:2",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "19.16",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.82",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "8:98",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Johnny Wills",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "14.73",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "33.11",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-02-20",
        "result": "1.1",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Jordyn White",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.2",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Kaiah Bosshart",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.63",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.16",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.12",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "11.28",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:24:90",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "14:88",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:21:01",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.9",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.82",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "7:12:29",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "10.99",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:29:4",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "14.92",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.84",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:21",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Katie Cuttriss",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.76",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "42.48",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.5",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "5.93",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:39:68",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:17",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:29:29",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.9",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.99",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.38",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "6.96",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "18.20",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:26:6",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.76",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:00",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Katie Herriot",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:95",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:45:75",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.56",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.31",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.82",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "7.61",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.9",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "18.39",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "40.50",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.57",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:47",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Kauri Crabb",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.43",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "35.9",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.24",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "12.06",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:31:62",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Kauri Harvey-Rameka",
    "marks": [
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "9.71",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "11.38",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "17.19",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:44:05",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "11.09",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:47",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Kelsey Keys",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.16",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.16",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "2:59:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "3.32",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "32.31",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "8.42",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Kiara Bullock",
    "marks": [
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "5:36:94",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "13.48",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.05",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Knox Short",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "14.78",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "8.84",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.1",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "2:56:91",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "8.07",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "14.87",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "34.4",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.75",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "17.7",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:15:61",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "13:53",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:17:02",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "4.22",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "8.42",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "5:37:71",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "17.07",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.2",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "14.40",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "29.84",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "2:46:3",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "20.93",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "4.09",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "8:15",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Lachie Jones",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.86",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "37.66",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:33:17",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Lachlan Putt",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.15",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "14.4",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "15.31",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Leela Thompson",
    "marks": [
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.51",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Leo Whelan",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "13:44",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:15:57",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.16",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.3",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:06:5",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "12.9",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "4.34",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "8:44",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Leon Lempriere-Webb",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.91",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:16:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.79",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "17.31",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "43.01",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "14.09",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:26:78",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "17:27",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.79",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.3",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.51",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "15.5",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "18.16",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "38.79",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:05:2",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "22.12",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.9",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Levi Kanawa",
    "marks": [
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "5:00:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "6.34",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Lieben Langeveldt",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.65",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:11:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.02",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "11.55",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Lincoln McCallum",
    "marks": [
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:39:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.02",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "35.5",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "12.65",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:30:60",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Linde Haver",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.04",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:41:84",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.2",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "18.17",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "44.35",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.17",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "11.17",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Logan Blackbourn",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "17.33",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.0 4",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "15.6",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "37.98",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.1",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "13.92",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:58:34",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:28",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:36:83",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.58",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.02",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "8:04:01",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "12.8",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "16.33",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "39.82",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:45:7",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "15.03",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.26",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:62",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Loki Tuhi",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.75",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.68",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.92",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "17.21",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "10.6",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "2:00:62",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Lola Robins",
    "marks": [
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "12.05",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.74",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.85",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "21.02",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "46.12",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "6.81",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.13",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Lucas Haver",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.05",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "2:54:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "6.94",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "35.47",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.52",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "20.92",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:16:60",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Lucy Taylor",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "15.07",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.7",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "3.91",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Luella Saunders",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "19:39",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:40:79",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.53",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.9",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.29",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.54",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.8",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "19.98",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "40.71",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:52",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Luke Wall",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.52",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.91",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "16.61",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "39",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "9.75",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:63",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Mackenzie Meihana",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.9",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:15:07",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "6.11",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "15.14",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "34.54",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.42",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "15.59",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:22:16",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "14:86",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:13:59",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.83",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "7.14",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:10:60",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "18.3",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.15",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Madison Ferris",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "17.83",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.41",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Max McGregor-Lynn",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "14.59",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.2",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "32.82",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "4.07",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:27:35",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "13:99",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:19:46",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "4.25",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.15",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:09:57",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "14.61",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "12.51",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "29.48",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "2:55:47",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "18.9",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "4.35",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Max Peirce",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "15.62",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:19:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "7.05",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Mia Bron",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.07",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:27:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.39",
        "season": "2024-25"
      },
      {
        "event": "1500m",
        "date": "2025-02-13",
        "result": "6:47:23",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "36.13",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "13.61",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:23:88",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:23",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:24:94",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.75",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.9",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:56:90",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "13.64",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.25",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "16.26",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "34.65",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:24:8",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "12.94",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.37",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Mikayla Blackbourn",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "15.74",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.07",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "4:28:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.68",
        "season": "2024-25"
      },
      {
        "event": "1500m",
        "date": "2025-02-13",
        "result": "8:31:14",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "34.07",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.62",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "15.5",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:23:88",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "14:47",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:19:15",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "4.02",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.48",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "7:11:87",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "14.58",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.25",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "21.33",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "32.29",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:23:1",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "17.66",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.8",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:30",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Millar Kemp",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "17:24",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:37:63",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.05",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Molly Hawkins",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.92",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.16",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Nathan Powell",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.1",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:10:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.29",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "36.61",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2025-02-20",
        "result": "1.15",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "11.37",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:26:41",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Noah Mason",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "17.87",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.35",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:45:06",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.62",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "16.31",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "11.49",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Oakland Bullock",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:96",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:32:04",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.15",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.74",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "8:02:13",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "11.06",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Oliver Monteith",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.1",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.91",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "16.35",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.95",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:26:99",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:78",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:22:64",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.38",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.49",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Olivia Rathbone",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.8",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "6.56",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Olly Broad",
    "marks": [
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "38.25",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.8",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "10.49",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:30:45",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:69",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:30:40",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.52",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.54",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "7:01:96",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "5.29",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "17.56",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "36.79",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:43:7",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "12.18",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.87",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:91",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Otto Landl",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:36",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:37:31",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.79",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.7",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.63",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "9.62",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "42.10",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:36:0",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.47",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:14",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Peleg Schneider",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:15",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:35:64",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.74",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.21",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "7:47:62",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.45",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "21.22",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "44.75",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:44:4",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "8.75",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "1.63",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:17",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Pepe-Liliu Rameka",
    "marks": [
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "40.98",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Peter Drake",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:49",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.01",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.02",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.54",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "12.77",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "35.59",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:06:86",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "16.08",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.82",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:40",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Peter Paul",
    "marks": [
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:45:74",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "20:43",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:44:48",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.74",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.43",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.48",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "10.56",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.9",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Petra Gurnett",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.44",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "21.59",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "47.25",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:55:09",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "20:36",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:52:82",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "1.96",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "2.41",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.75",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "6.59",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "24.47",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "44.17",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:97",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Petra Tanner",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "14:11",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:16:98",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "4.04",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.63",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:42:89",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.25",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.2",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "14.65",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "30.80",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:06:3",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "15.1",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "4.25",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "8:30",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Piper Eastwood",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "17.25",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "3.79",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "36.69",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "11.36",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Pippa Mason",
    "marks": [
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.75",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "20.25",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "45.58",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "6.43",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Poppy Hurdley",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "19:00",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:36:5",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.34",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:14",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Portia Painter",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "20.74",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "18.92",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "3:10:00",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:59",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:47:29",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.23",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.61",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.90",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.14",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.85",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:19:5",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "1.92",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:87",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Quinn Nightingale",
    "marks": [
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "21.5",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "19:00",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:52:79",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.75",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.3",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Reegan Mansfield",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.66",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.5",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.9",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:36:79",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.24",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "17.63",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:38:88",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Sidney Rauch",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "15.57",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.16",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:19:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "3.85",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "34.39",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "3.48",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "7.71",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:23:14",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "14:22",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:26:19",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.62",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.06",
        "season": "2025-26"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:47:91",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.23",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.25",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "15.49",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:20:3",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "9.66",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.26",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Sophie Taylor",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "21.36",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.75",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "22.58",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "50.35",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.02",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "7.37",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Steve Tautua-Pita",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "16.31",
        "season": "2024-25"
      },
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "9.72",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.92",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:43:47",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "7.17",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "16.73",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Steven Lang",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "22:73",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:52:84",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.2",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.3",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "22.61",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "44.79",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:54:4",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.42",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "12:33",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Tai Knight",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "21:98",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.8",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.9",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.20",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "12.39",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.85",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "37.99",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:37:1",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "14.15",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.5",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:15",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Taika Kanawa",
    "marks": [
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "4:35:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "3.8",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "38",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Tama Owens",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.08",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:70",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:45:32",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.48",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.56",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.02",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Te Kohu Meihana",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.34",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "o.76",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "17.12",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.98",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "11.88",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:40:10",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:63",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:46:80",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.34",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6.29",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "9.90",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "16.54",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Te Rerewai Meihana",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "14",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "1.34",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "2:44:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "6.29",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "29.8",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "4.56",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "24.39",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:16:67",
        "season": "2024-25"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:09:98",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "21.03",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.37",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Téa Bosshart",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "15",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:13:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.34",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "4.05",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "11.85",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "13:63",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:12:30",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "4.27",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.17",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "31.21",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:03:9",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "16.89",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.76",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "8:80",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Thomas Turnbull",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "11.06",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "5.26",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "17.53",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "40.54",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.98",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "9.8",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:49:49",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "15:53",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.12",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.56",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.04",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.65",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "40.18",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "11.7",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.12",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Tomas Gibson",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:11",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.43",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.92",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Veronica Martinez",
    "marks": [
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "9.87",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "7.24",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.95",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "16.85",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "35.59",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:18:3",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.76",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:96",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Willem Zorgman",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "17.7",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.68",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "13.06",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "William James",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:42",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:42:07",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.34",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.4",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.85",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "10.44",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "19.08",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "45.34",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:11:1",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "10.72",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.65",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:15",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Xanthe Wright",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "23:05",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "2:09:75",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "1.77",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.25",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Yanis Gimenez",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "12.79",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.76",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "5:00:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.03",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "22.89",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "49.15",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.75",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "8.15",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:53:48",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "18:14",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:33:10",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.63",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.51",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.29",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "12.54",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.9",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "17.91",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "41.84",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:44:3",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "9.27",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.54",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:83",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Zac Eastwood",
    "marks": [
      {
        "event": "60m",
        "date": "2024-11-07",
        "result": "10.66",
        "season": "2024-25"
      },
      {
        "event": "High Jump",
        "date": "2024-11-28",
        "result": "0.82",
        "season": "2024-25"
      },
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:14:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.73",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-02-13",
        "result": "18.32",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "39.29",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.9",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "9.6",
        "season": "2024-25"
      },
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "17:62",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.11",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.49",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "9.39",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "13.95",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.95",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "16.59",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "35.90",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:03:4",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "15.29",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.95",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "9:35",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Zane Pritchard",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "16:59",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "3.32",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "6",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "10.30",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "17.47",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "2:57:7",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "17.17",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.21",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Zara Pritchard",
    "marks": [
      {
        "event": "800m",
        "date": "2024-12-05",
        "result": "3:28:00",
        "season": "2024-25"
      },
      {
        "event": "Shot Put",
        "date": "2024-12-05",
        "result": "4.12",
        "season": "2024-25"
      },
      {
        "event": "200m",
        "date": "2025-02-20",
        "result": "42.3",
        "season": "2024-25"
      },
      {
        "event": "Long Jump",
        "date": "2025-02-27",
        "result": "2.75",
        "season": "2024-25"
      },
      {
        "event": "Discus",
        "date": "2025-03-06",
        "result": "10.89",
        "season": "2024-25"
      },
      {
        "event": "400m",
        "date": "2025-03-27",
        "result": "1:31:35",
        "season": "2024-25"
      },
      {
        "event": "1500m",
        "date": "2025-11-27",
        "result": "6:51:76",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "10.83",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "1.15",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "3:23:5",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "8.72",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "3.05",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Zara Tanner",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "20:09",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "2:23:26",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.88",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "4.65",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "52.33",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:28:3",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2026-02-26",
        "result": "20.87",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2.5",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "10:91",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Zara Waterworth",
    "marks": [
      {
        "event": "100m",
        "date": "2024-11-07",
        "result": "17.52",
        "season": "2024-25"
      }
    ]
  },
  {
    "name": "Zoey Bron",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "20:14",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:44:11",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "1.44",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "3.9",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "11.92",
        "season": "2025-26"
      },
      {
        "event": "100m",
        "date": "2026-02-05",
        "result": "21.39",
        "season": "2025-26"
      },
      {
        "event": "200m",
        "date": "2026-02-12",
        "result": "43.58",
        "season": "2025-26"
      },
      {
        "event": "800m",
        "date": "2026-02-26",
        "result": "4:03:1",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2026-02-26",
        "result": "2",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2026-03-12",
        "result": "11:90",
        "season": "2025-26"
      }
    ]
  },
  {
    "name": "Zoey McCashin-How",
    "marks": [
      {
        "event": "100m",
        "date": "2025-11-06",
        "result": "19:86",
        "season": "2025-26"
      },
      {
        "event": "400m",
        "date": "2025-11-06",
        "result": "1:51:45",
        "season": "2025-26"
      },
      {
        "event": "Long Jump",
        "date": "2025-11-06",
        "result": "2.86",
        "season": "2025-26"
      },
      {
        "event": "Shot Put",
        "date": "2025-11-06",
        "result": "5.77",
        "season": "2025-26"
      },
      {
        "event": "60m",
        "date": "2025-11-27",
        "result": "12.35",
        "season": "2025-26"
      },
      {
        "event": "Discus",
        "date": "2025-11-27",
        "result": "8.47",
        "season": "2025-26"
      },
      {
        "event": "High Jump",
        "date": "2025-11-27",
        "result": "0.85",
        "season": "2025-26"
      }
    ]
  }
]

/** Lowercase, strip macrons/diacritics and collapse spaces — the same key the API uses. */
export function historyKey(name: string) {
  return String(name || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const byName = new Map(history.map((a) => [historyKey(a.name), a]))

/** The backdated marks for a member, if any. */
export function historyFor(name: string): AthleteHistory | undefined {
  return byName.get(historyKey(name))
}

/** Every season present in the imported data, oldest first. */
export const historySeasons: string[] = [...new Set(history.flatMap((a) => a.marks.map((m) => m.season)))]
  .filter(Boolean)
  .sort()
