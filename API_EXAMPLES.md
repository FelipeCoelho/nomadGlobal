# API Examples

## 1. Upload Log File

```bash
curl -X POST http://localhost:3000/api/upload \
  -F "logFile=@example.log"
```

Response:
```json
{
  "message": "Log processed successfully"
}
```

## 2. Get All Matches

```bash
curl http://localhost:3000/api/matches
```

Response:
```json
[
  {
    "id": "11348965",
    "startedAt": "2019-04-23T18:34:22.000Z",
    "endedAt": "2019-04-23T18:39:22.000Z",
    "kills": [...]
  }
]
```

## 3. Get Match Ranking

```bash
curl http://localhost:3000/api/matches/11348965/ranking
```

Response:
```json
[
  {
    "player": "Roman",
    "kills": 2,
    "deaths": 0,
    "favoriteWeapon": "M16",
    "maxStreak": 2,
    "perfectGame": true,
    "rampage": false
  },
  {
    "player": "Nick",
    "kills": 0,
    "deaths": 2,
    "maxStreak": 0,
    "perfectGame": false,
    "rampage": false
  }
]
```

## 4. Get Global Ranking

```bash
curl http://localhost:3000/api/ranking/global
```

Response:
```json
[
  {
    "player": "Roman",
    "totalKills": 15,
    "totalDeaths": 3,
    "matchesPlayed": 5,
    "matchesWon": 3,
    "perfectGames": 1,
    "rampages": 2
  }
]
```

## Awards Explanation

- **Perfect Game**: Player won the match without dying
- **Rampage**: Player got 5 kills within 60 seconds
- **Max Streak**: Longest sequence of kills without dying
- **Favorite Weapon**: Most used weapon by the winner

## Notes

- WORLD kills don't count towards player score
- Rankings are sorted by kills (descending)
- Global ranking aggregates data from all matches
- Each match supports up to 20 players
