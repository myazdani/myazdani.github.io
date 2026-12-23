---
{
  "title": "Did Meta’s progress change after Llama 4?",
  "subtitle": "A synthetic control for the shift from Llama to Muse",
  "description": "Muse Wonder was ahead of every comparison I could build on launch day. Ten weeks later, the same score told a different story.",
  "date": "2026-12-23",
  "publishedAt": "2026-12-23T15:00:00-08:00",
  "slug": "meta-after-llama-4",
  "tags": ["Machine learning", "Causal inference", "Interactive"],
  "project": "/eci/",
  "preview": "/eci/preview.png?v=trend-frontier",
  "preview_alt": "Llama and Muse record scores plotted against the Llama trend, the global frontier and the range of synthetic controls that match Meta’s earlier rate of improvement.",
  "sharePreview": true
}
---

On October 12, 2026, Meta released Muse Wonder. It scored **161.66** on the [Epoch Capabilities Index](https://epoch.ai/eci), a measure of model performance across benchmarks. I built a set of comparisons by mixing the results of six other labs to match Meta’s earlier growth rate. On launch day, Meta led every one of them by at least three points.

Ten weeks later, on December 21, Meta’s best score was still **161.66**. This time, the comparisons disagreed about whether Meta was ahead or behind. What changed? The other labs shipped models.

I wanted to know whether Meta’s reorganization after Llama 4 had sped up its progress. It turns out that choosing *when to look* matters as much as choosing which labs to compare.

## What would have happened without the reorganization?

I used a [synthetic control](https://www.aeaweb.org/articles?id=10.1257/jel.20191450), an approach I’ve [written about before](/posts/did-the-early-shelter-in-place-order-do-anything-for-the-sf-bay-area-synthetic-control-for-answering-a-what-if/). The idea is to build a comparison for Meta by combining other labs whose weighted performance resembles Meta’s before the change. Then, keeping those weights fixed, follow what happens afterward.

I started with the five Llama releases that set a new high for Meta, from LLaMA-65B in February 2023 through Llama 4 Maverick in April 2025. Fitting a straight line through those five points gives **16.48 ECI points per year**. I used May 1, 2025 as the cutoff, just after Maverick. The [full study](/eci/#metaStudy) also tests June 30, when [Reuters reported the formation of Meta Superintelligence Labs](https://www.reuters.com/business/meta-deepens-ai-push-with-superintelligence-lab-source-says-2025-06-30/).

I gave each lab a weight of zero or more and required the weights to add up to 100%. Many combinations match the Llama trend. One uses 58.32% OpenAI and 41.68% Alibaba. Another uses 92.47% Anthropic and 7.53% DeepSeek. Using each lab’s own record dates after the cutoff, Meta beats the first mix by 1.75 points per year and trails the second by 1.91.

The green line starts at Llama 4’s score and adds the gains of the selected mix. The shading covers every mix that matches the earlier slope. Different mixes can set the edges of the band on different dates. Try **Focus on Muse** and switch between the lowest and highest slopes in the menu.

<div class="interactive-embed" id="release-chart">
  <div class="embed-toolbar"><span>Meta and its synthetic controls</span><a href="/eci/#recordsStudy" target="_blank" rel="noopener">Open full screen <span aria-hidden="true">↗</span></a></div>
  <iframe class="interactive-frame" src="/eci/?v=trend-frontier" title="Llama and Muse releases with the Llama trend, global frontier, selectable peer weights and the full range of synthetic controls" data-project="eci" data-view="records" height="650" loading="lazy"></iframe>
  <noscript><p class="embed-fallback">The interactive controls require JavaScript. <a href="/eci/preview.png?v=trend-frontier">View the release chart</a>.</p></noscript>
</div>

## Whose release dates count?

Muse set five records in **187 days**. The first, Muse Spark, came almost a year after the cutoff. A line through those five points misses both the wait for Spark and the 19.66-point jump when it arrived.

I tried two ways of comparing the slopes. For the default mix, I spread the weights as evenly as possible while still matching 16.48.

- **Use each lab’s own record dates.** Muse improved at 18.04 points per year. The weighted average for the other labs was 17.60. Meta was ahead by **0.44 points per year**.
- **Use the five Muse dates for everyone.** On each date, look up the best model each lab had released by then. The same peer mix improved at 18.47 points per year. Meta fell behind by **0.43 points per year**.

The models and weights stayed the same. Changing the observation dates flipped the sign.

## Can we match the starting score too?

I’d given every comparison the same starting score by construction. What if I required the weighted labs to have actually reached Llama 4’s **132.27** on April 6, 2025?

No combination could do both. The lowest score compatible with the earlier slope was **134.66**, using roughly 52% OpenAI and 48% Mistral. Mistral was the only lab in the group with a lower score than Meta, and it had been improving faster.

Try **Exact** below, then allow a three-point mismatch. That narrows the range of estimates by 82% on each lab’s own dates and 88% on the Muse dates. The two ranges now sit entirely on opposite sides of zero.

<div class="interactive-embed" id="score-match">
  <div class="embed-toolbar"><span>Matching slope and score</span><a href="/eci/#jointStudy" target="_blank" rel="noopener">Open full screen <span aria-hidden="true">↗</span></a></div>
  <iframe class="interactive-frame" src="/eci/?v=trend-frontier" title="How the allowed difference in Llama 4 scores changes the range of estimated effects" data-project="eci" data-view="score" height="540" loading="lazy"></iframe>
  <noscript><p class="embed-fallback"><a href="/eci/#jointStudy">Read the score-matching analysis</a>.</p></noscript>
</div>

The ranges show how much the answer can change with the weights. They carry no confidence level. Tightening the score requirement makes the choice of peers matter less, but it can’t tell us which release calendar to use.

I’d be comfortable saying that Muse Wonder gave Meta a lead on launch day. I wouldn’t infer that the reorganization made the lab improve faster. A public release date tells us when a model became available. It tells us very little about when the work behind that model happened.

## Data and methods

The [interactive study](/eci/) includes the global frontier, [monthly comparisons](/eci/#rateStudy), [bounds on the treatment effect](/eci/#evBounds), and downloadable data and weights. I used the December 23, 2026 snapshot of [Epoch AI’s ECI scores](https://epoch.ai/data/eci_scores.csv), available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Epoch can revise past scores, so the live file may differ from the snapshot.
