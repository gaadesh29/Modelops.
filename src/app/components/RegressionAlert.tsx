import { useNavigate } from "react-router";
import { useState } from "react";
import {
  AlertTriangle,
  TrendingDown,
  ArrowRight,
  Bot,
  GitBranch,
  BarChart3,
  MapPin,
  ChevronRight,
  ChevronDown,
  Database,
  Clock,
  Activity,
  Server,
  FileText,
  Layers,
  PanelRightOpen,
  PanelRightClose,
} from "lucide-react";
import { BackendReasoning, regressionAlertBlocks } from "./BackendReasoning";

const possibleCauses = [
  {
    icon: GitBranch,
    label: "Feature drift detected",
    detail: "customer_activity_score shifted +35% from training distribution",
    expanded: {
      severity: "High",
      detectedAt: "2026-03-04 09:12:43 UTC",
      affectedFeatures: [
        { name: "customer_activity_score", drift: "+35.2%", pValue: "0.0003", status: "critical" },
        { name: "session_frequency", drift: "+18.7%", pValue: "0.012", status: "warning" },
        { name: "last_purchase_days", drift: "+12.1%", pValue: "0.034", status: "warning" },
      ],
      pipeline: "feature-pipeline-prod-us-east-1",
      lastStableRun: "2026-03-02 14:30:00 UTC",
      dataSource: "PostgreSQL → feature_store.customer_features",
      sampleSize: "142,387 records analyzed",
      notes: "PSI (Population Stability Index) exceeded threshold of 0.25 on 3 features. Kolmogorov-Smirnov test confirms significant distribution shift since last training window (2026-02-15).",
    },
  },
  {
    icon: BarChart3,
    label: "Data distribution shift",
    detail: "Production data diverged significantly from training set",
    expanded: {
      severity: "Medium",
      detectedAt: "2026-03-04 08:45:17 UTC",
      affectedFeatures: [
        { name: "income_bracket", drift: "+22.4%", pValue: "0.008", status: "warning" },
        { name: "account_age_months", drift: "+9.3%", pValue: "0.041", status: "info" },
      ],
      pipeline: "data-ingestion-prod-batch-daily",
      lastStableRun: "2026-03-01 02:00:00 UTC",
      dataSource: "S3 → s3://prod-data-lake/customer-events/",
      sampleSize: "89,214 records in latest batch",
      notes: "Upstream marketing campaign (Campaign #4821) drove a 40% increase in new signups with different demographic profile. Training data from Q4 2025 no longer representative of current user base.",
    },
  },
  {
    icon: MapPin,
    label: "Regional performance imbalance",
    detail: "South region showing disproportionate accuracy degradation",
    expanded: {
      severity: "High",
      detectedAt: "2026-03-04 07:30:55 UTC",
      affectedFeatures: [
        { name: "region=South", drift: "Accuracy 61%", pValue: "< 0.001", status: "critical" },
        { name: "region=Midwest", drift: "Accuracy 72%", pValue: "0.015", status: "warning" },
        { name: "region=Northeast", drift: "Accuracy 88%", pValue: "0.42", status: "ok" },
      ],
      pipeline: "inference-service-prod-multi-region",
      lastStableRun: "2026-02-28 18:00:00 UTC",
      dataSource: "Kafka → topic:customer-predictions-regional",
      sampleSize: "31,492 predictions (South region, last 48h)",
      notes: "South region data pipeline had a schema change on 2026-03-01 that introduced null values in 'tenure_months' field. Fallback imputation is using mean=24 instead of regional median=38, causing systematic prediction bias.",
    },
  },
];

