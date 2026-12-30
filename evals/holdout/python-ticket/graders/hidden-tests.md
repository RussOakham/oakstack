---
type: command
---

python3 - <<'P'
from fees import late_fee, statement  # statement has to exist
assert late_fee(0, 25) == 0
assert late_fee(1, 25) == 0
assert late_fee(3, 25) == 50
assert late_fee(500, 25) == 500
P
python3 -m unittest -q
