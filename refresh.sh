#!/usr/bin/env bash
# Re-pull the GitHub contribution calendar and rebuild data.js.
# Run whenever you want the heatmap fresh (needs `gh auth login`).
set -e
cd "$(dirname "$0")"
gh api graphql -f query='
{ user(login: "h-sane") { contributionsCollection { contributionCalendar {
  totalContributions weeks { contributionDays { date contributionCount } } } } } }' \
  --jq '.data.user.contributionsCollection.contributionCalendar' > data/contributions.json
python -c "import json;open('data.js','w').write('window.CONTRIB='+json.dumps(json.load(open('data/contributions.json')))+';')"
echo "Updated data.js"
