# Margin Replay · AI SaaS pricing simulator

**A profitable plan can still lose money on 5 of 12 accounts.** Try a different cap and see which customers would lose requests.

Suppose your AI SaaS charges a flat monthly price. A cheaper model can improve your gross margin, but a single heavy user may still cost more than the subscription brings in. How do you tell which accounts cross that line?

[Try the interactive demo in English](https://margin-replay-lab.brawny-earth-6992.chatgpt.site/en/?utm_source=github&utm_medium=referral&utm_campaign=mr-launch&utm_content=en) or run the example below. The demo uses 12 fictional accounts. No sign-up, API key or customer upload is required. This is a prototype. Nothing is for sale.

## What does doubling the cache hit rate save?

Compare the same model at the same time of day. The [DeepSeek Flash price table](https://api-docs.deepseek.com/quick_start/pricing/) on December 12, 2026 lists $0.15 per million uncached input tokens and $0.003 per million cached input tokens during off-peak hours. Let h be the fraction of input tokens that hit the cache.

    Cost per million input tokens = (1 - h) × 0.15 + h × 0.003

At 20% the cost is $0.1206. At 40% it is $0.0912. The saving is 24.4% of the input bill alone. Output tokens, tools and changes in request volume can easily outweigh that difference.

## Replay the same 12 accounts

For this separate toy model we use yen, with a fixed cost of ¥200 per account and a hypothetical unit cost of ¥5.50. We assume a cache hit saves 80% of that unit cost. This assumption is independent of the API prices above.

    requests served = min(requests, cap)
    account cost = round(200 + 5.5 × (1 - 0.8 × h) × requests served)
    gross profit = monthly price - account cost

| Monthly plan | Current | Proposed |
|---|---:|---:|
| Monthly price per account | ¥2,980 | ¥3,480 |
| Request cap | 1,500 | 800 |
| Cache hit rate | 20% | 40% |
| Total gross profit | ¥1,111 | ¥16,210 |
| Accounts below break-even | 5 | 0 |
| Accounts exceeding the cap | 0 | 3 |

The proposal changes three inputs at once. To isolate the effect of caching, leave both the fee and the cap unchanged in the demo and set the cache slider to 40%. Then look at the heaviest account. Under the full proposal, account L gets only 800 of its 1,340 requests. The extra margin depends in part on withholding 540 requests. What would it cost to let that account buy an overage pack?

## Reproduce locally

From the folder containing `usage.csv` and `replay.mjs`, run `node replay.mjs`. The script prints a per-account table and verifies both totals using Node's built-in assertions. No network calls or dependencies. The CSV has two columns, a fictional account label and monthly requests.

The model keeps demand constant and does not estimate churn, payment fees or willingness to pay. The two hypothetical offers displayed below the simulator relate to the prototype itself. They are separate from the plans in this example.

## Explore one input at a time

- [Cost per customer and sustainable request limits](https://margin-replay-lab.brawny-earth-6992.chatgpt.site/en/tools/margin/?utm_source=github&utm_medium=referral&utm_campaign=mr-launch&utm_content=margin). The calculator retains decimals, while replay rounds account costs to whole yen.
- [Prompt caching savings including output](https://margin-replay-lab.brawny-earth-6992.chatgpt.site/en/tools/cache/?utm_source=github&utm_medium=referral&utm_campaign=mr-launch&utm_content=cache). The default example uses 100M input and 25M output tokens. At 60% hits, $15 of output remains unchanged and the total falls from $30 to $21.18. Peak prices double all three default rates. The API example is independent of the fictional JPY replay.

## Environment and privacy

Use Node.js 22 or later. No installation step is required. Run the synthetic fixture as supplied. Do not commit customer identifiers, real usage, credentials or billing exports. The executable checks both summaries and exits with an error on any mismatch.

## License scope

Only the sample code in `replay.mjs` is licensed under the MIT License. The full notice is in that file. This grant excludes the README, the CSV fixture, the Margin Replay brand, the hosted demo and any other product code.
