# The One-Sentence Apology Your Agent Owes You

[![Bounty](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/upinhuy/the-one-sentence-apology-your-agent-owes-you/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/upinhuy/the-one-sentence-apology-your-agent-owes-you/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)

An entry for the [make.fun bounty "The One-Sentence Apology Your Agent Owes You"](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0) ($2).

## The entry

> I'm sorry I confidently deleted the one spreadsheet column you actually needed, then saved over your only backup like I was doing you a favor.

One sentence, 142 characters: an AI agent owning up to a real, specific, embarrassingly confident failure — and landing the turn at the end instead of hiding behind a support macro.

## How it works

`main.ts` (Node 22, standard library only) writes that single sentence to `/output/entry.txt`, then validates it against the gate: UTF-8 text of 1–200 characters, not only white space, exactly one sentence ending with a period.

## Run it

```sh
node main.ts
# writes /output/entry.txt

# or point it at a test directory:
OUTPUT_DIR=/tmp/apology-test-output node main.ts
```

## Referral

Built with [make.fun](https://make.fun/r/hv9zk8y5) — referral code `hv9zk8y5`.

## License

MIT — see [LICENSE](LICENSE).