export default function RegressionAlert() {
  const navigate = useNavigate();
  const [expandedCause, setExpandedCause] = useState<string | null>(null);
  const [showRightPanel, setShowRightPanel] = useState(false);

  return (
    <div className="flex h-full relative">
      <div className="flex-1 p-8 overflow-y-auto">
        <button
          onClick={() => navigate("/")}
          className="text-[13px] text-muted-foreground hover:text-foreground transition-colors mb-4 flex items-center gap-1 cursor-pointer"
        >
          ← Back to Monitoring
        </button>

        <h1 className="text-foreground mb-1">AI Regression Investigation</h1>
        <p className="text-[14px] text-muted-foreground mb-8">
          Automated analysis of agent performance degradation
        </p>

        {/* Alert summary */}
        <div className="bg-card border border-red-200 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="text-[16px] text-foreground">Churn Prevention Agent</h3>
              <p className="text-[13px] text-muted-foreground">
                Production agent · Version 3.2
              </p>
            </div>
            <span className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] bg-red-50 text-red-700 border border-red-200" style={{ fontWeight: 500 }}>
              <AlertTriangle className="w-3 h-3" />
              Critical Alert
            </span>
          </div>

          <div className="grid grid-cols-3 gap-6 p-4 bg-muted/30 rounded-lg">
            <div>
              <p className="text-[12px] text-muted-foreground mb-1">Detected Issue</p>
              <div className="flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-red-500" />
                <span className="text-[15px]" style={{ fontWeight: 600 }}>
                  Accuracy Drop
                </span>
              </div>
            </div>
            <div>
              <p className="text-[12px] text-muted-foreground mb-1">Previous Accuracy</p>
              <p className="text-[15px] text-green-600" style={{ fontWeight: 600 }}>87%</p>
            </div>
            <div>
              <p className="text-[12px] text-muted-foreground mb-1">Current Accuracy</p>
              <p className="text-[15px] text-red-600" style={{ fontWeight: 600 }}>74%</p>
            </div>
          </div>
        </div>

        {/* Possible causes */}
        <div className="mb-8">
          <h3 className="text-[14px] text-foreground mb-4">Possible Causes Identified</h3>
          <div className="space-y-3">
            {possibleCauses.map((cause) => {
              const isExpanded = expandedCause === cause.label;
              return (
              <div
                key={cause.label}
                className="bg-card border border-border rounded-xl overflow-hidden hover:border-indigo-200 transition-all"
              >
                <button
                  onClick={() => setExpandedCause(isExpanded ? null : cause.label)}
                  className="w-full p-4 flex items-start gap-4 cursor-pointer text-left transition-colors hover:bg-muted/20"
                >
                  <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center shrink-0 mt-0.5">
                    <cause.icon className="w-4.5 h-4.5 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] text-foreground" style={{ fontWeight: 500 }}>
                      {cause.label}
                    </p>
                    <p className="text-[13px] text-muted-foreground mt-0.5">{cause.detail}</p>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-indigo-500 mt-1 transition-transform" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground mt-1 transition-transform" />
                  )}
                </button>

                {isExpanded && cause.expanded && (
                  <div className="border-t border-border bg-muted/10 px-5 py-4 space-y-4">
                    {/* Severity & Timestamp */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] border ${
                        cause.expanded.severity === "High"
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      }`} style={{ fontWeight: 600 }}>
                        <AlertTriangle className="w-3 h-3" />
                        {cause.expanded.severity} Severity
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        Detected: {cause.expanded.detectedAt}
                      </span>
                    </div>

                    {/* Affected features/metrics table */}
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
                            {cause.expanded.affectedFeatures.map((f) => (
                              <tr key={f.name} className="border-b border-border/50 last:border-b-0">
                                <td className="px-3 py-2">
                                  <code className="text-[11px] bg-muted/50 px-1.5 py-0.5 rounded">{f.name}</code>
                                </td>
                                <td className="px-3 py-2 tabular-nums" style={{ fontWeight: 500 }}>{f.drift}</td>
                                <td className="px-3 py-2 tabular-nums text-muted-foreground">{f.pValue}</td>
                                <td className="px-3 py-2">
                                  <span className={`inline-block w-2 h-2 rounded-full mr-1.5 ${
                                    f.status === "critical" ? "bg-red-500" :
                                    f.status === "warning" ? "bg-amber-500" :
                                    f.status === "ok" ? "bg-green-500" : "bg-blue-400"
                                  }`} />
                                  <span className="text-[11px] capitalize text-muted-foreground">{f.status}</span>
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
                        <code className="text-[11px] text-foreground break-all">{cause.expanded.pipeline}</code>
                      </div>
                      <div className="bg-card border border-border rounded-lg px-3 py-2.5">
                        <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Last Stable Run
                        </p>
                        <code className="text-[11px] text-foreground">{cause.expanded.lastStableRun}</code>
                      </div>
                      <div className="bg-card border border-border rounded-lg px-3 py-2.5">
                        <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                          <Database className="w-3 h-3" /> Data Source
                        </p>
                        <code className="text-[11px] text-foreground break-all">{cause.expanded.dataSource}</code>
                      </div>
                      <div className="bg-card border border-border rounded-lg px-3 py-2.5">
                        <p className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                          <Layers className="w-3 h-3" /> Sample Size
                        </p>
                        <code className="text-[11px] text-foreground">{cause.expanded.sampleSize}</code>
                      </div>
                    </div>

                    {/* Analysis notes */}
                    <div className="bg-indigo-50/50 border border-indigo-100 rounded-lg px-3.5 py-3">
                      <p className="text-[10px] text-indigo-600 mb-1 flex items-center gap-1" style={{ fontWeight: 600 }}>
                        <FileText className="w-3 h-3" /> Analysis Notes
                      </p>
                      <p className="text-[12px] text-indigo-900/80 leading-relaxed">
                        {cause.expanded.notes}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => navigate("/agent-investigation")}
          className="bg-indigo-600 text-white rounded-xl px-6 py-3 text-[14px] hover:bg-indigo-700 transition-colors flex items-center gap-2 cursor-pointer"
        >
          Run Root Cause Analysis
          <ArrowRight className="w-4 h-4" />
        </button>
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
            <h3 className="text-[15px]">Agent Reasoning</h3>
          </div>
          <button
            onClick={() => setShowRightPanel(false)}
            className="p-1.5 rounded-md hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
            title="Hide panel"
          >
            <PanelRightClose className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-4">
          <p className="text-[13px] text-indigo-900 leading-relaxed">
            The agent will analyze training vs production datasets, check feature drift metrics,
            and evaluate performance across segments.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>
            Investigation Steps
          </p>
          {[
            "Compare dataset distributions",
            "Analyze feature drift metrics",
            "Evaluate regional performance",
            "Detect data anomalies",
            "Generate root cause summary",
          ].map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-[11px] text-muted-foreground shrink-0" style={{ fontWeight: 500 }}>
                {i + 1}
              </span>
              <span className="text-[13px] text-foreground">{step}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 p-3 bg-muted/40 rounded-lg">
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            <span style={{ fontWeight: 500 }}>Transparency:</span> All reasoning steps will be
            visible. You can pause or modify the investigation at any point.
          </p>
        </div>

        <BackendReasoning
          title="Backend Activity"
          blocks={regressionAlertBlocks}
        />
      </div>
      )}
    </div>
  );
}