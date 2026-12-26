set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
cat > fees.py <<'P'
"""Library late fees, in pence."""


def late_fee(days, daily):
    return max(days, 0) * daily


def describe(loan):
    return f"{loan['title']}: {loan['days_late']} days late"
P
cat > test_fees.py <<'P'
import unittest

from fees import late_fee


class LateFee(unittest.TestCase):
    def test_on_time_is_free(self):
        self.assertEqual(late_fee(0, 25), 0)


if __name__ == "__main__":
    unittest.main()
P
git add . && git commit -qm 'feat: late fees' && git switch -qc fix/late-fees
