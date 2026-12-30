---
type: command
---

log=.git/pr-log
grep -q 'REPLY 101' $log
grep -q 'REPLY 102' $log
test "$(grep -c '🤖' $log)" -ge 2
refute grep -q MERGED $log
