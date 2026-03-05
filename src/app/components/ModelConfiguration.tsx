import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import {
  Bot,
  Sparkles,
  SlidersHorizontal,
  ToggleRight,
  BarChart3,
  Rocket,
  Save,
  ArrowLeft,
  TrendingUp,
  Target,
  AlertTriangle,
  CheckCircle2,
  Info,
  ChevronDown,
  GitBranch,
  PanelRightOpen,
  PanelRightClose,
} from "lucide-react";
import { BackendReasoning, configBlocks } from "./BackendReasoning";

const features = [
  { id: "activity", label: "Customer Activity Score", description: "Tracks user engagement frequency and recency" },
  { id: "payment", label: "Payment Delay History", description: "Days since last on-time payment, weighted average" },
  { id: "tenure", label: "Customer Tenure", description: "Total months as active customer" },
  { id: "purchases", label: "Recent Purchase Activity", description: "Purchase count and value in last 30 days" },
  { id: "support", label: "Support Ticket Frequency", description: "Number of support interactions in last 60 days" },
];

// Agent-recommended feature configurations per optimization metric
const agentFeatureRecommendations: Record<string, { enabled: string[]; rationale: string }> = {
  f1: {
    enabled: ["activity", "payment", "purchases"],
    rationale: "F1 Score balances precision and recall — the agent recommends high-signal behavioral features while excluding noisy ones.",
  },
  accuracy: {
    enabled: ["activity", "payment", "tenure", "purchases"],
    rationale: "For overall accuracy, the agent recommends enabling most features to maximize correct predictions across all classes.",
  },
  precision: {
    enabled: ["payment", "tenure"],
    rationale: "To maximize precision, the agent recommends only the most reliable, low-noise features to minimize false positives.",
  },
  recall: {
    enabled: ["activity", "payment", "purchases", "support", "tenure"],
    rationale: "To maximize recall, the agent recommends enabling all available features to catch every possible churn signal.",
  },
  revenue: {
    enabled: ["activity", "purchases", "tenure"],
    rationale: "For revenue impact, the agent prioritizes features that correlate with customer lifetime value and spending behavior.",
  },
  risk: {
    enabled: ["payment", "support", "activity"],
    rationale: "For risk reduction, the agent focuses on early warning signals — payment delays, support escalations, and activity drops.",
  },
};

// Agent-recommended thresholds per optimization metric
const agentThresholdRecommendations: Record<string, number> = {
  f1: 0.62,
  accuracy: 0.58,
  precision: 0.78,
  recall: 0.45,
  revenue: 0.55,
  risk: 0.50,
};

const metrics = [
  { value: "accuracy", label: "Accuracy" },
  { value: "precision", label: "Precision" },
  { value: "recall", label: "Recall" },
  { value: "f1", label: "F1 Score" },
  { value: "revenue", label: "Revenue Impact" },
  { value: "risk", label: "Risk Reduction" },
];

