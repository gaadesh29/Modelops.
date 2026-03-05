Add Experiment Status (Running / Completed / Aborted)

Currently experiments only show Success / Partial / Failed.

But in real ML platforms you also need lifecycle states.

Add status tags like:

Running
Completed
Aborted
Pending Review
Scheduled

Example:

Retrain with Q3 customer activity data
Status: Running

Why this helps:

shows active experimentation workflow

makes the page feel like a live system

2️⃣ Add Experiment Type

Right now the experiments look similar.

Add a small label under the title:

Example:

Type: Data Retraining
Type: Feature Engineering
Type: Model Architecture Change
Type: Hyperparameter Tuning

Example UI:

Retrain with Q3 customer activity data
Type: Data retraining

This helps users quickly understand what kind of experiment it is.

3️⃣ Add “Suggested by AI Agent” Tag

Since the system is agentic, make that explicit.

Example:

Suggested by: AI Agent

or badge:

AI Suggested

Example card:

Retrain with Q3 customer activity data
AI Suggested

This reinforces the agentic system narrative.

4️⃣ Add Business Impact Estimate

Right now you only show accuracy improvement.

Add a business impact line.

Example:

Accuracy: 82% → 87% (+5%)
Estimated churn reduction: 1.8%
Projected revenue recovery: $3.2M

This is very powerful in PM interviews because it connects ML to business value.

5️⃣ Add “Promote to Deployment” Action

After a successful experiment, users should be able to deploy it.

Add action buttons on each successful experiment:

View Details
Run Again
Promote to Deployment

Example:

Retrain with Q3 customer activity data
[View] [Promote to Deployment]

Clicking this should open the Deployment Recommendation screen you designed earlier.

6️⃣ Add Experiment Confidence Score

Since this is enterprise AI, add a confidence indicator.

Example:

Confidence Level: High

or

Confidence: 92%

This indicates how confident the system is that the improvement is statistically significant.

7️⃣ Add Dataset Used

Experiments should show the dataset used for training.

Example:

Dataset: Q3 Customer Activity

This supports data lineage and traceability.

8️⃣ Add “Experiment Details” Drawer

When clicking an experiment, open a detail panel.

Include:

Experiment hypothesis
Features added
Training dataset
Evaluation metrics
Runtime
Experiment owner

Example section:

Experiment Hypothesis
Retraining the model with updated customer behavior data will improve churn prediction accuracy.

This supports explainability.

9️⃣ Add Experiment Filters

Add filters above the list:

Filter by:
Experiment Type
Status
Owner
Date
Accuracy improvement

This makes it scalable for enterprise teams.

🔟 Add AI Experiment Insights Panel

Add a small AI insights panel on the right side.

Example:

AI Insights

3 experiments improved accuracy this quarter.
Best performing change: Feature engineering (avg_session_duration).
Recommendation: Promote PE-1042 to deployment.

This reinforces the agentic assistant concept.

Ideal Final Structure of This Page

Your experiments page would contain:

Experiments

Tabs
Suggested | Past Experiments

Summary Metrics
Total Experiments
Successful
Partial
Failed

Filters

Experiment List
Experiment name
Type
Dataset
Owner
Duration
Accuracy change
Status
Business impact
Actions

AI Insights Panel
One Small UX Detail That Would Impress Interviewers

Add a subtle indicator showing AI reasoning.

Example under suggested experiments:

Why this experiment?
Detected feature drift in customer_activity_score.