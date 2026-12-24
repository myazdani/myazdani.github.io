---
{
  "title": "Cheap Scores First: Cascading Ablated Auxiliary Models for Targeted Data Selection",
  "subtitle": "A two-stage filter for choosing LLM training data",
  "description": "A study of cheaper CoLoR scoring through auxiliary-model ablations and a cascade that reranks a shortlist with the full scorer.",
  "date": "2026-12-12",
  "slug": "cheap-scores-first-data-selection",
  "tags": ["Machine learning", "Data selection", "Research"],
  "preview": "/assets/data-selection-cascade.webp",
  "preview_alt": "Books validation loss for 410M models trained on data selected by a hard-positive baseline, a two-stage cascade, and a mixture control.",
  "publishedAt": "2026-12-12T12:00:00-08:00"
}
---

Selecting useful training examples for a language model can require scoring a huge candidate pool. CoLoR-Filter uses a pair of small auxiliary language models to estimate how useful each sequence is for a downstream task. Running both models over every candidate can itself become a bottleneck.

This project asks whether a cheaper, ablated version of the auxiliary models can make the first pass, while the full scorer makes the final decisions.

## A cheap first pass, then a full rerank

The study removes transformer blocks from trained CoLoR auxiliary models. On a broad sample, deleting the middle two blocks preserves much of the full scorer’s ranking signal: the scores have a Spearman correlation of 0.89 with the full-model scores. But that aggregate measure hides the important case. Near the selection boundary, where small score differences determine which examples are kept, the ablated scorer falls close to chance.

The proposed cascade uses the middle-block ablation to shortlist candidates, then applies the full CoLoR scorer to that shortlist. With a candidate pool 1.5 times the final selection budget, the cascade raises AUC from 0.51 to 0.68 on the hardest boundary-local comparison.

## Does the selected data train a useful model?

The end-to-end experiment trains 410M-class target models on selected C4 sequences and measures Books validation loss. In the hard boundary-local setting, the cascade reaches 5.004 cross-entropy loss averaged over three seeds, compared with 5.038 for the hard-positive-only baseline. The cascade’s selected set has a Jaccard similarity of 0.49 with the set chosen by the full CoLoR filter, so the similar result comes from substantially different examples.

![Books validation loss comparing hard-positive-only selection, the cascade, and a mixture control](/assets/data-selection-cascade.webp)

The results are promising, but this is an initial study rather than a scaling claim. The cost and quality trade-off still needs validation across larger candidate pools, downstream tasks, and multi-stage cascades. The manuscript is currently marked as under review at COLM 2026.

[Research note](/data-selection-site/) · [Working paper (PDF)](/data-selection-site/colm2026-paper.pdf) · [Source on GitHub](https://github.com/myazdani/myazdani.github.io/tree/master/data-selection-site) · [CoLoR-Filter paper](https://arxiv.org/abs/2406.10670)
