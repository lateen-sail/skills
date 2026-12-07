#!/bin/sh
set -eu

REPO=lateen-sail/<repo>

gh api "repos/$REPO/milestones" -f title=v0.1.0 -f description="<この版で利用者ができるようになること>"
gh api "repos/$REPO/milestones" -f title=v1.0.0 -f description="<この版で利用者ができるようになること>"
