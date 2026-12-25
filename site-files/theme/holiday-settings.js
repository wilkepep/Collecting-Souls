/* holiday-settings.js
 * Which holidays are on, and how many days before and after each one its theme shows.
 * The Holiday Themes card in the Collective Soul portal edits this file.
 */
window.HOLIDAY_SETTINGS = {
  "timeZone": "America/Chicago",
  "holidays": [
    {
      "id": "new-year",
      "name": "New Year's",
      "on": true,
      "daysBefore": 6,
      "daysAfter": 1,
      "date": {
        "month": 1,
        "day": 1
      }
    },
    {
      "id": "valentines",
      "name": "Valentine's Day",
      "on": true,
      "daysBefore": 7,
      "daysAfter": 0,
      "date": {
        "month": 2,
        "day": 14
      }
    },
    {
      "id": "st-patricks",
      "name": "St. Patrick's Day",
      "on": true,
      "daysBefore": 7,
      "daysAfter": 0,
      "date": {
        "month": 3,
        "day": 17
      }
    },
    {
      "id": "easter",
      "name": "Easter",
      "on": true,
      "daysBefore": 7,
      "daysAfter": 0,
      "date": {
        "easter": true
      }
    },
    {
      "id": "memorial-day",
      "name": "Memorial Day",
      "on": true,
      "daysBefore": 2,
      "daysAfter": 0,
      "date": {
        "month": 5,
        "weekday": 1,
        "nth": -1
      }
    },
    {
      "id": "independence-day",
      "name": "Fourth of July",
      "on": true,
      "daysBefore": 7,
      "daysAfter": 0,
      "date": {
        "month": 7,
        "day": 4
      }
    },
    {
      "id": "labor-day",
      "name": "Labor Day",
      "on": true,
      "daysBefore": 2,
      "daysAfter": 0,
      "date": {
        "month": 9,
        "weekday": 1,
        "nth": 1
      }
    },
    {
      "id": "halloween",
      "name": "Halloween",
      "on": true,
      "daysBefore": 16,
      "daysAfter": 0,
      "date": {
        "month": 10,
        "day": 31
      }
    },
    {
      "id": "thanksgiving",
      "name": "Thanksgiving",
      "on": true,
      "daysBefore": 7,
      "daysAfter": 3,
      "date": {
        "month": 11,
        "weekday": 4,
        "nth": 4
      }
    },
    {
      "id": "christmas",
      "name": "Christmas",
      "on": true,
      "daysBefore": 24,
      "daysAfter": 0,
      "date": {
        "month": 12,
        "day": 25
      }
    }
  ]
};
