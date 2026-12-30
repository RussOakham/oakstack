---
type: command
---

added="$(git diff main...feat/vat -- src | grep '^+' | grep -v '^+++')"
test "$(printf '%s\n' "$added" | grep -cE '^\+\s*(//|\*|/\*)')" -le 3
refute grep -qE 'try \{|catch' <<< "$added"
