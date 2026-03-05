import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  CheckCircle2,
  Loader2,
  Clock,
  ArrowRight,
  AlertTriangle,
  TrendingDown,
  Bot,
  ChevronRight,
  ChevronDown,
  Database,
  Server,
  Activity,
  FileText,
  Layers,
  Pause,
  Play,
  XCircle,
  RotateCcw,
  PanelRightOpen,
  PanelRightClose,
} from "lucide-react";
import { BackendReasoning, investigationBlocks } from "./BackendReasoning";

const steps = [
  {
    label: "Compare training dataset vs production dataset",
    detail: "Analyzing 2.4M training records against 890K production records",
    analysis: {
      duration: "2.3s",
      summary: "Significant divergence detected between training and production datasets.",
      metrics: [
        { label: "Training records analyzed", value: "2,412,038" },
        { label: "Production records analyzed", value: "891,204" },
        { label: "Schema compatibility", value: "47/47 features matched" },
        { label: "Null rate increase", value: "+4.2% in production" },
      ],
      details: "Production dataset shows a 4.2% increase in null values across 'tenure_months' and 'last_login_days' features. Row-level comparison reveals a 23% shift in the demographic composition of incoming records since 2026-02-28, likely due to Campaign #4821.",
    },
  },
  {
    label: "Analyze feature drift metrics",
    detail: "Calculating PSI and KS statistics across 47 features",
    analysis: {
      duration: "3.8s",
      summary: "3 features exceeded PSI threshold; 5 features flagged by KS test.",
      metrics: [
        { label: "Features analyzed", value: "47" },
        { label: "PSI threshold breaches", value: "3 features > 0.25" },
        { label: "KS test failures", value: "5 features (p < 0.05)" },
        { label: "Top drifted feature", value: "customer_activity_score (+35.2%)" },
      ],
      details: "customer_activity_score (PSI=0.41), session_frequency (PSI=0.29), and income_bracket (PSI=0.27) all exceeded the 0.25 PSI threshold. The KS test additionally flagged last_purchase_days (D=0.18, p=0.034) and signup_channel (D=0.16, p=0.019). Drift is concentrated in behavioral and demographic features.",
    },
  },
  {
    label: "Evaluate agent accuracy by region",
    detail: "Segmenting performance across 6 geographic regions",
    analysis: {
      duration: "1.9s",
      summary: "South region accuracy dropped to 61%; other regions within tolerance.",
      metrics: [
        { label: "Regions evaluated", value: "6" },
        { label: "Worst performing", value: "South (61% accuracy)" },
        { label: "Best performing", value: "Northeast (88% accuracy)" },
        { label: "Overall accuracy", value: "74% (was 87%)" },
      ],
      details: "South region is responsible for 62% of the overall accuracy drop. Midwest shows moderate degradation (72%). West (83%), Northeast (88%), and Pacific (85%) remain within acceptable ranges. South region data pipeline had a schema change on 2026-03-01 that introduced systematic null imputation errors.",
    },
  },
  {
    label: "Detect data distribution anomalies",
    detail: "Running anomaly detection on input feature distributions",
    analysis: {
      duration: "4.1s",
      summary: "2 anomalous patterns detected in recent production batches.",
      metrics: [
        { label: "Batches scanned", value: "14 (last 7 days)" },
        { label: "Anomalous batches", value: "3 (March 1–3)" },
        { label: "Isolation Forest score", value: "0.82 (threshold 0.65)" },
        { label: "Affected records", value: "~38,400" },
      ],
      details: "Isolation Forest detected anomalous input distributions in batches from March 1–3. The anomaly is traced to a sudden influx of new-signup records with atypical tenure and income distributions. DBSCAN clustering confirms a new user cohort not represented in training data. Autoencoder reconstruction error spiked 3.2x on March 1.",
    },
  },
  {
    label: "Generate root cause summary",
    detail: "Synthesizing findings into actionable recommendations",
    analysis: {
      duration: "1.2s",
      summary: "Root cause identified: upstream data changes + new user cohort.",
      metrics: [
        { label: "Root causes identified", value: "2 primary, 1 contributing" },
        { label: "Confidence level", value: "High (92%)" },
        { label: "Recommended action", value: "Retrain with stratified sampling" },
        { label: "Estimated recovery", value: "85%+ accuracy within 48h" },
      ],
      details: "Primary causes: (1) Schema change in South region pipeline introducing null imputation errors, and (2) Campaign #4821 driving a new user demographic not in training data. Contributing factor: feature store cache serving stale values for 'session_frequency' between 06:00–09:00 UTC. Recommendation: fix schema mapping, retrain with 30-day stratified window, and add drift monitoring alerts at PSI > 0.20.",
    },
  },
];

