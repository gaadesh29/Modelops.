import { useState } from "react";
import {
  Code,
  Terminal,
  ChevronDown,
  ChevronRight,
  Braces,
  Database,
  Globe,
  Cpu,
  Zap,
} from "lucide-react";
import { AnimatedCodeBlock } from "./AnimatedCodeBlock";

export interface CodeBlock {
  id: string;
  label: string;
  language: string;
  icon: "api" | "query" | "config" | "pipeline" | "webhook";
  code: string;
  status?: "executed" | "pending" | "live";
}

const iconMap = {
  api: Globe,
  query: Database,
  config: Braces,
  pipeline: Cpu,
  webhook: Zap,
};

const statusColors = {
  executed: "bg-green-50 text-green-700 border-green-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  live: "bg-blue-50 text-blue-700 border-blue-200",
};

export function BackendReasoning({
  title = "Backend Activity",
  blocks,
}: {
  title?: string;
  blocks: CodeBlock[];
}) {
  const [expandedBlock, setExpandedBlock] = useState<string | null>(null);

  return (
    <div className="mt-4">
      <div className="flex items-center gap-2 mb-3">
        <Terminal className="w-3.5 h-3.5 text-indigo-500" />
        <p
          className="text-[11px] text-muted-foreground"
          style={{ fontWeight: 600 }}
        >
          {title.toUpperCase()}
        </p>
      </div>
      <div className="space-y-1.5">
        {blocks.map((block) => {
          const isExpanded = expandedBlock === block.id;
          const Icon = iconMap[block.icon];
          return (
            <div
              key={block.id}
              className="rounded-lg border border-border overflow-hidden bg-card"
            >
              <button
                onClick={() =>
                  setExpandedBlock(isExpanded ? null : block.id)
                }
                className="w-full flex items-center gap-2 px-3 py-2 text-left cursor-pointer hover:bg-muted/40 transition-colors"
              >
                <Icon className="w-3 h-3 text-muted-foreground shrink-0" />
                <span
                  className="text-[11px] text-foreground flex-1 truncate"
                  style={{ fontWeight: 500 }}
                >
                  {block.label}
                </span>
                {block.status && (
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded border shrink-0 ${
                      statusColors[block.status]
                    }`}
                    style={{ fontWeight: 600 }}
                  >
                    {block.status === "executed"
                      ? "Executed"
                      : block.status === "live"
                      ? "Live"
                      : "Pending"}
                  </span>
                )}
                {isExpanded ? (
                  <ChevronDown className="w-3 h-3 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0" />
                )}
              </button>

              {isExpanded && (
                <AnimatedCodeBlock
                  code={block.code}
                  language={block.language}
                  status={block.status}
                  blockId={block.id}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Pre-built block sets for each screen
export const monitorDetailBlocks: CodeBlock[] = [
  {
    id: "drift-psi",
    label: "Drift PSI Computation",
    language: "Python",
    icon: "pipeline",
    status: "live",
    code: `# modelops/metrics/drift.py
def compute_psi(training_dist, prod_dist, bins=10):
    """Population Stability Index"""
    psi_values = []
    for i in range(bins):
        train_pct = training_dist[i] + 1e-6
        prod_pct = prod_dist[i] + 1e-6
        psi = (prod_pct - train_pct) * \\
              np.log(prod_pct / train_pct)
        psi_values.append(psi)
    return sum(psi_values)

# Threshold: PSI > 0.25 → "Drifting"
# PSI 0.10–0.25 → "Minor Shift"`,
  },
  {
    id: "metrics-api",
    label: "GET /api/models/{id}/metrics",
    language: "REST API",
    icon: "api",
    status: "executed",
    code: `GET /api/v2/models/churn-prevention/metrics
Authorization: Bearer <service_token>
X-Request-ID: req_8f3a2b1c

Response 200:
{
  "model_id": "churn-prevention-v3.2",
  "accuracy": 0.74,
  "precision": 0.71,
  "recall": 0.68,
  "f1_score": 0.695,
  "latency_p50": 142,
  "latency_p99": 312,
  "drift_score": 0.41,
  "inference_count_24h": 42300,
  "error_rate": 0.012
}`,
  },
  {
    id: "retrain-trigger",
    label: "POST /api/pipelines/retrain",
    language: "REST API",
    icon: "api",
    status: "pending",
    code: `POST /api/v2/pipelines/retrain
Authorization: Bearer <user_token>
Content-Type: application/json

{
  "model_id": "churn-prevention",
  "trigger": "agent_suggestion",
  "approved_by": "user@company.com",
  "config": {
    "dataset_window": "30d",
    "features": ["customer_activity_score",
                 "payment_delay_history",
                 "recent_purchase_activity"],
    "hyperparams": {
      "learning_rate": 0.01,
      "max_depth": 8,
      "n_estimators": 500
    }
  }
}`,
  },
  {
    id: "threshold-update",
    label: "PATCH /api/models/{id}/config",
    language: "REST API",
    icon: "config",
    status: "pending",
    code: `PATCH /api/v2/models/churn-prevention/config
Authorization: Bearer <user_token>

{
  "prediction_threshold": 0.62,
  "previous_value": 0.70,
  "reason": "drift_compensation",
  "rollback_available": true,
  "audit_ref": "AUD-2026-0304-001"
}`,
  },
  {
    id: "feature-store",
    label: "Feature Store Query",
    language: "SQL",
    icon: "query",
    status: "live",
    code: `-- Feature drift monitoring query
SELECT
  feature_name,
  psi_score,
  ks_statistic,
  ks_p_value,
  CASE
    WHEN psi_score > 0.25 THEN 'DRIFTING'
    WHEN psi_score > 0.10 THEN 'MINOR_SHIFT'
    ELSE 'STABLE'
  END as drift_status
FROM feature_store.drift_metrics
WHERE model_id = 'churn-prevention'
  AND computed_at >= NOW() - INTERVAL '24h'
ORDER BY psi_score DESC;`,
  },
];

export const regressionAlertBlocks: CodeBlock[] = [
  {
    id: "alert-trigger",
    label: "Alert Detection Pipeline",
    language: "Python",
    icon: "pipeline",
    status: "executed",
    code: `# modelops/alerts/regression_detector.py
class RegressionDetector:
    def evaluate(self, model_id, window="7d"):
        baseline = self.get_baseline(model_id)
        current = self.get_current_metrics(
            model_id, window
        )
        delta = baseline.accuracy - current.accuracy
        if delta > self.threshold:  # threshold=0.05
            return Alert(
                severity="critical",
                model_id=model_id,
                accuracy_drop=f"-{delta*100:.0f}%",
                triggered_at=datetime.utcnow()
            )`,
  },
  {
    id: "alert-webhook",
    label: "POST /webhooks/alert",
    language: "REST API",
    icon: "webhook",
    status: "executed",
    code: `POST /api/v2/webhooks/alert
X-Webhook-Signature: sha256=a1b2c3...

{
  "event": "model.regression.detected",
  "model_id": "churn-prevention-v3.2",
  "severity": "critical",
  "metrics": {
    "accuracy_baseline": 0.87,
    "accuracy_current": 0.74,
    "delta": -0.13,
    "drift_psi": 0.41
  },
  "affected_regions": ["South", "Midwest"],
  "triggered_at": "2026-03-04T02:14:00Z",
  "notification_channels": [
    "slack:#ml-alerts",
    "pagerduty:team-ml-ops"
  ]
}`,
  },
  {
    id: "metric-comparison",
    label: "Metric Comparison Query",
    language: "SQL",
    icon: "query",
    status: "executed",
    code: `-- Compare baseline vs current performance
WITH baseline AS (
  SELECT AVG(accuracy) as avg_accuracy,
         AVG(latency_ms) as avg_latency
  FROM model_metrics
  WHERE model_id = 'churn-prevention'
    AND ts BETWEEN '2026-02-18' AND '2026-02-22'
),
current_period AS (
  SELECT AVG(accuracy) as avg_accuracy,
         AVG(latency_ms) as avg_latency
  FROM model_metrics
  WHERE model_id = 'churn-prevention'
    AND ts >= '2026-02-28'
)
SELECT
  b.avg_accuracy as baseline_acc,
  c.avg_accuracy as current_acc,
  ROUND((c.avg_accuracy - b.avg_accuracy) * 100, 1)
    as delta_pct
FROM baseline b, current_period c;`,
  },
];

export const investigationBlocks: CodeBlock[] = [
  {
    id: "dataset-compare",
    label: "Dataset Comparison Pipeline",
    language: "Python",
    icon: "pipeline",
    status: "executed",
    code: `# modelops/investigation/dataset_compare.py
class DatasetComparator:
    def run(self, model_id):
        train = self.load_dataset("training",
            model_id, n=2_412_038)
        prod = self.load_dataset("production",
            model_id, n=891_204)

        schema_check = self.validate_schema(
            train.columns, prod.columns
        )  # 47/47 matched
        null_analysis = self.compare_null_rates(
            train, prod
        )  # +4.2% in production
        demo_shift = self.demographic_analysis(
            train, prod, since="2026-02-28"
        )  # 23% composition shift

        return ComparisonReport(
            schema=schema_check,
            nulls=null_analysis,
            shifts=demo_shift,
            root_cause="Campaign #4821"
        )`,
  },
  {
    id: "drift-analysis",
    label: "POST /api/drift/analyze",
    language: "REST API",
    icon: "api",
    status: "executed",
    code: `POST /api/v2/drift/analyze
Authorization: Bearer <service_token>

{
  "model_id": "churn-prevention",
  "features": 47,
  "methods": ["psi", "ks_test"],
  "thresholds": {
    "psi_alert": 0.25,
    "ks_p_value": 0.05
  }
}

Response 200:
{
  "psi_breaches": [
    {"feature": "customer_activity_score",
     "psi": 0.41},
    {"feature": "session_frequency",
     "psi": 0.29},
    {"feature": "income_bracket",
     "psi": 0.27}
  ],
  "ks_failures": 5,
  "execution_time_ms": 3800
}`,
  },
  {
    id: "anomaly-detect",
    label: "Anomaly Detection Engine",
    language: "Python",
    icon: "pipeline",
    status: "executed",
    code: `# modelops/investigation/anomaly.py
from sklearn.ensemble import IsolationForest

detector = IsolationForest(
    contamination=0.1,
    random_state=42
)

# Scan last 14 batches
batches = load_recent_batches(days=7)
scores = detector.fit_predict(batches)

# Result: 3 anomalous batches (Mar 1-3)
# Isolation score: 0.82 (threshold 0.65)
# Affected records: ~38,400
# Autoencoder reconstruction error: 3.2x spike`,
  },
];

export const experimentBlocks: CodeBlock[] = [
  {
    id: "exp-create",
    label: "POST /api/experiments/create",
    language: "REST API",
    icon: "api",
    status: "pending",
    code: `POST /api/v2/experiments/create
Authorization: Bearer <user_token>

{
  "model_id": "churn-prevention",
  "name": "retrain_with_stratified_sampling",
  "type": "retraining",
  "config": {
    "dataset": {
      "source": "feature_store",
      "window": "30d",
      "sampling": "stratified",
      "strata": ["region", "tenure_bucket"]
    },
    "training": {
      "framework": "xgboost",
      "compute": "gpu-cluster-03",
      "max_runtime": "2h"
    },
    "evaluation": {
      "holdout_pct": 0.2,
      "metrics": ["accuracy", "f1", "auc_roc"]
    }
  }
}`,
  },
  {
    id: "ab-test",
    label: "A/B Test Configuration",
    language: "YAML",
    icon: "config",
    status: "pending",
    code: `# experiments/ab_test_config.yaml
experiment:
  name: feature_enrichment_test
  model: churn-prevention
  variants:
    control:
      model_version: v3.2
      traffic_split: 50%
    treatment:
      model_version: v3.4-candidate
      features:
        - recent_payment_delay   # new
        - customer_activity_score
        - payment_delay_history
      traffic_split: 50%
  duration: 72h
  success_criteria:
    primary_metric: accuracy
    min_improvement: 0.03
    confidence_level: 0.95
    guardrail_metrics:
      - latency_p99 < 350ms
      - error_rate < 0.02`,
  },
  {
    id: "training-pipeline",
    label: "Training Pipeline DAG",
    language: "Python",
    icon: "pipeline",
    status: "pending",
    code: `# modelops/pipelines/training_dag.py
from airflow import DAG

with DAG("retrain_churn_prevention",
         schedule=None,
         catchup=False) as dag:

    extract = PythonOperator(
        task_id="extract_features",
        python_callable=extract_from_store,
        op_kwargs={"window": "30d",
                   "sampling": "stratified"}
    )
    validate = PythonOperator(
        task_id="validate_data",
        python_callable=run_data_quality,
        op_kwargs={"min_rows": 500_000,
                   "null_threshold": 0.05}
    )
    train = PythonOperator(
        task_id="train_model",
        python_callable=train_xgboost,
        op_kwargs={"gpu": True,
                   "early_stopping": 50}
    )
    evaluate = PythonOperator(
        task_id="evaluate_model",
        python_callable=run_evaluation
    )
    register = PythonOperator(
        task_id="register_artifact",
        python_callable=register_to_mlflow
    )

    extract >> validate >> train >> \\
        evaluate >> register`,
  },
];

export const deploymentBlocks: CodeBlock[] = [
  {
    id: "deploy-canary",
    label: "POST /api/deploy/canary",
    language: "REST API",
    icon: "api",
    status: "pending",
    code: `POST /api/v2/deploy/canary
Authorization: Bearer <user_token>

{
  "model_id": "churn-prevention",
  "version": "v3.4",
  "canary_config": {
    "traffic_pct": 10,
    "monitoring_window": "48h",
    "auto_promote": true,
    "rollback_threshold": {
      "accuracy_min": 0.80,
      "latency_max_increase_pct": 15,
      "error_rate_max": 0.02
    }
  },
  "target": {
    "environment": "production",
    "regions": ["all"]
  },
  "approved_by": "user@company.com",
  "approval_timestamp": "2026-03-04T14:30:00Z"
}`,
  },
  {
    id: "k8s-manifest",
    label: "Kubernetes Deployment",
    language: "YAML",
    icon: "config",
    status: "pending",
    code: `# k8s/deployments/churn-prevention-canary.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: churn-prevention-v3.4-canary
  labels:
    app: churn-prevention
    version: v3.4
    track: canary
spec:
  replicas: 2
  selector:
    matchLabels:
      app: churn-prevention
      track: canary
  template:
    spec:
      containers:
        - name: model-server
          image: registry/churn-prevention:v3.4
          resources:
            limits:
              nvidia.com/gpu: 1
              memory: 8Gi
            requests:
              cpu: "2"
              memory: 4Gi
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /health
              port: 8080
            initialDelaySeconds: 10`,
  },
  {
    id: "rollback-handler",
    label: "Rollback Handler",
    language: "Python",
    icon: "pipeline",
    status: "live",
    code: `# modelops/deploy/rollback.py
class RollbackHandler:
    def monitor_and_rollback(self, deployment):
        while deployment.in_canary_window():
            metrics = self.fetch_metrics(
                deployment.model_id
            )
            if metrics.accuracy < 0.80:
                self.execute_rollback(
                    deployment,
                    reason="accuracy_below_threshold",
                    value=metrics.accuracy
                )
                self.notify(
                    channel="slack:#ml-alerts",
                    msg=f"Auto-rollback triggered: "
                        f"accuracy={metrics.accuracy}"
                )
                return RollbackResult.SUCCESS

            if metrics.latency_delta > 0.15:
                self.trigger_alert(
                    deployment,
                    "latency_increase",
                    delta=metrics.latency_delta
                )
            time.sleep(300)  # check every 5min`,
  },
  {
    id: "istio-traffic",
    label: "Istio Traffic Routing",
    language: "YAML",
    icon: "config",
    status: "pending",
    code: `# istio/virtual-service-canary.yaml
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: churn-prevention-routing
spec:
  hosts:
    - churn-prevention.ml.svc
  http:
    - route:
        - destination:
            host: churn-prevention.ml.svc
            subset: stable  # v3.2
          weight: 90
        - destination:
            host: churn-prevention.ml.svc
            subset: canary  # v3.4
          weight: 10
      retries:
        attempts: 3
        perTryTimeout: 500ms`,
  },
];

export const configBlocks: CodeBlock[] = [
  {
    id: "config-update",
    label: "PATCH /api/models/{id}/config",
    language: "REST API",
    icon: "api",
    status: "pending",
    code: `PATCH /api/v2/models/churn-prevention/config
Authorization: Bearer <user_token>
X-Audit-Reason: "agent_recommended_optimization"

{
  "threshold": 0.62,
  "features": {
    "enable": [
      "customer_activity_score",
      "payment_delay_history",
      "recent_purchase_activity"
    ],
    "disable": []
  },
  "optimization_metric": "f1_score",
  "branch": "experiment",
  "diff_from_production": {
    "threshold": {"old": 0.70, "new": 0.62},
    "features_added": [
      "recent_purchase_activity"
    ]
  }
}`,
  },
  {
    id: "feature-toggle",
    label: "Feature Toggle System",
    language: "Python",
    icon: "pipeline",
    status: "live",
    code: `# modelops/config/feature_toggles.py
class FeatureToggleManager:
    def apply_config(self, model_id, config):
        # Validate feature compatibility
        schema = self.feature_store.get_schema(
            model_id
        )
        for feat in config.enabled_features:
            assert feat in schema.columns, \\
                f"Feature {feat} not in store"

        # Create experiment branch
        branch = self.create_branch(
            model_id,
            base_version="v3.2",
            name=f"config-opt-{timestamp()}"
        )

        # Apply in sandbox first
        branch.update_threshold(config.threshold)
        branch.set_features(config.features)

        # Run impact simulation
        sim = self.simulate(branch, sample=10_000)
        return {
            "predicted_accuracy": sim.accuracy,
            "predicted_f1": sim.f1_score,
            "confidence_interval": sim.ci_95
        }`,
  },
  {
    id: "impact-sim",
    label: "Impact Simulation Query",
    language: "SQL",
    icon: "query",
    status: "executed",
    code: `-- Run impact simulation on holdout set
WITH predictions AS (
  SELECT
    record_id,
    predict_v32(features) as pred_current,
    predict_candidate(
      features,
      threshold := 0.62,
      extra_features := ARRAY[
        'recent_purchase_activity'
      ]
    ) as pred_new,
    actual_label
  FROM holdout_dataset
  WHERE sample_date >= '2026-02-28'
)
SELECT
  COUNT(*) as total_records,
  AVG(CASE WHEN pred_new = actual_label
      THEN 1.0 ELSE 0.0 END) as new_accuracy,
  AVG(CASE WHEN pred_current = actual_label
      THEN 1.0 ELSE 0.0 END) as current_accuracy
FROM predictions;
-- Result: +8.2% accuracy improvement`,
  },
];

export const auditBlocks: CodeBlock[] = [
  {
    id: "audit-query",
    label: "Audit Log Query",
    language: "SQL",
    icon: "query",
    status: "executed",
    code: `-- Fetch audit trail with full lineage
SELECT
  a.action_id,
  a.timestamp,
  a.action_type,
  a.actor,
  a.actor_type,  -- 'human' | 'agent'
  a.model_id,
  a.details,
  a.parent_action_id,  -- decision chain
  a.rollback_ref
FROM audit_log a
WHERE a.model_id = 'churn-prevention'
  AND a.timestamp >= '2026-03-01'
ORDER BY a.timestamp DESC;

-- 24 actions logged
-- 8 human decisions, 16 agent actions
-- Full decision chain traceable`,
  },
  {
    id: "compliance-api",
    label: "GET /api/compliance/report",
    language: "REST API",
    icon: "api",
    status: "executed",
    code: `GET /api/v2/compliance/report
  ?model_id=churn-prevention
  &from=2026-03-01
  &format=detailed

Response 200:
{
  "status": "fully_compliant",
  "checks": {
    "immutable_log": true,
    "rbac_enforced": true,
    "decision_traceable": true,
    "export_ready": true
  },
  "summary": {
    "total_actions": 24,
    "human_decisions": 8,
    "agent_actions": 16,
    "rollbacks_available": 6
  },
  "regulations": [
    "SOC2-Type2",
    "ISO27001",
    "GDPR-Art22"
  ]
}`,
  },
  {
    id: "export-endpoint",
    label: "POST /api/audit/export",
    language: "REST API",
    icon: "api",
    status: "pending",
    code: `POST /api/v2/audit/export
Authorization: Bearer <admin_token>

{
  "model_id": "churn-prevention",
  "date_range": {
    "from": "2026-03-01",
    "to": "2026-03-04"
  },
  "format": "pdf",
  "include": [
    "decision_chain",
    "model_versions",
    "config_changes",
    "deployment_history",
    "rollback_events"
  ],
  "recipient": "compliance@company.com",
  "sign_with": "company_gpg_key"
}`,
  },
];