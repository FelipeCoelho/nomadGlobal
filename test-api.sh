#!/bin/bash

echo "=== Testing FPS Game Log Analyzer API ==="
echo ""

echo "1. Uploading log file..."
curl -X POST http://localhost:3000/api/upload \
  -F "logFile=@example.log"
echo -e "\n"

echo "2. Getting all matches..."
curl http://localhost:3000/api/matches
echo -e "\n"

echo "3. Getting ranking for match 11348965..."
curl http://localhost:3000/api/matches/11348965/ranking
echo -e "\n"

echo "4. Getting ranking for match 11348961..."
curl http://localhost:3000/api/matches/11348961/ranking
echo -e "\n"

echo "5. Getting global ranking..."
curl http://localhost:3000/api/ranking/global
echo -e "\n"