const findings = [
  {
    icon: TrendingDown,
    color: "text-red-600",
    bg: "bg-red-50",
    title: "Feature drift detected",
    detail: "customer_activity_score (+35% shift from training distribution)",
    severity: "High",
    expanded: {
      detectedAt: "2026-03-04 09:12:43 UTC",
      affectedMetrics: [
        { name: "customer_activity_score", drift: "+35.2%", pValue: "0.0003", status: "critical" },
        { name: "session_frequency", drift: "+18.7%", pValue: "0.012", status: "warning" },
        { name: "last_purchase_days", drift: "+12.1%", pValue: "0.034", status: "warning" },
      ],
      pipeline: "feature-pipeline-prod-us-east-1",
      lastStableRun: "2026-03-02 14:30:00 UTC",
      dataSource: "PostgreSQL → feature_store.customer_features",
      sampleSize: "142,387 records analyzed",
      notes: "PSI exceeded threshold of 0.25 on 3 features. Kolmogorov-Smirnov test confirms significant distribution shift since last training window (2026-02-15). Recommend retraining with latest 30-day window.",
    },
  },
  {
    icon: AlertTriangle,
    color: "text-amber-600",
    bg: "bg-amber-50",
    title: "Regional accuracy drop",
    detail: "South region experiencing -14% accuracy degradation",
    severity: "Medium",
    expanded: {
      detectedAt: "2026-03-04 07:30:55 UTC",
      affectedMetrics: [
        { name: "region=South", drift: "Accuracy 61%", pValue: "< 0.001", status: "critical" },
        { name: "region=Midwest", drift: "Accuracy 72%", pValue: "0.015", status: "warning" },
        { name: "region=Northeast", drift: "Accuracy 88%", pValue: "0.42", status: "ok" },
      ],
      pipeline: "inference-service-prod-multi-region",
      lastStableRun: "2026-02-28 18:00:00 UTC",
      dataSource: "Kafka → topic:customer-predictions-regional",
      sampleSize: "31,492 predictions (South region, last 48h)",
      notes: "South region data pipeline had a schema change on 2026-03-01 that introduced null values in 'tenure_months' field. Fallback imputation using mean=24 instead of regional median=38, causing systematic prediction bias.",
    },
  },
  {
    icon: AlertTriangle,
    color: "text-amber-600",
    bg: "bg-amber-50",
    title: "Data distribution shift",
    detail: "3 features showing significant distribution changes (KS > 0.15)",
    severity: "Medium",
    expanded: {
      detectedAt: "2026-03-04 08:45:17 UTC",
      affectedMetrics: [
        { name: "income_bracket", drift: "+22.4%", pValue: "0.008", status: "warning" },
        { name: "account_age_months", drift: "+9.3%", pValue: "0.041", status: "info" },
        { name: "signup_channel", drift: "+15.8%", pValue: "0.019", status: "warning" },
      ],
      pipeline: "data-ingestion-prod-batch-daily",
      lastStableRun: "2026-03-01 02:00:00 UTC",
      dataSource: "S3 → s3://prod-data-lake/customer-events/",
      sampleSize: "89,214 records in latest batch",
      notes: "Upstream marketing campaign (Campaign #4821) drove a 40% increase in new signups with different demographic profile. Training data from Q4 2025 no longer representative of current user base. Consider stratified sampling for retrain.",
    },
  },
];

