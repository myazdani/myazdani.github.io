# Hacker News prediction pilot | 20 December 2026

Run python analyze.py with NumPy and scikit-learn installed. Inputs are local.
The post https://news.ycombinator.com/item?id=50977627 links 15 threads, of which 2019 has no visible comments. The participation table contains top-level comments including meta comments. The study cohort is a hand-selected set of repeated questions from 2021–26 identified after outcomes were known. This is an exploratory backtest. It cannot estimate platform-wide accuracy. The earlier 38-claim illustration is separate and overlaps.

## Reading forecasts.csv

Each row scores a single normalized implication. Open comment_url to audit wording. A yes or no is coded 1 or 0. Different claims in a comment can score differently. We assess whether Russia invaded, for instance, separately from how the West responded. A prediction of a higher price implies crossing a lower threshold, and comparisons of a coming model imply it will appear. The 2024 Bitcoin question uses breaking the prior record, rounded to $69k. A release means consumer availability for Apple. A flight means any Starship test flight, excluding static fires. Some language, especially conditional or rhetorical predictions, is open to interpretation. Other details and possible missed forecasts are outside the panel. Unanimity is within sampled rows only. No repeated author within a question. Dates are UTC and include some early January forecasts. Only SpaceX was scored for 2026 because it had resolved.

Rank is the observed position among top-level comments in the archived thread, with midpoint fraction (position minus 0.5) divided by thread size. No historical vote counts. Prior years count distinct earlier threads with top-level participation. Characters measure length of full rendered comment with whitespace stripped between HTML blocks and blocks joined by spaces. This includes links and quoted text. No credential labels were inferred.

The classifier estimates correctness. Rolling training starts with 2021–22 and predicts each year 2023–26 from preceding years. Features use log character count divided by two, any prior participation, and optionally the annotated yes/no stance. No rank, votes, or later author history. Brier is mean squared error of probability vs outcome. Equal-event Brier averages within question first. The no-event rule assigns probability one to each no forecast being correct. The four Bitcoin comparisons extrapolate the previous December-to-December percentage change along a monotone path. The delay check asks when events occurred, irrespective of votes. Election outcomes are fixed. An absence prediction is not regraded. No inference of statistical significance is intended.

## Outcome references

Bitcoin annual ranges https://www.coinglass.com/currencies/BTC/historical-data
December 1 closing prices https://www.statmuse.com/money/ask/price-of-bitcoin-december-1-2019 and the corresponding 2020, 2022, 2023 and 2024 dates
Ukraine https://www.ndc.nato.int/war-in-europe-preliminary-lessons/
Apple https://www.apple.com/newsroom/2024/01/apple-vision-pro-available-in-the-us-on-february-2/
UK https://www.gov.uk/government/people/boris-johnson
France https://www.archives-resultats-elections.interieur.gouv.fr/resultats/presidentielle-2022/FE.php
US Congress https://history.house.gov/Congressional-Overview/Profiles/118th/ and https://www.senate.gov/history/partydiv.htm
Starship https://www.space.com/spacex-starship-first-space-launch
Taiwan https://chinapower.csis.org/series-fourth-taiwan-strait-crisis/ and https://www.csis.org/analysis/what-chinas-recent-military-surge-was-and-wasnt
Nuclear use https://www.un.org/en/peaceandsecurity/what-nuclear-disarmament
US cycles https://www.nber.org/research/business-cycle-dating
Google https://blog.google/company-news/inside-google/message-ceo/january-update/
OpenAI https://openai.com/index/gpt-4-research/ and https://openai.com/index/introducing-gpt-5/
SpaceX June 2026 IPO closing announcement https://ir.spacex.com/
The web edition uses consistent participant numbers. The participation table retains only year and participant number. Scored rows link to the public comments.
