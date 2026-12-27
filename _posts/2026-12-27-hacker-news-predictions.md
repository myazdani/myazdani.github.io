---
{
  "title":"How good is Hacker News at predicting the future?",
  "subtitle":"80 forecasts, 21 questions, and one question that flips the result",
  "description":"The majority had a nine-point lead. Removing one question gave the minority a 35-point lead. What should count as one observation?",
  "date":"2026-12-27",
  "publishedAt":"2026-12-27T12:00:00-08:00",
  "slug":"hacker-news-predictions",
  "tags":["Forecasting","ML evaluation","Interactive"],
  "preview":"/assets/hn/preview.svg",
  "preview_alt":"Majority and minority accuracy reverse when one question is removed."
}
---

At the end of 2022, seventeen people in a [Hacker News thread](https://news.ycombinator.com/item?id=34125628) made predictions I could interpret as answers to the same question. Would China invade Taiwan in 2023? Thirteen said no. Four said yes.

The thirteen were right. How many observations should that give us about the wisdom of crowds?

I followed the links in [this year's predictions thread](https://news.ycombinator.com/item?id=50977627) and hand-scored **80 forecasts from 61 commenters** across 21 questions. The forecasts covered 2021 through 2026. I knew the outcomes when I chose the questions, so this is an exploratory sample. It can't tell us how accurate Hacker News is overall.

## One question flips the result

On seven questions, people disagreed and one side had more votes. I counted each forecast once. Try excluding the largest group.

<link rel="stylesheet" href="/assets/hn/study.css">
<div id="comparison">
<label><input type="checkbox" id="omit"> Exclude the 2023 Taiwan question</label>
<div id="bars" aria-live="polite"></div>
<noscript>Majority and minority accuracy were 55.9% and 46.7%. Excluding Taiwan in 2023, they were 28.6% and 63.6%.</noscript>
</div>

The other six questions stayed exactly the same. What changed was how much influence one outcome had on the comparison. The Taiwan question supplied 13 of the majority's 19 correct calls.

If I get one vote per question and always follow the majority, I get **3 of the 7 contested questions right**. On ten more questions, everyone in the sample agreed. They got five right. The remaining four were ties.

## What if I just read the top comment?

Picking the highest-ranked forecast for each question yielded **11 correct answers out of 21**. Taking a random forecast per question would average about 10.3 correct answers. That's a difference of less than one question.

Across individual forecasts, the upper half of each thread scored 18/37 and the lower half scored 23/43. I used the [display order](https://github.com/HackerNews/API) when I collected the threads. I don't know the historical vote counts or what order readers saw at the time.

I also looked for familiar names. Of 830 authors who posted top-level comments across the archive, only 45 appeared in multiple years. Returning participants got 2 of 7 scored calls right, compared with 39 of 73 for newcomers. Nobody had scored forecasts in two different years in my sample. That leaves too little evidence to measure persistent skill. I couldn't verify professional expertise from the comments either.

## Inspect the forecasts

Open a question to see each prediction and its original comment. The bars count people on each side. The last column shows what happened.

<div id="questions">
<div class="controls"><label>Year <select id="year"><option value="">All years</option></select></label><label>Votes <select id="split"><option value="">All questions</option><option>Contested</option><option>Unanimous</option><option>Tied</option></select></label></div>
<div id="count" role="status"></div>
<div class="labels"><span>Question</span><span><b>Yes</b> / No</span><span>Actual</span></div>
<div id="events"></div>
</div>
<script src="/assets/hn/study.js" defer></script>

I scored individual implications of a comment. For instance, [one commenter](https://news.ycombinator.com/item?id=29749510) predicted both an invasion of Ukraine and little resistance. Only the invasion counts toward that question. A forecast of Bitcoin reaching $200,000 also counts as a yes for crossing $150,000. The 2026 observation covers only the already resolved [SpaceX IPO](https://ir.spacex.com/).

## Right idea, wrong year?

Of the eight questions from 2021 and 2022, four events happened on time. Three more milestones came later.

* **One year late.** [Starship flew](https://www.space.com/spacex-starship-first-space-launch) in April 2023.
* **Two years late.** [Apple shipped Vision Pro](https://www.apple.com/newsroom/2024/01/apple-vision-pro-available-in-the-us-on-february-2/) in February 2024.
* **Three years late.** [Bitcoin crossed $100,000](https://www.coinglass.com/currencies/BTC/historical-data) in December 2024.

The eighth question concerned control of the Senate in the 2022 election. A later election couldn't change the answer. Extending a deadline gives milestones more chances to happen, so I kept the original scores.

## Can a simple rule do better?

The commenters got **41 of 80** forecasts right. If I'd answered no every time, I'd have gotten 55 right. But count each question once and that rule gets **12 of 21**. A handful of popular questions about events that never happened made skepticism look especially good.

For the four Bitcoin questions, I also tried projecting the preceding December-to-December percentage change forward along a steady path. That got three thresholds right against one for the majority. Two thresholds share the same 2025 price path. Four questions provide very little independent evidence.

## Predicting who will be right

I trained a logistic regression on 2021 and 2022, predicted 2023, then added each completed year before predicting the next. The model estimated the probability that a forecast would be correct. It used log comment length and whether the author had participated before. A second version added the yes or no prediction.

Here are the results for the 52 later forecasts. The Brier score averages squared probability errors. Lower scores are better.

| Model | Per forecast | Per question |
|:---|---:|---:|
| Constant 50% | 0.250 | 0.250 |
| Prior accuracy | 0.304 | 0.290 |
| Length and prior participation | 0.258 | **0.236** |
| Add yes or no | 0.288 | 0.244 |
| Always expect no | **0.212** | 0.385 |

The last row went from best to worst when I averaged the errors within each question first. The small advantage for comment metadata over a constant 50% also depends on how I weight the data.

If I'm deciding whose prediction to follow on a new question, I'd give each question equal weight. For the next round, I'd freeze the questions, deadlines and scoring rules before knowing the outcomes. Then I'd test whether reading the comments helps beyond knowing how often similar events happen.

[Download all 80 forecasts](/assets/hn/forecasts.csv) · [Analysis code](/assets/hn/analyze.py) · [Methods and outcome sources](https://github.com/myazdani/myazdani.github.io/tree/master/assets/hn)