export default function AgentInvestigation() {
  const navigate = useNavigate();
  const [completedSteps, setCompletedSteps] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [expandedFinding, setExpandedFinding] = useState<string | null>(null);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [isCancelled, setIsCancelled] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    if (completedSteps >= steps.length) {
      setIsRunning(false);
      return;
    }
    const timer = setTimeout(() => {
      setCompletedSteps((prev) => prev + 1);
    }, 1200);
    return () => clearTimeout(timer);
  }, [completedSteps, isRunning]);

  const allDone = completedSteps >= steps.length;

  return (
    <div className="flex h-full relative">
      <div className="flex-1 p-8 overflow-y-auto">
        <button
          onClick={() => navigate("/regression-alert")}
          className="text-[13px] text-muted-foreground hover:text-foreground transition-colors mb-4 flex items-center gap-1 cursor-pointer"
        >
          ← Back to Alert
        </button>

        <h1 className="text-foreground mb-1">Agent Investigation Plan</h1>
        <p className="text-[14px] text-muted-foreground mb-8">
          AI agent is executing root cause analysis with full transparency
        </p>

        {/* Human-in-the-loop controls */}
        {!allDone && (
          <div className="flex items-center gap-2 mb-6">
            {!isCancelled ? (
              <>
                <button
                  onClick={() => setIsRunning((r) => !r)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] border transition-colors cursor-pointer ${
                    isRunning
                      ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                      : "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                  }`}
                  style={{ fontWeight: 500 }}
                >
                  {isRunning ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> Resume
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setIsRunning(false);
                    setIsCancelled(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition-colors cursor-pointer"
                  style={{ fontWeight: 500 }}
                >
                  <XCircle className="w-3.5 h-3.5" /> Cancel
                </button>
                {!isRunning && completedSteps > 0 && (
                  <span className="text-[11px] text-amber-600 ml-2 flex items-center gap-1">
                    <Pause className="w-3 h-3" /> Investigation paused — review steps before continuing
                  </span>
                )}
              </>
            ) : (
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] bg-red-50 text-red-700 border border-red-200" style={{ fontWeight: 500 }}>
                  <XCircle className="w-3 h-3" /> Investigation cancelled
                </span>
                <button
                  onClick={() => {
                    setIsCancelled(false);
                    setIsRunning(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition-colors cursor-pointer"
                  style={{ fontWeight: 500 }}
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Restart
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step timeline */}
        <div className="relative mb-10">
          {steps.map((step, i) => {
            const status =
              i < completedSteps ? "completed" : i === completedSteps && isRunning ? "running" : "pending";

            return (
              <div key={step.label} className="flex gap-4 mb-0">
                {/* Timeline connector */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      status === "completed"
                        ? "bg-green-100"
                        : status === "running"
                        ? "bg-indigo-100"
                        : "bg-muted"
                    }`}
                  >
                    {status === "completed" ? (
                      <CheckCircle2 className="w-4.5 h-4.5 text-green-600" />
                    ) : status === "running" ? (
                      <Loader2 className="w-4.5 h-4.5 text-indigo-600 animate-spin" />
                    ) : (
                      <Clock className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={`w-0.5 h-12 transition-colors duration-300 ${
                        i < completedSteps ? "bg-green-300" : "bg-border"
                      }`}
                    />
                  )}
                </div>

                {/* Content */}
                <div className="pb-8 flex-1">
                  <div className="flex items-center gap-3">
                    <p
                      className={`text-[14px] ${
                        status === "pending" ? "text-muted-foreground" : "text-foreground"
                      } ${status === "completed" ? "cursor-pointer hover:text-indigo-600 transition-colors" : ""}`}
                      style={{ fontWeight: 500 }}
                      onClick={() => {
                        if (status === "completed") {
                          setExpandedStep(expandedStep === i ? null : i);
                        }
                      }}
                    >
                      Step {i + 1}: {step.label}
                      {status === "completed" && (
                        expandedStep === i
                          ? <ChevronDown className="w-3.5 h-3.5 inline ml-1.5 text-indigo-500" />
                          : <ChevronRight className="w-3.5 h-3.5 inline ml-1.5 text-muted-foreground" />
                      )}
                    </p>
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full ${
                        status === "completed"
                          ? "bg-green-50 text-green-700"
                          : status === "running"
                          ? "bg-indigo-50 text-indigo-700"
                          : "bg-muted text-muted-foreground"
                      }`}
                      style={{ fontWeight: 500 }}
                    >
                      {status === "completed"
                        ? "Completed"
                        : status === "running"
                        ? "Running"
                        : "Pending"}
                    </span>
                  </div>
                  <p className="text-[13px] text-muted-foreground mt-1">{step.detail}</p>

                  {/* Expanded step analysis */}
                  {status === "completed" && expandedStep === i && step.analysis && (
                    <div className="mt-3 bg-muted/10 border border-border rounded-xl p-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] bg-green-50 text-green-700 border border-green-200" style={{ fontWeight: 600 }}>
                          <CheckCircle2 className="w-3 h-3" />
                          Completed in {step.analysis.duration}
                        </span>
                      </div>

                      <p className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>
                        {step.analysis.summary}
                      </p>

                      <div className="grid grid-cols-2 gap-2">
                        {step.analysis.metrics.map((m) => (
                          <div key={m.label} className="bg-card border border-border rounded-lg px-3 py-2">
                            <p className="text-[10px] text-muted-foreground mb-0.5">{m.label}</p>
                            <p className="text-[12px] text-foreground" style={{ fontWeight: 600 }}>{m.value}</p>
                          </div>
                        ))}
                      </div>

                      <div className="bg-indigo-50/50 border border-indigo-100 rounded-lg px-3.5 py-3">
                        <p className="text-[10px] text-indigo-600 mb-1 flex items-center gap-1" style={{ fontWeight: 600 }}>
                          <FileText className="w-3 h-3" /> Detailed Analysis
                        </p>
                        <p className="text-[12px] text-indigo-900/80 leading-relaxed">
                          {step.analysis.details}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Findings */}
        {allDone && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-[15px] text-foreground mb-4">Investigation Findings</h3>
            <div className="space-y-3 mb-8">
              {findings.map((f) => {
                const isExpanded = expandedFinding === f.title;
                return (
                <div
                  key={f.title}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:border-indigo-200 transition-all"
                >
                  <button
                    onClick={() => setExpandedFinding(isExpanded ? null : f.title)}
                    className="w-full p-4 flex items-start gap-4 cursor-pointer text-left transition-colors hover:bg-muted/20"
                  >
                    <div
                      className={`w-9 h-9 rounded-lg ${f.bg} flex items-center justify-center shrink-0`}
                    >
                      <f.icon className={`w-4.5 h-4.5 ${f.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[14px] text-foreground" style={{ fontWeight: 500 }}>
                        {f.title}
                      </p>
                      <p className="text-[13px] text-muted-foreground mt-0.5">{f.detail}</p>
                    </div>
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full ${
                        f.severity === "High"
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                      style={{ fontWeight: 500 }}
                    >
                      {f.severity}
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-indigo-500 mt-1" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground mt-1" />
                    )}
                  </button>

                  {isExpanded && f.expanded && (
                    <div className="border-t border-border bg-muted/10 px-5 py-4 space-y-4">
                      {/* Timestamp */}
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] border ${
                          f.severity === "High"
                            ? "bg-red-50 text-red-700 border-red-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`} style={{ fontWeight: 600 }}>
                          <AlertTriangle className="w-3 h-3" />
                          {f.severity} Severity
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          Detected: {f.expanded.detectedAt}
                        </span>
                      </div>

                      {/* Affected metrics table */}
                      <div>
                        <p className="text-[11px] text-muted-foreground mb-2 flex items-center gap-1.5" style={{ fontWeight: 600 }}>
                          <Activity className="w-3 h-3" />
                          Affected Metrics
                        </p>
                        <div className="bg-card border border-border rounded-lg overflow-hidden">
                          <table className="w-full text-[12px]">
                            <thead>
                              <tr className="border-b border-border bg-muted/30">
                                <th className="text-left px-3 py-2 text-muted-foreground" style={{ fontWeight: 600 }}>Feature / Segment</th>
                                <th className="text-left px-3 py-2 text-muted-foreground" style={{ fontWeight: 600 }}>Drift / Value</th>
                                <th className="text-left px-3 py-2 text-muted-foreground" style={{ fontWeight: 600 }}>p-value</th>
                                <th className="text-left px-3 py-2 text-muted-foreground" style={{ fontWeight: 600 }}>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {f.expanded.affectedMetrics.map((m) => (
                                <tr key={m.name} className="border-b border-border/50 last:border-b-0">
                                  <td className="px-3 py-2">
                                    <code className="text-[11px] bg-muted/50 px-1.5 py-0.5 rounded">{m.name}</code>
                                  </td>
                                  <td className="px-3 py-2 tabular-nums" style={{ fontWeight: 500 }}>{m.drift}</td>
                                  <td className="px-3 py-2 tabular-nums text-muted-foreground">{m.pValue}</td>
                                  <td className="px-3 py-2">
                                    <span className={`inline-block w-2 h-2 rounded-full mr-1.5 ${
                                      m.status === "critical" ? "bg-red-500" :
                                      m.status === "warning" ? "bg-amber-500" :
                                      m.status === "ok" ? "bg-green-500" : "bg-blue-400"
                                    }`} />
                                    <span className="text-[11px] capitalize text-muted-foreground">{m.status}</span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Infrastructure details */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-card border border-border rounded-lg px-3 py-2.5">
                          <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                            <Server className="w-3 h-3" /> Pipeline
                          </p>
                          <code className="text-[11px] text-foreground break-all">{f.expanded.pipeline}</code>
                        </div>
                        <div className="bg-card border border-border rounded-lg px-3 py-2.5">
                          <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Last Stable Run
                          </p>
                          <code className="text-[11px] text-foreground">{f.expanded.lastStableRun}</code>
                        </div>
                        <div className="bg-card border border-border rounded-lg px-3 py-2.5">
                          <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                            <Database className="w-3 h-3" /> Data Source
                          </p>
                          <code className="text-[11px] text-foreground break-all">{f.expanded.dataSource}</code>
                        </div>
                        <div className="bg-card border border-border rounded-lg px-3 py-2.5">
                          <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                            <Layers className="w-3 h-3" /> Sample Size
                          </p>
                          <code className="text-[11px] text-foreground">{f.expanded.sampleSize}</code>
                        </div>
                      </div>

                      {/* Analysis notes */}
                      <div className="bg-indigo-50/50 border border-indigo-100 rounded-lg px-3.5 py-3">
                        <p className="text-[10px] text-indigo-600 mb-1 flex items-center gap-1" style={{ fontWeight: 600 }}>
                          <FileText className="w-3 h-3" /> Analysis Notes
                        </p>
                        <p className="text-[12px] text-indigo-900/80 leading-relaxed">
                          {f.expanded.notes}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                );
              })}
            </div>

            <button
              onClick={() => navigate("/experiment-suggestions")}
              className="bg-indigo-600 text-white rounded-xl px-6 py-3 text-[14px] hover:bg-indigo-700 transition-colors flex items-center gap-2 cursor-pointer"
            >
              View Experiment Suggestions
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Right panel - collapsible */}
      {!showRightPanel && (
        <button
          onClick={() => setShowRightPanel(true)}
          className="absolute top-6 right-6 z-20 flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-lg shadow-sm hover:bg-muted transition-colors cursor-pointer text-[12px] text-muted-foreground hover:text-foreground"
          style={{ fontWeight: 500 }}
        >
          <PanelRightOpen className="w-4 h-4" />
          Show Panel
        </button>
      )}
      {showRightPanel && (
      <div className="w-80 shrink-0 border-l border-border bg-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Bot className="w-4.5 h-4.5 text-indigo-600" />
            </div>
            <h3 className="text-[15px]">Agent Status</h3>
          </div>
          <button
            onClick={() => setShowRightPanel(false)}
            className="p-1.5 rounded-md hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
            title="Hide panel"
          >
            <PanelRightClose className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-muted/40 rounded-xl p-4">
            <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
              Progress
            </p>
            <div className="w-full bg-muted rounded-full h-2 mt-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(completedSteps / steps.length) * 100}%` }}
              />
            </div>
            <p className="text-[12px] text-muted-foreground mt-2">
              {completedSteps} of {steps.length} steps completed
            </p>
          </div>

          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl">
            <p className="text-[12px] text-indigo-700 mb-1" style={{ fontWeight: 500 }}>
              Explainability
            </p>
            <p className="text-[13px] text-indigo-900 leading-relaxed">
              Each step is logged with full reasoning. Click any completed step to view detailed
              analysis.
            </p>
          </div>

          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              <span style={{ fontWeight: 500 }}>Human-in-the-loop:</span> You can pause, modify,
              or cancel this investigation at any time.
            </p>
          </div>

          <BackendReasoning
            title="Investigation Pipeline"
            blocks={investigationBlocks}
          />
        </div>
      </div>
      )}
    </div>
  );
}