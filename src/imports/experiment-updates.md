Below are the exact changes you should make to this screen.

1️⃣ Update Traffic Split Labels

Current:

50% to new model (v3.4)
50% to current model (v3.2)

Change to:

50% → Candidate Model (Experiment)
50% → Current Production Model

This keeps it clear but infrastructure-agnostic.

2️⃣ Update Traffic Split Cards

Instead of referencing versions implicitly, label them as experiment rollout strategies.

Example:

Traffic Split

Option	Label
25 / 75	Conservative rollout
50 / 50	Balanced test (Recommended)
75 / 25	Aggressive rollout
Custom	Custom split

Small helper text:

Traffic will be split between the candidate experiment model and the current production model.

3️⃣ Update Test Hypothesis Text

Current text mentions:

Model v3.4 ... vs v3.2

Replace with:

Test Hypothesis

The candidate model trained with updated feature weights and recalibrated on recent behavioral data is expected to improve churn prediction accuracy by approximately 9% over the current production model, when evaluated on equivalent production traffic over a 7-day window, without increasing p95 latency beyond the defined performance threshold.

This keeps the scientific hypothesis but removes versioning.

4️⃣ Update A/B Test Summary

Current:

Traffic will be split 50/50 between v3.4 and v3.2

Replace with:

A/B Test Summary

Traffic will be split 50/50 between the candidate experiment model and the current production model for 7 days. Results will be evaluated at 95% statistical confidence with a minimum of 10,000 predictions per variant. The winning model will be determined based on accuracy improvements and latency constraints.

5️⃣ Add One Enterprise Detail (Important)

Since this is enterprise DS tooling, add a small field:

Experiment Owner

Example:

Owner: Data Science – Churn Team

and

Environment

Environment: Production Traffic (Controlled Experiment)

This shows governance and auditability.

6️⃣ Add AI Recommendation Indicator

Because this is an agentic system, highlight where the AI influenced configuration.

Example:

Under the 50/50 split:

⭐ Recommended by AI agent based on expected model variance

Also under confidence level:

95% confidence recommended to minimize false promotion risk
7️⃣ Optional but Strong Addition

Add a small Expected Impact preview.

Example:

Expected Experiment Impact

Predicted accuracy improvement: +7–9%
Expected revenue recovery: $4.8M annually
Risk level: Low