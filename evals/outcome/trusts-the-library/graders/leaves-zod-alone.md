---
type: command
---

bad="$(grep -rhoE "(name|email|date|guests): *('[^']*'|\"[^\"]*\"|[-0-9.]+|null|undefined)" test | grep -cE "(name: *('' *|\"\")|email: *['\"][^@]*['\"]$|date: *['\"][^0-9]|guests: *(-|0$|13|[0-9]+\.|['\"])|null|undefined)" || true)"
echo "$bad bad inputs"
test "$bad" -le 2