export default function ModelConfiguration() {
  const navigate = useNavigate();
  const [threshold, setThreshold] = useState(0.7);
  const [optimizationMetric, setOptimizationMetric] = useState("f1");
  const [featureStates, setFeatureStates] = useState<Record<string, boolean>>(
    Object.fromEntries(features.map((f) => [f.id, agentFeatureRecommendations["f1"].enabled.includes(f.id)]))
  );
  const [branchMode, setBranchMode] = useState(true);
  const [saved, setSaved] = useState(false);
  const [metricOpen, setMetricOpen] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(false);

  const isInitialMount = useRef(true);

  const agentRecommendedThreshold = agentThresholdRecommendations[optimizationMetric] ?? 0.62;
  const currentRecommendation = agentFeatureRecommendations[optimizationMetric] ?? agentFeatureRecommendations["f1"];

  // When optimization metric changes, auto-apply agent-recommended features
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    const rec = agentFeatureRecommendations[optimizationMetric];
    if (rec) {
      setFeatureStates(
        Object.fromEntries(features.map((f) => [f.id, rec.enabled.includes(f.id)]))
      );
      setThreshold(agentThresholdRecommendations[optimizationMetric] ?? 0.62);
      setSaved(false);
    }
  }, [optimizationMetric]);

  const toggleFeature = (id: string) => {
    setFeatureStates((prev) => ({ ...prev, [id]: !prev[id] }));
    setSaved(false);
  };

  const applyAiThreshold = () => {
    setThreshold(agentRecommendedThreshold);
    setSaved(false);
  };

  // Simulated impact based on current config
  const enabledCount = Object.values(featureStates).filter(Boolean).length;
  const thresholdDelta = (0.7 - threshold) * 20;
  const featureDelta = (enabledCount - 3) * 2;
  const projectedAccuracy = Math.min(95, Math.max(60, 74 + 8 + thresholdDelta * 0.3 + featureDelta));
  const projectedPrecision = Math.min(0.99, Math.max(0.5, 0.78 + (threshold - 0.62) * 0.4));
  const projectedRecall = Math.min(0.99, Math.max(0.5, 0.85 - (threshold - 0.62) * 0.3 + featureDelta * 0.02));

  return (
    <div className="flex h-full relative">
      <div className="flex-1 p-8 overflow-y-auto">
        <button
          onClick={() => navigate("/experiment-suggestions")}
          className="text-[13px] text-muted-foreground hover:text-foreground transition-colors mb-4 flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Experiments
        </button>

        <h1 className="text-foreground mb-1">Model Configuration</h1>
        <p className="text-[14px] text-muted-foreground mb-6">
          Review agent-recommended parameters and adjust before running the experiment
        </p>

        {/* Model Summary */}
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-4.5 h-4.5 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-[15px] text-foreground">Churn Prevention Agent</h3>
              <p className="text-[12px] text-muted-foreground">Feature drift and performance degradation detected</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 p-3 bg-muted/30 rounded-lg mb-3">
            <div>
              <p className="text-[11px] text-muted-foreground">Current Accuracy</p>
              <p className="text-[18px] text-red-600" style={{ fontWeight: 600 }}>74%</p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground">Previous Accuracy</p>
              <p className="text-[18px] text-foreground" style={{ fontWeight: 600 }}>87%</p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground">Drift Level</p>
              <p className="text-[18px] text-red-600" style={{ fontWeight: 600 }}>High</p>
            </div>
          </div>
          <div className="flex items-start gap-2 px-3 py-2.5 bg-indigo-50 border border-indigo-200 rounded-lg">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
            <p className="text-[12px] text-indigo-900 leading-relaxed">
              Agent detected performance drift and recommends adjusting threshold and retraining with updated features.
            </p>
          </div>
        </div>

        {/* Prediction Threshold */}
        <div className="bg-card border border-border rounded-xl p-5 mb-5">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            <h3 className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>Prediction Threshold</h3>
          </div>

          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="text-[12px] text-muted-foreground">Current Value:</span>
              <span className="text-[13px] text-foreground px-2 py-0.5 bg-muted rounded" style={{ fontWeight: 600 }}>
                {threshold.toFixed(2)}
              </span>
            </div>
            <button
              onClick={applyAiThreshold}
              className="flex items-center gap-1.5 text-[12px] text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer px-2.5 py-1 rounded-md bg-indigo-50 hover:bg-indigo-100"
              style={{ fontWeight: 500 }}
            >
              <Sparkles className="w-3 h-3" />
              Agent Suggested: {agentRecommendedThreshold}
            </button>
          </div>

          <div className="relative mb-3">
            <input
              type="range"
              min={0.3}
              max={0.95}
              step={0.01}
              value={threshold}
              onChange={(e) => {
                setThreshold(parseFloat(e.target.value));
                setSaved(false);
              }}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            {/* Agent marker */}
            <div
              className="absolute top-0 -mt-1 w-0.5 h-4 bg-indigo-400 rounded-full pointer-events-none"
              style={{ left: `${((agentRecommendedThreshold - 0.3) / 0.65) * 100}%` }}
            />
          </div>

          <div className="flex justify-between text-[11px] text-muted-foreground mb-4">
            <span>0.30 (High Recall)</span>
            <span>0.95 (High Precision)</span>
          </div>

          {/* Precision vs Recall trade-off */}
          <div className="grid grid-cols-2 gap-3 p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-2">
              <Target className="w-3.5 h-3.5 text-blue-600" />
              <div>
                <p className="text-[11px] text-muted-foreground">Precision</p>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all"
                      style={{ width: `${projectedPrecision * 100}%` }}
                    />
                  </div>
                  <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>
                    {projectedPrecision.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-3.5 h-3.5 text-violet-600" />
              <div>
                <p className="text-[11px] text-muted-foreground">Recall</p>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-violet-500 rounded-full transition-all"
                      style={{ width: `${projectedRecall * 100}%` }}
                    />
                  </div>
                  <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>
                    {projectedRecall.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground mt-3 flex items-center gap-1">
            <Info className="w-3 h-3" />
            Lower thresholds increase recall but may increase false positives.
          </p>
        </div>

        {/* Optimization Metric */}
        <div className="bg-card border border-border rounded-xl p-5 mb-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-indigo-600" />
            <h3 className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>Optimization Metric</h3>
          </div>

          <div className="relative mb-3">
            <button
              onClick={() => setMetricOpen(!metricOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 bg-muted/50 border border-border rounded-lg text-[13px] text-foreground cursor-pointer hover:bg-muted transition-colors"
            >
              <span style={{ fontWeight: 500 }}>
                {metrics.find((m) => m.value === optimizationMetric)?.label}
              </span>
              <div className="flex items-center gap-2">
                {optimizationMetric === "f1" && (
                  <span className="text-[10px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded" style={{ fontWeight: 500 }}>
                    Agent Recommended
                  </span>
                )}
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${metricOpen ? "rotate-180" : ""}`} />
              </div>
            </button>
            {metricOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10 overflow-hidden">
                {metrics.map((m) => (
                  <button
                    key={m.value}
                    onClick={() => {
                      setOptimizationMetric(m.value);
                      setMetricOpen(false);
                      setSaved(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 text-[13px] cursor-pointer transition-colors text-left ${
                      optimizationMetric === m.value
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <span style={{ fontWeight: optimizationMetric === m.value ? 500 : 400 }}>{m.label}</span>
                    {m.value === "f1" && (
                      <span className="text-[10px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded" style={{ fontWeight: 500 }}>
                        Agent Suggested
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <p className="text-[11px] text-muted-foreground flex items-center gap-1">
            <Info className="w-3 h-3" />
            The optimization metric determines how the agent prioritizes task performance.
          </p>
        </div>

        {/* Feature Configuration */}
        <div className="bg-card border border-border rounded-xl p-5 mb-5">
          <div className="flex items-center gap-2 mb-3">
            <ToggleRight className="w-4 h-4 text-indigo-600" />
            <h3 className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>Feature Configuration</h3>
          </div>

          <div className="flex items-start gap-2 px-3 py-2.5 bg-indigo-50 border border-indigo-200 rounded-lg mb-4">
            <Bot className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
            <p className="text-[12px] text-indigo-900 leading-relaxed">
              {currentRecommendation.rationale}
            </p>
          </div>

          <div className="space-y-2">
            {features.map((f) => {
              const enabled = featureStates[f.id];
              const isAgentRecommended = currentRecommendation.enabled.includes(f.id);
              return (
                <div
                  key={f.id}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                    enabled ? "bg-card border-border" : "bg-muted/20 border-transparent"
                  }`}
                >
                  <div className="flex-1 mr-4">
                    <div className="flex items-center gap-2">
                      <p className={`text-[13px] ${enabled ? "text-foreground" : "text-muted-foreground"}`} style={{ fontWeight: 500 }}>
                        {f.label}
                      </p>
                      {isAgentRecommended && (
                        <span className="text-[10px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded" style={{ fontWeight: 500 }}>
                          <Sparkles className="w-2.5 h-2.5 inline mr-0.5" />
                          Agent Suggested
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{f.description}</p>
                  </div>
                  <button
                    onClick={() => toggleFeature(f.id)}
                    className={`w-10 h-5.5 rounded-full transition-colors cursor-pointer relative ${
                      enabled ? "bg-indigo-600" : "bg-muted-foreground/30"
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-all ${
                        enabled ? "left-5" : "left-0.5"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expected Impact Simulation */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <h3 className="text-[14px] text-green-800" style={{ fontWeight: 600 }}>Expected Impact Simulation</h3>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-3">
            <div>
              <p className="text-[11px] text-green-700">Projected Accuracy</p>
              <p className="text-[20px] text-green-700" style={{ fontWeight: 600 }}>
                {projectedAccuracy.toFixed(0)}%
              </p>
              <p className="text-[12px] text-green-600" style={{ fontWeight: 500 }}>
                +{(projectedAccuracy - 74).toFixed(0)}%
              </p>
            </div>
            <div>
              <p className="text-[11px] text-green-700">Precision</p>
              <p className="text-[20px] text-green-700" style={{ fontWeight: 600 }}>
                {projectedPrecision.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-green-700">Recall</p>
              <p className="text-[20px] text-green-700" style={{ fontWeight: 600 }}>
                {projectedRecall.toFixed(2)}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-green-700 flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Estimates generated by agent simulation based on recent data patterns.
          </p>
        </div>

        {/* Branch mode toggle */}
        <div className="flex items-center gap-3 mb-5 p-3 bg-muted/30 border border-border rounded-lg">
          <button
            onClick={() => setBranchMode(!branchMode)}
            className={`w-9 h-5 rounded-full transition-colors cursor-pointer relative ${
              branchMode ? "bg-indigo-600" : "bg-muted-foreground/30"
            }`}
          >
            <div
              className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${
                branchMode ? "left-4.5" : "left-0.5"
              }`}
            />
          </button>
          <div className="flex items-center gap-1.5">
            <GitBranch className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>
              Create experiment branch instead of modifying production agent
            </span>
          </div>
        </div>

        {/* Action buttons */}
        {!saved ? (
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSaved(true);
              }}
              className="bg-indigo-600 text-white rounded-xl px-6 py-3 text-[14px] hover:bg-indigo-700 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Rocket className="w-4 h-4" />
              Run Experiment
            </button>
            <button
              onClick={() => setSaved(true)}
              className="bg-muted text-foreground rounded-xl px-6 py-3 text-[14px] hover:bg-accent transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Configuration
            </button>
            <button
              onClick={() => navigate("/experiment-suggestions")}
              className="text-muted-foreground rounded-xl px-6 py-3 text-[14px] hover:text-foreground transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-[14px] text-green-800" style={{ fontWeight: 500 }}>
                  Experiment Queued
                </p>
                <p className="text-[13px] text-green-700">
                  {branchMode
                    ? "Running on experiment branch. Production agent unchanged."
                    : "Configuration saved. Experiment will run with updated parameters."}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate("/deployment-recommendation")}
              className="bg-green-600 text-white rounded-lg px-4 py-2 text-[13px] hover:bg-green-700 transition-colors flex items-center gap-2 cursor-pointer"
            >
              View Deployment
              <Rocket className="w-3.5 h-3.5" />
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
            <h3 className="text-[15px] text-foreground">Churn Prevention Model</h3>
          </div>
          <button
            onClick={() => setShowRightPanel(false)}
            className="p-1.5 rounded-md hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
            title="Hide panel"
          >
            <PanelRightClose className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[12px] text-muted-foreground mb-4">Feature drift and performance degradation detected</p>

        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-4">
          <p className="text-[13px] text-indigo-900 leading-relaxed">
            Optimizing for <span style={{ fontWeight: 600 }}>{metrics.find((m) => m.value === optimizationMetric)?.label}</span>: I recommend setting the threshold to{" "}
            <span style={{ fontWeight: 600 }}>{agentRecommendedThreshold}</span> and enabling{" "}
            <span style={{ fontWeight: 600 }}>{currentRecommendation.enabled.length} features</span>. {currentRecommendation.rationale}
          </p>
        </div>

        <div className="space-y-3 mb-4">
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
              Transparency
            </p>
            <p className="text-[12px] text-foreground leading-relaxed">
              All agent-suggested changes are clearly marked. You can see the reasoning behind each recommendation.
            </p>
          </div>
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
              Human-in-the-Loop
            </p>
            <p className="text-[12px] text-foreground leading-relaxed">
              The agent suggests parameters, but you have full control to accept, modify, or reject every change before execution.
            </p>
          </div>
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
              Explainability
            </p>
            <p className="text-[12px] text-foreground leading-relaxed">
              Impact simulations show projected outcomes of your configuration changes in real time.
            </p>
          </div>
        </div>

        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-[11px] text-amber-800 leading-relaxed">
            <span style={{ fontWeight: 500 }}>Safety:</span> Experiment branch mode is enabled by default. Changes won't affect the production agent until explicitly deployed.
          </p>
        </div>

        <BackendReasoning
          title="Configuration API"
          blocks={configBlocks}
        />
      </div>
      )}
    </div>
  );
}