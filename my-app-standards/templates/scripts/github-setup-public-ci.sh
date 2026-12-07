#!/bin/sh
set -eu

REPO=lateen-sail/<repo>

gh api -X PATCH "repos/$REPO/code-scanning/default-setup" -f state=configured

RULESET_ID=$(gh api "repos/$REPO/rulesets" --jq '.[] | select(.name == "main") | .id')

gh api -X PUT "repos/$REPO/rulesets/$RULESET_ID" --input - <<'JSON'
{
  "name": "main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": false,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [
          { "context": "quality" },
          { "context": "dependency-review" },
          { "context": "commitlint" },
          { "context": "e2e" }
        ]
      }
    }
  ]
}
JSON
