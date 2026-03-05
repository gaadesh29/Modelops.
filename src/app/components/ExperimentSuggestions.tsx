import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import {
  ArrowRight,
  Bot,
  RefreshCw,
  Plus,
  Cpu,
  CheckCircle2,
  X,
  Pencil,
  TrendingUp,
  TrendingDown,
  Gauge,
  Zap,
  Clock,
  Calendar,
  FlaskConical,
  RotateCcw,
  Copy,
  PanelRightOpen,
  PanelRightClose,
  Play,
  Loader2,
  Sparkles,
  BarChart3,
  AlertTriangle,
  DollarSign,
  Target,
  Users,
  Shield,
  Trophy,
  ChevronDown,
  ChevronUp,
  SearchCode,
  Search,
  Database,
  Lightbulb,
  Rocket,
  User,
  Eye,
} from "lucide-react";
import { BackendReasoning, experimentBlocks } from "./BackendReasoning";
import { SARAH_CHEN_AVATAR } from "./avatars";
import { PieChart as RechartsPieChart, Pie, Cell } from "recharts";

const experiments = [
  {
    id: 1,
    title: "Retrain agent with latest dataset",
    description:
      "Update training data with last 90 days of production data to capture recent distribution changes",
    impact: "+6%",
    confidence: "High",
    confidenceScore: 92,
    confidenceColor: "text-green-600 bg-green-50",
    computeCost: "Medium",
    computeCostDollars: "$340",
    computeIcon: Cpu,
    timeEstimate: "~4 hours",
    type: "Data Retraining" as const,
    dataset: "Q4 2025 Production Logs",
    suggestedByAI: true,
    businessImpact: { churnReduction: "1.2%", revenueRecovery: "$1.8M" },
    hypothesis: "Retraining the model with updated production data will correct distribution drift and improve churn prediction accuracy.",
  },
  {
    id: 2,
    title: "Add feature: recent_payment_delay",
    description:
      "Incorporate payment delay signals which correlate strongly with churn behavior in recent data",
    impact: "+8%",
    confidence: "Medium",
    confidenceScore: 78,
    confidenceColor: "text-amber-600 bg-amber-50",
    computeCost: "Low",
    computeCostDollars: "$120",
    computeIcon: Zap,
    timeEstimate: "~2 hours",
    type: "Feature Engineering" as const,
    dataset: "Payment History + Customer Activity",
    suggestedByAI: true,
    businessImpact: { churnReduction: "1.8%", revenueRecovery: "$3.2M" },
    hypothesis: "Adding payment delay signals as a feature will capture early churn indicators that the current model misses.",
  },
  {
    id: 3,
    title: "Test alternative reasoning architecture",
    description:
      "Evaluate gradient boosting approach as alternative to current agent architecture",
    impact: "+4%",
    confidence: "Medium",
    confidenceScore: 65,
    confidenceColor: "text-amber-600 bg-amber-50",
    computeCost: "High",
    computeCostDollars: "$780",
    computeIcon: Cpu,
    timeEstimate: "~8 hours",
    type: "Model Architecture Change" as const,
    dataset: "Full Training Corpus v3.2",
    suggestedByAI: true,
    businessImpact: { churnReduction: "0.5%", revenueRecovery: "$0.8M" },
    hypothesis: "Gradient boosting may capture non-linear feature interactions better than the current architecture.",
  },
];

const pastExperiments = [
  {
    id: "PE-1042",
    title: "Retrain with Q3 customer activity data",
    model: "Churn Prevention Agent",
    ranDate: "Jan 15, 2026",
    ranBy: "Sarah Chen",
    outcome: "success" as const,
    lifecycleStatus: "Completed" as const,
    type: "Data Retraining" as const,
    dataset: "Q3 Customer Activity",
    suggestedByAI: true,
    confidenceScore: 94,
    accuracyBefore: "82%",
    accuracyAfter: "87%",
    accuracyDelta: "+5%",
    duration: "3h 42m",
    computeCost: "$310",
    businessImpact: { churnReduction: "1.5%", revenueRecovery: "$2.4M" },
    hypothesis: "Retraining the model with updated customer behavior data will improve churn prediction accuracy.",
    config: {
      optimizationMetric: "F1 Score",
      threshold: 0.68,
      features: ["customer_activity_score", "payment_delay_history", "customer_tenure"],
    },
  },
  {
    id: "PE-1038",
    title: "Add feature: avg_session_duration",
    model: "Churn Prevention Agent",
    ranDate: "Dec 28, 2025",
    ranBy: "James Park",
    outcome: "partial" as const,
    lifecycleStatus: "Completed" as const,
    type: "Feature Engineering" as const,
    dataset: "Session Analytics v2",
    suggestedByAI: false,
    confidenceScore: 61,
    accuracyBefore: "80%",
    accuracyAfter: "82%",
    accuracyDelta: "+2%",
    duration: "1h 55m",
    computeCost: "$95",
    businessImpact: { churnReduction: "0.4%", revenueRecovery: "$0.6M" },
    hypothesis: "Session duration correlates with engagement; adding it should help predict disengagement-driven churn.",
    config: {
      optimizationMetric: "Recall",
      threshold: 0.60,
      features: ["customer_activity_score", "avg_session_duration", "customer_tenure", "support_ticket_frequency"],
    },
  },
  {
    id: "PE-1031",
    title: "Switch to LightGBM architecture",
    model: "Churn Prevention Agent",
    ranDate: "Dec 10, 2025",
    ranBy: "Sarah Chen",
    outcome: "failed" as const,
    lifecycleStatus: "Aborted" as const,
    type: "Model Architecture Change" as const,
    dataset: "Full Training Corpus v3.1",
    suggestedByAI: true,
    confidenceScore: 42,
    accuracyBefore: "80%",
    accuracyAfter: "76%",
    accuracyDelta: "-4%",
    duration: "6h 10m",
    computeCost: "$620",
    businessImpact: { churnReduction: "-0.3%", revenueRecovery: "-$0.4M" },
    hypothesis: "LightGBM's gradient-based approach may capture non-linear patterns better than the current XGBoost model.",
    config: {
      optimizationMetric: "Accuracy",
      threshold: 0.72,
      features: ["customer_activity_score", "payment_delay_history", "customer_tenure", "recent_purchase_activity"],
    },
  },
  {
    id: "PE-1024",
    title: "Hyperparameter tuning (learning rate, depth)",
    model: "Churn Prevention Agent",
    ranDate: "Nov 22, 2025",
    ranBy: "Maria Lopez",
    outcome: "success" as const,
    lifecycleStatus: "Completed" as const,
    type: "Hyperparameter Tuning" as const,
    dataset: "Q2–Q3 Combined Dataset",
    suggestedByAI: false,
    confidenceScore: 83,
    accuracyBefore: "78%",
    accuracyAfter: "80%",
    accuracyDelta: "+2%",
    duration: "5h 15m",
    computeCost: "$450",
    businessImpact: { churnReduction: "0.6%", revenueRecovery: "$0.9M" },
    hypothesis: "Optimizing learning rate and tree depth will improve convergence and generalization on unseen data.",
    config: {
      optimizationMetric: "F1 Score",
      threshold: 0.65,
      features: ["customer_activity_score", "customer_tenure", "support_ticket_frequency"],
    },
  },
  {
    id: "PE-1019",
    title: "Retrain with updated churn labels",
    model: "Churn Prevention Agent",
    ranDate: "Nov 5, 2025",
    ranBy: "James Park",
    outcome: "success" as const,
    lifecycleStatus: "Completed" as const,
    type: "Data Retraining" as const,
    dataset: "Corrected Churn Labels v2",
    suggestedByAI: true,
    confidenceScore: 88,
    accuracyBefore: "75%",
    accuracyAfter: "78%",
    accuracyDelta: "+3%",
    duration: "4h 30m",
    computeCost: "$380",
    businessImpact: { churnReduction: "0.8%", revenueRecovery: "$1.2M" },
    hypothesis: "Correcting mislabeled churn instances will reduce noise in training and improve classification boundaries.",
    config: {
      optimizationMetric: "Precision",
      threshold: 0.70,
      features: ["customer_activity_score", "payment_delay_history", "customer_tenure"],
    },
  },
];

type ExperimentStatus = "pending" | "accepted" | "rejected" | "modified";
type ActiveTab = "suggested" | "past";
type RunState = "idle" | "running" | "completed";

const experimentResults: Record<number, {
  accuracy: { before: string; after: string; delta: string };
  recall: { before: string; after: string; delta: string };
  f1: { before: string; after: string; delta: string };
  latency: { before: string; after: string; delta: string };
  duration: string;
  samplesProcessed: string;
  recommendation: string;
  riskNotes: string[];
  nextSteps: string[];
  deployReady: boolean;
}> = {
  1: {
    accuracy: { before: "82%", after: "88%", delta: "+6%" },
    recall: { before: "74%", after: "81%", delta: "+7%" },
    f1: { before: "0.78", after: "0.84", delta: "+0.06" },
    latency: { before: "45ms", after: "48ms", delta: "+3ms" },
    duration: "3h 47m",
    samplesProcessed: "1.2M",
    recommendation: "Strong improvement across all key metrics. The retrained model with 90-day production data shows significant accuracy and recall gains with negligible latency increase. Recommend proceeding to canary deployment with 10% traffic split.",
    riskNotes: [
      "Slight latency increase (+3ms) — within acceptable SLA bounds",
      "Model size increased by 12% — monitor memory usage in production",
    ],
    nextSteps: [
      "Deploy to staging for integration testing",
      "Run A/B test against current production model",
      "Schedule canary rollout with automatic rollback",
    ],
    deployReady: true,
  },
  2: {
    accuracy: { before: "82%", after: "89%", delta: "+7%" },
    recall: { before: "74%", after: "85%", delta: "+11%" },
    f1: { before: "0.78", after: "0.87", delta: "+0.09" },
    latency: { before: "45ms", after: "52ms", delta: "+7ms" },
    duration: "1h 52m",
    samplesProcessed: "980K",
    recommendation: "Excellent results — adding recent_payment_delay produced the highest accuracy lift across all experiments. The recall improvement of +11% is particularly strong for catching at-risk customers. Latency increase is moderate but may need optimization before full deployment.",
    riskNotes: [
      "Latency increased by 7ms — consider feature caching for production",
      "New feature dependency on payment system — ensure data pipeline reliability",
    ],
    nextSteps: [
      "Optimize feature computation pipeline for lower latency",
      "Validate payment data freshness guarantees",
      "Proceed to deployment recommendation review",
    ],
    deployReady: true,
  },
  3: {
    accuracy: { before: "82%", after: "84%", delta: "+2%" },
    recall: { before: "74%", after: "76%", delta: "+2%" },
    f1: { before: "0.78", after: "0.80", delta: "+0.02" },
    latency: { before: "45ms", after: "62ms", delta: "+17ms" },
    duration: "7h 23m",
    samplesProcessed: "1.2M",
    recommendation: "Marginal improvement with significant latency trade-off. The gradient boosting architecture provides only +2% accuracy gain but adds 17ms latency and requires substantially more compute. Not recommended for production deployment at this time — consider further hyperparameter tuning before re-evaluating.",
    riskNotes: [
      "Latency increase of 17ms exceeds SLA threshold for real-time scoring",
      "High compute cost ($780) for minimal accuracy improvement",
      "Architecture change requires updated monitoring infrastructure",
    ],
    nextSteps: [
      "Investigate latency optimization (pruning, quantization)",
      "Consider hybrid ensemble approach instead",
      "Re-evaluate after Experiments 1 & 2 are deployed",
    ],
    deployReady: false,
  },
};

export default function ExperimentSuggestions() {
  const navigate = useNavigate();
  const [statuses, setStatuses] = useState<Record<number, ExperimentStatus>>({});
  const [activeTab, setActiveTab] = useState<ActiveTab>("suggested");
  const [expandedPast, setExpandedPast] = useState<string | null>(null);
  const [reapplyConfirm, setReapplyConfirm] = useState<string | null>(null);
  const [showRightPanel, setShowRightPanel] = useState(false);
  const [runStates, setRunStates] = useState<Record<number, RunState>>({});
  const [runProgress, setRunProgress] = useState<Record<number, number>>({});
  const timerRefs = useRef<Record<number, ReturnType<typeof setInterval>>>({});
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [expandedResults, setExpandedResults] = useState<Record<number, boolean>>({});
  const [analysisExpanded, setAnalysisExpanded] = useState<Record<string, boolean>>({
    comparison: true,
    business: true,
    roi: true,
    recommendation: true,
  });
  const [pastFilters, setPastFilters] = useState({
    type: "All",
    outcome: "All",
    owner: "All",
    search: "",
  });
  const [detailDrawer, setDetailDrawer] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const startExperiment = (id: number) => {
    setRunStates(prev => ({ ...prev, [id]: "running" }));
    setRunProgress(prev => ({ ...prev, [id]: 0 }));

    let progress = 0;
    timerRefs.current[id] = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(timerRefs.current[id]);
        setRunStates(prev => ({ ...prev, [id]: "completed" }));
        setExpandedResults(prev => ({ ...prev, [id]: true }));
      }
      setRunProgress(prev => ({ ...prev, [id]: Math.min(progress, 100) }));
    }, 400);
  };

  const startAllExperiments = () => {
    experiments.forEach(exp => {
      setStatuses(prev => ({ ...prev, [exp.id]: "accepted" }));
    });
    // Stagger the starts slightly for visual effect
    experiments.forEach((exp, idx) => {
      setTimeout(() => startExperiment(exp.id), idx * 600);
    });
  };

  // Check if all experiments are completed
  const allCompleted = experiments.every(exp => runStates[exp.id] === "completed");
  const anyRunning = experiments.some(exp => runStates[exp.id] === "running");
  const allPending = experiments.every(exp => !statuses[exp.id] || statuses[exp.id] === "pending");

  const filteredPastExperiments = pastExperiments.filter(exp => {
    if (pastFilters.type !== "All" && exp.type !== pastFilters.type) return false;
    if (pastFilters.outcome !== "All" && exp.outcome !== pastFilters.outcome) return false;
    if (pastFilters.owner !== "All" && exp.ranBy !== pastFilters.owner) return false;
    if (pastFilters.search && !exp.title.toLowerCase().includes(pastFilters.search.toLowerCase()) && !exp.id.toLowerCase().includes(pastFilters.search.toLowerCase())) return false;
    return true;
  });

  const drawerExp = detailDrawer ? pastExperiments.find(e => e.id === detailDrawer) : null;

  // Show analysis panel automatically when all complete
  useEffect(() => {
    if (allCompleted && !showAnalysis) {
      setShowAnalysis(true);
    }
  }, [allCompleted]);

  useEffect(() => {
    return () => {
      Object.values(timerRefs.current).forEach(clearInterval);
    };
  }, []);

  const setStatus = (id: number, status: ExperimentStatus) => {
    setStatuses((prev) => ({ ...prev, [id]: status }));
  };

  const hasAccepted = Object.values(statuses).some((s) => s === "accepted");

  return (
    <div className="flex h-full relative">
      <div className="flex-1 p-8 overflow-y-auto">
        <button
          onClick={() => navigate("/agent-investigation")}
          className="text-[13px] text-muted-foreground hover:text-foreground transition-colors mb-4 flex items-center gap-1 cursor-pointer"
        >
          ← Back to Investigation
        </button>

        <h1 className="text-foreground mb-1">Experiments</h1>
        <p className="text-[14px] text-muted-foreground mb-6">
          Agent-generated experiment recommendations and historical experiment runs
        </p>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1 mb-8 w-fit">
          <button
            onClick={() => setActiveTab("suggested")}
            className={`px-4 py-2 rounded-md text-[13px] transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === "suggested"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            style={{ fontWeight: activeTab === "suggested" ? 600 : 400 }}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Suggested
            <span className="text-[11px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full" style={{ fontWeight: 500 }}>
              {experiments.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("past")}
            className={`px-4 py-2 rounded-md text-[13px] transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === "past"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            style={{ fontWeight: activeTab === "past" ? 600 : 400 }}
          >
            <Clock className="w-3.5 h-3.5" />
            Past Experiments
            <span className="text-[11px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full" style={{ fontWeight: 500 }}>
              {pastExperiments.length}
            </span>
          </button>
        </div>

        {activeTab === "suggested" && (
          <>
        {/* Accept & Test All Button */}
        {allPending && (
          <div className="mb-6 bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-200 rounded-xl p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
                  <FlaskConical className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>Run All Experiments</h3>
                  <p className="text-[12px] text-muted-foreground mt-0.5 leading-relaxed">
                    Accept and test all {experiments.length} experiments simultaneously. Results will be compared side-by-side with AI-powered strategic analysis and deployment recommendations.
                  </p>
                </div>
              </div>
              <button
                onClick={startAllExperiments}
                className="px-5 py-2.5 text-white rounded-lg text-[13px] hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer shrink-0 shadow-md"
                style={{ fontWeight: 600, background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
              >
                <Play className="w-4 h-4" />
                Accept & Test All
              </button>
            </div>
          </div>
        )}

        {anyRunning && (
          <div className="mb-6 bg-indigo-50 border border-indigo-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
              <span className="text-[13px] text-indigo-800" style={{ fontWeight: 600 }}>
                Running {experiments.filter(e => runStates[e.id] === "running").length} experiment(s)...
              </span>
              <span className="text-[12px] text-indigo-600 ml-auto" style={{ fontWeight: 500 }}>
                {experiments.filter(e => runStates[e.id] === "completed").length}/{experiments.length} completed
              </span>
            </div>
            <div className="w-full h-2 bg-indigo-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${(experiments.filter(e => runStates[e.id] === "completed").length / experiments.length) * 100}%`,
                  background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
                }}
              />
            </div>
          </div>
        )}

        <div className="space-y-5">
          {experiments.map((exp) => {
            const status = statuses[exp.id] || "pending";

            return (
              <div
                key={exp.id}
                className={`bg-card border rounded-xl p-6 transition-all ${
                  status === "accepted"
                    ? "border-green-300 bg-green-50/30"
                    : status === "rejected"
                    ? "border-border opacity-50"
                    : "border-border hover:border-indigo-200"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 mt-0.5">
                      {exp.id === 1 ? (
                        <RefreshCw className="w-5 h-5 text-indigo-600" />
                      ) : exp.id === 2 ? (
                        <Plus className="w-5 h-5 text-indigo-600" />
                      ) : (
                        <Cpu className="w-5 h-5 text-indigo-600" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="text-[15px] text-foreground">
                          Experiment {exp.id}: {exp.title}
                        </h3>
                        {exp.suggestedByAI && (
                          <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200" style={{ fontWeight: 600 }}>
                            <Bot className="w-3 h-3" />
                            AI Suggested
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200" style={{ fontWeight: 500 }}>
                          {exp.type}
                        </span>
                        <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                          <Database className="w-3 h-3" />
                          {exp.dataset}
                        </span>
                      </div>
                      <p className="text-[13px] text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                  {status === "accepted" && (
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                  )}
                </div>

                {/* Business Impact */}
                <div className="flex items-center gap-4 px-3 py-2 bg-gradient-to-r from-green-50/60 to-emerald-50/40 border border-green-100 rounded-lg mb-3">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-green-600" />
                    <span className="text-[11px] text-muted-foreground">Est. Churn Reduction:</span>
                    <span className="text-[12px] text-green-700" style={{ fontWeight: 600 }}>{exp.businessImpact.churnReduction}</span>
                  </div>
                  <div className="w-px h-4 bg-green-200" />
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-green-600" />
                    <span className="text-[11px] text-muted-foreground">Revenue Recovery:</span>
                    <span className="text-[12px] text-green-700" style={{ fontWeight: 600 }}>{exp.businessImpact.revenueRecovery}</span>
                  </div>
                  <div className="w-px h-4 bg-green-200" />
                  <div className="flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-indigo-500" />
                    <span className="text-[11px] text-muted-foreground">Confidence:</span>
                    <span className={`text-[12px] ${exp.confidenceScore >= 80 ? "text-green-700" : exp.confidenceScore >= 60 ? "text-amber-700" : "text-red-600"}`} style={{ fontWeight: 600 }}>{exp.confidenceScore}%</span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-4 gap-4 p-3 bg-muted/30 rounded-lg mb-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                    <div>
                      <p className="text-[11px] text-muted-foreground">Expected Impact</p>
                      <p className="text-[14px] text-green-600" style={{ fontWeight: 600 }}>
                        {exp.impact}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge className="w-3.5 h-3.5 text-muted-foreground" />
                    <div>
                      <p className="text-[11px] text-muted-foreground">Confidence</p>
                      <span
                        className={`text-[12px] px-1.5 py-0.5 rounded ${exp.confidenceColor}`}
                        style={{ fontWeight: 500 }}
                      >
                        {exp.confidence}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <exp.computeIcon className="w-3.5 h-3.5 text-muted-foreground" />
                    <div>
                      <p className="text-[11px] text-muted-foreground">Compute Cost</p>
                      <p className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>
                        {exp.computeCost} · {exp.computeCostDollars}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-muted-foreground" />
                    <div>
                      <p className="text-[11px] text-muted-foreground">Time Estimate</p>
                      <p className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>
                        {exp.timeEstimate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                {status === "pending" && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setStatus(exp.id, "accepted")}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg text-[13px] hover:bg-green-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Accept
                    </button>
                    <button
                      onClick={() => navigate("/model-configuration")}
                      className="px-4 py-2 bg-muted text-foreground rounded-lg text-[13px] hover:bg-accent transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Modify
                    </button>
                    <button
                      onClick={() => setStatus(exp.id, "rejected")}
                      className="px-4 py-2 bg-muted text-muted-foreground rounded-lg text-[13px] hover:bg-red-50 hover:text-red-600 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      Reject
                    </button>
                  </div>
                )}
                {status === "accepted" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <p className="text-[13px] text-green-700" style={{ fontWeight: 500 }}>
                        ✓ Experiment accepted — will be included in retraining pipeline
                      </p>
                    </div>

                    {/* Run Experiment Button / Progress / Results */}
                    {(!runStates[exp.id] || runStates[exp.id] === "idle") && (
                      <button
                        onClick={() => startExperiment(exp.id)}
                        className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg text-[13px] hover:bg-indigo-700 transition-colors flex items-center gap-2 cursor-pointer"
                        style={{ fontWeight: 500 }}
                      >
                        <Play className="w-3.5 h-3.5" />
                        Run Experiment
                      </button>
                    )}

                    {runStates[exp.id] === "running" && (
                      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                          <span className="text-[13px] text-indigo-800" style={{ fontWeight: 600 }}>
                            Running Experiment {exp.id}...
                          </span>
                          <span className="text-[12px] text-indigo-600 ml-auto tabular-nums" style={{ fontWeight: 500 }}>
                            {Math.round(runProgress[exp.id] || 0)}%
                          </span>
                        </div>
                        <div className="w-full h-2 bg-indigo-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300 ease-out"
                            style={{
                              width: `${runProgress[exp.id] || 0}%`,
                              background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
                            }}
                          />
                        </div>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-[11px] text-indigo-600">
                            Training model on {exp.id === 1 ? "90-day" : exp.id === 2 ? "feature-augmented" : "architecture-variant"} dataset
                          </span>
                          <span className="text-[11px] text-indigo-500 ml-auto">
                            Est. {exp.timeEstimate}
                          </span>
                        </div>
                      </div>
                    )}

                    {runStates[exp.id] === "completed" && experimentResults[exp.id] && (() => {
                      const result = experimentResults[exp.id];
                      const isResultExpanded = expandedResults[exp.id] ?? true;
                      return (
                        <div className="space-y-0">
                          {/* Collapsible header */}
                          <button
                            onClick={() => setExpandedResults(prev => ({ ...prev, [exp.id]: !isResultExpanded }))}
                            className={`w-full flex items-center justify-between px-4 py-2.5 bg-card border border-border rounded-lg cursor-pointer hover:bg-muted/40 transition-colors ${isResultExpanded ? "rounded-b-none border-b-0" : ""}`}
                          >
                            <div className="flex items-center gap-2">
                              <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
                              <span className="text-[12px] text-foreground" style={{ fontWeight: 600 }}>
                                Test Results & AI Recommendation
                              </span>
                              {result.deployReady ? (
                                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full border border-green-200" style={{ fontWeight: 500 }}>
                                  Deploy Ready
                                </span>
                              ) : (
                                <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200" style={{ fontWeight: 500 }}>
                                  Needs Review
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-muted-foreground">
                                {result.duration} · {result.samplesProcessed} samples
                              </span>
                              {isResultExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                            </div>
                          </button>

                          {/* Collapsible content */}
                          {isResultExpanded && (
                            <div className="space-y-3 border border-border border-t-0 rounded-b-lg p-4 bg-card">
                              {/* Results Summary */}
                              <div className="bg-muted/20 border border-border rounded-lg overflow-hidden">
                                <div className="grid grid-cols-4 gap-0 divide-x divide-border">
                                  {[
                                    { label: "Accuracy", ...result.accuracy },
                                    { label: "Recall", ...result.recall },
                                    { label: "F1 Score", ...result.f1 },
                                    { label: "Latency", ...result.latency },
                                  ].map((m) => {
                                    const isPositive = m.delta.startsWith("+") && m.label !== "Latency";
                                    const isNeutral = m.label === "Latency" && parseInt(m.delta) <= 5;
                                    return (
                                      <div key={m.label} className="p-3 text-center">
                                        <p className="text-[10px] text-muted-foreground mb-1">{m.label}</p>
                                        <div className="flex items-center justify-center gap-1">
                                          <span className="text-[11px] text-muted-foreground">{m.before}</span>
                                          <ArrowRight className="w-2.5 h-2.5 text-muted-foreground" />
                                          <span className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>{m.after}</span>
                                        </div>
                                        <span
                                          className={`text-[11px] flex items-center justify-center gap-0.5 mt-0.5 ${
                                            isPositive ? "text-green-600" : isNeutral ? "text-amber-600" : m.label === "Latency" ? "text-red-500" : "text-green-600"
                                          }`}
                                          style={{ fontWeight: 600 }}
                                        >
                                          {isPositive ? <TrendingUp className="w-2.5 h-2.5" /> : m.label === "Latency" ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingUp className="w-2.5 h-2.5" />}
                                          {m.delta}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* AI Recommendation Panel */}
                              <div className={`border rounded-lg overflow-hidden ${result.deployReady ? "border-green-200 bg-green-50/30" : "border-amber-200 bg-amber-50/30"}`}>
                                <div className={`flex items-center gap-2 px-4 py-2.5 border-b ${result.deployReady ? "border-green-200 bg-green-50" : "border-amber-200 bg-amber-50"}`}>
                                  <Sparkles className={`w-3.5 h-3.5 ${result.deployReady ? "text-green-600" : "text-amber-600"}`} />
                                  <span className={`text-[12px] ${result.deployReady ? "text-green-800" : "text-amber-800"}`} style={{ fontWeight: 600 }}>
                                    AI Recommendation
                                  </span>
                                </div>
                                <div className="p-4 space-y-3">
                                  <div className="flex items-start gap-2">
                                    <Bot className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                                    <p className="text-[12px] text-foreground leading-relaxed">
                                      {result.recommendation}
                                    </p>
                                  </div>

                                  {/* Risk Notes */}
                                  {result.riskNotes.length > 0 && (
                                    <div className="bg-amber-50 border border-amber-200 rounded-md p-3">
                                      <div className="flex items-center gap-1.5 mb-1.5">
                                        <AlertTriangle className="w-3 h-3 text-amber-600" />
                                        <span className="text-[11px] text-amber-700" style={{ fontWeight: 600 }}>Risk Notes</span>
                                      </div>
                                      <ul className="space-y-1">
                                        {result.riskNotes.map((note, idx) => (
                                          <li key={idx} className="text-[11px] text-amber-800 leading-relaxed flex items-start gap-1.5">
                                            <span className="text-amber-400 mt-1 shrink-0">•</span>
                                            {note}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}

                                  {/* Next Steps */}
                                  <div>
                                    <p className="text-[11px] text-muted-foreground mb-1.5" style={{ fontWeight: 600 }}>Recommended Next Steps</p>
                                    <ul className="space-y-1">
                                      {result.nextSteps.map((step, idx) => (
                                        <li key={idx} className="text-[11px] text-foreground flex items-start gap-1.5">
                                          <span className="text-indigo-400 mt-0.5 shrink-0">{idx + 1}.</span>
                                          {step}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  {/* Action Buttons */}
                                  <div className="flex items-center gap-2 pt-1">
                                    {result.deployReady && (
                                      <button
                                        onClick={() => navigate("/deployment-recommendation")}
                                        className="px-3 py-1.5 bg-green-600 text-white rounded-md text-[12px] hover:bg-green-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                                        style={{ fontWeight: 500 }}
                                      >
                                        <ArrowRight className="w-3 h-3" />
                                        Proceed to Deployment
                                      </button>
                                    )}
                                    <button
                                      onClick={() => navigate("/model-configuration")}
                                      className="px-3 py-1.5 bg-muted text-foreground rounded-md text-[12px] hover:bg-accent transition-colors flex items-center gap-1.5 cursor-pointer"
                                      style={{ fontWeight: 500 }}
                                    >
                                      <Pencil className="w-3 h-3" />
                                      Adjust & Rerun
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                )}
                {status === "rejected" && (
                  <p className="text-[13px] text-muted-foreground">
                    Experiment rejected —{" "}
                    <button
                      onClick={() => setStatus(exp.id, "pending")}
                      className="text-indigo-600 hover:underline cursor-pointer"
                    >
                      undo
                    </button>
                  </p>
                )}
                {status === "modified" && (
                  <p className="text-[13px] text-amber-700" style={{ fontWeight: 500 }}>
                    ✎ Marked for modification — configure parameters before running
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Comprehensive AI Strategic Analysis Panel */}
        {allCompleted && showAnalysis && (
          <div className="mt-8 space-y-4">
            {/* Header Banner */}
            <div className="rounded-xl overflow-hidden border-2 border-indigo-300" style={{ background: "linear-gradient(135deg, #eef2ff 0%, #f5f3ff 50%, #fdf4ff 100%)" }}>
              <div className="px-6 py-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                      <Sparkles className="w-5.5 h-5.5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-[16px] text-foreground" style={{ fontWeight: 700 }}>AI Strategic Analysis</h2>
                      <p className="text-[12px] text-muted-foreground">All 3 experiments tested · Comparative analysis complete</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-green-100 text-green-700 px-2.5 py-1 rounded-full border border-green-200" style={{ fontWeight: 600 }}>
                      2 Deploy Ready
                    </span>
                    <span className="text-[10px] bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full border border-amber-200" style={{ fontWeight: 600 }}>
                      1 Needs Review
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 1: Side-by-Side Comparison Table */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setAnalysisExpanded(prev => ({ ...prev, comparison: !prev.comparison }))}
                className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/30 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-indigo-600" />
                  <span className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>Metric Comparison Matrix</span>
                </div>
                {analysisExpanded.comparison ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </button>
              {analysisExpanded.comparison && (
                <div className="p-5">
                  <div className="overflow-x-auto">
                    <table className="w-full text-[12px]">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2.5 px-3 text-muted-foreground" style={{ fontWeight: 600 }}>Metric</th>
                          <th className="text-center py-2.5 px-3 text-muted-foreground" style={{ fontWeight: 600 }}>Baseline</th>
                          {experiments.map(exp => (
                            <th key={exp.id} className="text-center py-2.5 px-3" style={{ fontWeight: 600 }}>
                              <div className="flex flex-col items-center gap-0.5">
                                <span className="text-foreground">Exp {exp.id}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${experimentResults[exp.id].deployReady ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"}`}>
                                  {experimentResults[exp.id].deployReady ? "Recommended" : "Hold"}
                                </span>
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { metric: "Accuracy", key: "accuracy" as const },
                          { metric: "Recall", key: "recall" as const },
                          { metric: "F1 Score", key: "f1" as const },
                          { metric: "Latency", key: "latency" as const },
                        ].map((row, ri) => (
                          <tr key={row.metric} className={ri < 3 ? "border-b border-border/50" : ""}>
                            <td className="py-3 px-3 text-muted-foreground" style={{ fontWeight: 500 }}>{row.metric}</td>
                            <td className="py-3 px-3 text-center text-muted-foreground">{experimentResults[1][row.key].before}</td>
                            {experiments.map(exp => {
                              const val = experimentResults[exp.id][row.key];
                              const isLatency = row.metric === "Latency";
                              const numDelta = parseInt(val.delta);
                              const isGood = isLatency ? numDelta <= 5 : val.delta.startsWith("+");
                              const isBad = isLatency ? numDelta > 10 : !val.delta.startsWith("+");
                              const best = !isLatency
                                ? Math.max(...experiments.map(e => parseFloat(experimentResults[e.id][row.key].delta)))
                                : Math.min(...experiments.map(e => parseInt(experimentResults[e.id][row.key].delta)));
                              const isBestVal = !isLatency
                                ? parseFloat(val.delta) === best
                                : parseInt(val.delta) === best;
                              return (
                                <td key={exp.id} className={`py-3 px-3 text-center ${isBestVal ? "bg-green-50/50" : ""}`}>
                                  <div className="flex flex-col items-center gap-0.5">
                                    <span className="text-foreground" style={{ fontWeight: 600 }}>{val.after}</span>
                                    <span className={`text-[11px] flex items-center gap-0.5 ${isGood ? "text-green-600" : isBad ? "text-red-500" : "text-amber-600"}`} style={{ fontWeight: 600 }}>
                                      {val.delta.startsWith("+") ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                                      {val.delta}
                                      {isBestVal && !isLatency && <Trophy className="w-2.5 h-2.5 text-amber-500 ml-0.5" />}
                                    </span>
                                  </div>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                        <tr className="border-t-2 border-border">
                          <td className="py-3 px-3 text-muted-foreground" style={{ fontWeight: 600 }}>Compute Cost</td>
                          <td className="py-3 px-3 text-center text-muted-foreground">—</td>
                          {experiments.map(exp => (
                            <td key={exp.id} className="py-3 px-3 text-center">
                              <span className="text-foreground" style={{ fontWeight: 500 }}>{exp.computeCostDollars}</span>
                            </td>
                          ))}
                        </tr>
                        <tr className="border-t border-border/50">
                          <td className="py-3 px-3 text-muted-foreground" style={{ fontWeight: 600 }}>Duration</td>
                          <td className="py-3 px-3 text-center text-muted-foreground">—</td>
                          {experiments.map(exp => (
                            <td key={exp.id} className="py-3 px-3 text-center">
                              <span className="text-foreground" style={{ fontWeight: 500 }}>{experimentResults[exp.id].duration}</span>
                            </td>
                          ))}
                        </tr>
                        <tr className="border-t border-border/50 bg-indigo-50/30">
                          <td className="py-3 px-3 text-indigo-700" style={{ fontWeight: 700 }}>AI Score</td>
                          <td className="py-3 px-3 text-center text-muted-foreground">—</td>
                          <td className="py-3 px-3 text-center">
                            <span className="text-[14px] text-green-600" style={{ fontWeight: 700 }}>8.4/10</span>
                          </td>
                          <td className="py-3 px-3 text-center bg-green-50/50">
                            <span className="text-[14px] text-green-600" style={{ fontWeight: 700 }}>9.2/10</span>
                            <Trophy className="w-3 h-3 text-amber-500 inline ml-1" />
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="text-[14px] text-amber-600" style={{ fontWeight: 700 }}>4.1/10</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Section 2: Business Impact Projections */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setAnalysisExpanded(prev => ({ ...prev, business: !prev.business }))}
                className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/30 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <span className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>Business Impact & Revenue Projections</span>
                </div>
                {analysisExpanded.business ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </button>
              {analysisExpanded.business && (
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      {
                        exp: "Exp 1: Retrain with latest data",
                        churn: "3.2% → 2.9%", churnSaved: "~180 customers/quarter",
                        revenue: "$265K", roi: "18%", confidence: "High",
                        color: "green", borderColor: "border-green-200", bgColor: "bg-green-50/50",
                      },
                      {
                        exp: "Exp 2: Add payment_delay feature",
                        churn: "3.2% → 2.7%", churnSaved: "~310 customers/quarter",
                        revenue: "$460K", roi: "27%", confidence: "Medium-High",
                        color: "green", borderColor: "border-green-200", bgColor: "bg-green-50/50",
                        best: true,
                      },
                      {
                        exp: "Exp 3: Gradient boosting arch.",
                        churn: "3.2% → 3.1%", churnSaved: "~60 customers/quarter",
                        revenue: "$85K", roi: "-12%", confidence: "Low",
                        color: "amber", borderColor: "border-amber-200", bgColor: "bg-amber-50/50",
                      },
                    ].map((item) => (
                      <div key={item.exp} className={`border ${item.borderColor} ${item.bgColor} rounded-lg p-4 relative ${item.best ? "ring-2 ring-green-300" : ""}`}>
                        {item.best && (
                          <div className="absolute -top-2.5 left-3">
                            <span className="text-[9px] bg-green-600 text-white px-2 py-0.5 rounded-full" style={{ fontWeight: 600 }}>
                              HIGHEST ROI
                            </span>
                          </div>
                        )}
                        <p className="text-[11px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>{item.exp}</p>
                        <div className="space-y-2.5">
                          <div>
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <Users className="w-3 h-3 text-indigo-500" />
                              <span className="text-[10px] text-muted-foreground">Churn Rate Reduction</span>
                            </div>
                            <p className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>{item.churn}</p>
                            <p className="text-[10px] text-green-600" style={{ fontWeight: 500 }}>{item.churnSaved}</p>
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <DollarSign className="w-3 h-3 text-green-600" />
                              <span className="text-[10px] text-muted-foreground">Projected Annual Revenue Saved</span>
                            </div>
                            <p className={`text-[16px] ${item.color === "green" ? "text-green-600" : "text-amber-600"}`} style={{ fontWeight: 700 }}>{item.revenue}</p>
                          </div>
                          <div className="flex items-center justify-between pt-1 border-t border-border/50">
                            <div>
                              <span className="text-[10px] text-muted-foreground">ROI</span>
                              <p className={`text-[13px] ${item.roi.startsWith("-") ? "text-red-600" : "text-green-600"}`} style={{ fontWeight: 700 }}>{item.roi}</p>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] text-muted-foreground">Confidence</span>
                              <p className={`text-[11px] ${item.confidence.includes("High") ? "text-green-600" : item.confidence === "Low" ? "text-red-500" : "text-amber-600"}`} style={{ fontWeight: 600 }}>{item.confidence}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Key Business Metrics */}
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { label: "Total Revenue at Risk", value: "$4.6M", sub: "Current annual churn cost", icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50" },
                      { label: "Max Recoverable (Exp 1+2)", value: "$725K", sub: "Combined deployment", icon: Target, color: "text-green-600", bg: "bg-green-50" },
                      { label: "Net Savings (after costs)", value: "$580K", sub: "After compute & infra costs", icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
                      { label: "Customer Lifetime Value", value: "+8%", sub: "Projected CLV improvement", icon: Users, color: "text-indigo-600", bg: "bg-indigo-50" },
                    ].map(m => (
                      <div key={m.label} className={`${m.bg} border border-border rounded-lg p-3`}>
                        <div className="flex items-center gap-1.5 mb-1">
                          <m.icon className={`w-3 h-3 ${m.color}`} />
                          <span className="text-[10px] text-muted-foreground" style={{ fontWeight: 500 }}>{m.label}</span>
                        </div>
                        <p className={`text-[18px] ${m.color}`} style={{ fontWeight: 700 }}>{m.value}</p>
                        <p className="text-[10px] text-muted-foreground">{m.sub}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Section 3: Risk-Adjusted Scoring */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setAnalysisExpanded(prev => ({ ...prev, roi: !prev.roi }))}
                className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/30 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-violet-600" />
                  <span className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>Risk-Adjusted Scoring & Prioritization</span>
                </div>
                {analysisExpanded.roi ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </button>
              {analysisExpanded.roi && (
                <div className="p-6 space-y-6">
                  {[
                    {
                      id: 2, rank: 1, title: "Add feature: recent_payment_delay",
                      scores: { accuracy: 9, latency: 6, cost: 9, risk: 7, business: 10 },
                      total: 9.2, verdict: "DEPLOY" as const,
                      verdictLabel: "Ready to Deploy",
                      reasoning: "Highest accuracy and recall gains with lowest compute cost. The +11% recall improvement directly translates to catching 1,500 more at-risk customers per quarter, generating an estimated $3.8M in retained annual revenue. The 7ms latency increase is within acceptable bounds with feature caching.",
                      highlights: [
                        { label: "Recall Gain", value: "+11%", color: "text-green-600" },
                        { label: "Revenue Impact", value: "$3.8M", color: "text-green-600" },
                        { label: "Compute Cost", value: "$120", color: "text-green-600" },
                      ],
                    },
                    {
                      id: 1, rank: 2, title: "Retrain with latest dataset",
                      scores: { accuracy: 8, latency: 9, cost: 7, risk: 8, business: 8 },
                      total: 8.4, verdict: "DEPLOY" as const,
                      verdictLabel: "Ready to Deploy",
                      reasoning: "Strong, balanced improvement with minimal risk. The model benefits from distribution drift correction using 90-day production data. Negligible latency impact (+3ms) makes this the safest deployment option. Provides solid foundation before adding payment_delay feature.",
                      highlights: [
                        { label: "Accuracy Gain", value: "+6%", color: "text-green-600" },
                        { label: "Revenue Impact", value: "$2.4M", color: "text-green-600" },
                        { label: "Latency Impact", value: "+3ms", color: "text-green-600" },
                      ],
                    },
                    {
                      id: 3, rank: 3, title: "Alternative architecture (gradient boosting)",
                      scores: { accuracy: 3, latency: 2, cost: 2, risk: 3, business: 2 },
                      total: 4.1, verdict: "DEFER" as const,
                      verdictLabel: "Defer — Not Recommended",
                      reasoning: "Poor cost-benefit ratio. The +2% accuracy gain does not justify the 38% latency increase (17ms), $780 compute cost, or infrastructure changes required. The 17ms latency increase would breach the 50ms SLA threshold under load. Defer until Exp 1 & 2 are deployed.",
                      highlights: [
                        { label: "Accuracy Gain", value: "+2%", color: "text-amber-600" },
                        { label: "Latency Hit", value: "+17ms", color: "text-red-500" },
                        { label: "Compute Cost", value: "$780", color: "text-red-500" },
                      ],
                    },
                  ].map(item => {
                    const scoreColor = item.total >= 8 ? "#22c55e" : item.total >= 5 ? "#f59e0b" : "#ef4444";
                    const scoreTrack = item.total >= 8 ? "#f0fdf4" : item.total >= 5 ? "#fffbeb" : "#fef2f2";
                    const scoreGradient = item.total >= 8
                      ? ["#22c55e", "#10b981"]
                      : item.total >= 5
                      ? ["#f59e0b", "#eab308"]
                      : ["#ef4444", "#dc2626"];
                    const categoryLabels: Record<string, { icon: string; label: string }> = {
                      accuracy: { icon: "\u{1F3AF}", label: "Accuracy" },
                      latency: { icon: "\u26A1", label: "Latency" },
                      cost: { icon: "\u{1F4B0}", label: "Cost" },
                      risk: { icon: "\u{1F6E1}\uFE0F", label: "Risk" },
                      business: { icon: "\u{1F4C8}", label: "Business" },
                    };
                    const ringR = 40;
                    const ringW = 7;
                    const ringCirc = 2 * Math.PI * (ringR - ringW);
                    return (
                    <div key={item.id} className="bg-card rounded-2xl border border-border/60 overflow-hidden" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 6px 24px rgba(0,0,0,0.03)" }}>
                      {/* Accent bar */}
                      <div className="h-[3px]" style={{ background: `linear-gradient(90deg, ${scoreGradient[0]}, ${scoreGradient[1]})` }} />

                      {/* Header */}
                      <div className="px-6 pt-5 pb-4 flex items-center justify-between">
                        <div className="flex items-center gap-3.5">
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center text-white"
                            style={{
                              fontWeight: 800, fontSize: "13px",
                              background: item.rank === 1 ? "linear-gradient(135deg, #22c55e, #059669)" : item.rank === 2 ? "linear-gradient(135deg, #6366f1, #4f46e5)" : "linear-gradient(135deg, #f59e0b, #d97706)",
                              boxShadow: item.rank === 1 ? "0 2px 8px rgba(34,197,94,0.25)" : item.rank === 2 ? "0 2px 8px rgba(99,102,241,0.25)" : "0 2px 8px rgba(245,158,11,0.25)",
                            }}
                          >
                            #{item.rank}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>Experiment {item.id}</span>
                            </div>
                            <p className="text-[12px] text-muted-foreground mt-0.5">{item.title}</p>
                          </div>
                        </div>
                        {item.verdict === "DEPLOY" ? (
                          <span className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full bg-green-50 text-green-700 border border-green-200" style={{ fontWeight: 600 }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            {item.verdictLabel}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200" style={{ fontWeight: 600 }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            {item.verdictLabel}
                          </span>
                        )}
                      </div>

                      <div className="mx-6 border-t border-border/30" />

                      {/* Score Body */}
                      <div className="px-6 py-5">
                        <div className="flex items-start gap-7">
                          {/* Main Score Donut */}
                          <div className="flex flex-col items-center shrink-0">
                            <div className="relative w-[120px] h-[120px]">
                              <div className="absolute inset-3 rounded-full blur-xl opacity-15" style={{ background: scoreColor }} />
                              <svg width="120" height="120" viewBox="0 0 84 84" className="relative z-10">
                                <circle cx="42" cy="42" r="33" fill="none" stroke={scoreTrack} strokeWidth="5" />
                                <circle
                                  cx="42" cy="42" r="33"
                                  fill="none" stroke={scoreColor} strokeWidth="5"
                                  strokeLinecap="round"
                                  strokeDasharray={`${(item.total / 10) * (2 * Math.PI * 33)} ${2 * Math.PI * 33}`}
                                  transform="rotate(-90 42 42)"
                                />
                                <text x="42" y="46" textAnchor="middle" fill={scoreColor} style={{ fontSize: "26px", fontWeight: 800 }}>
                                  {item.total}
                                </text>
                              </svg>
                            </div>
                            <span className="text-[10px] text-muted-foreground mt-2" style={{ fontWeight: 500 }}>Overall Score out of 10</span>
                          </div>

                          {/* Right Content */}
                          <div className="flex-1 min-w-0 space-y-4">
                            {/* Dimension Donuts */}
                            <div>
                              <p className="text-[10px] text-muted-foreground mb-3" style={{ fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>Dimension Breakdown</p>
                              <div className="flex items-center gap-1">
                                {Object.entries(item.scores).map(([key, score]) => {
                                  const c = score >= 7 ? "#22c55e" : score >= 4 ? "#f59e0b" : "#ef4444";
                                  const ct = score >= 7 ? "#f0fdf4" : score >= 4 ? "#fffbeb" : "#fef2f2";
                                  const r = 20; const w = 3.5;
                                  const circ = 2 * Math.PI * (r - w);
                                  const cat = categoryLabels[key];
                                  return (
                                    <div key={key} className="flex-1 rounded-xl border border-border/30 bg-muted/10 hover:bg-muted/30 transition-colors p-3 flex flex-col items-center gap-1.5">
                                      <div className="relative w-[44px] h-[44px]">
                                        <svg width="44" height="44" viewBox="0 0 40 40">
                                          <circle cx="20" cy="20" r={r - w} fill="none" stroke={ct} strokeWidth={w} />
                                          <circle
                                            cx="20" cy="20" r={r - w}
                                            fill="none" stroke={c} strokeWidth={w}
                                            strokeLinecap="round"
                                            strokeDasharray={`${(score / 10) * circ} ${circ}`}
                                            transform="rotate(-90 20 20)"
                                          />
                                          <text x="20" y="23" textAnchor="middle" fill={c} style={{ fontSize: "12px", fontWeight: 800 }}>
                                            {score}
                                          </text>
                                        </svg>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span className="text-[10px] leading-none">{cat.icon}</span>
                                        <span className="text-[10px] text-muted-foreground" style={{ fontWeight: 500 }}>{cat.label}</span>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Key Metrics */}
                            <div className="flex items-center gap-2">
                              {item.highlights.map(h => (
                                <div key={h.label} className="flex-1 rounded-lg border border-border/30 bg-muted/10 px-3 py-2.5 flex items-center justify-between">
                                  <span className="text-[10px] text-muted-foreground" style={{ fontWeight: 500 }}>{h.label}</span>
                                  <span className={`text-[14px] tabular-nums ${h.color}`} style={{ fontWeight: 700 }}>{h.value}</span>
                                </div>
                              ))}
                            </div>

                          </div>
                        </div>
                      </div>

                      {/* AI Analysis - full width */}
                      <div className="px-6 pb-5">
                        <div className="rounded-xl bg-gradient-to-br from-indigo-50/60 via-violet-50/40 to-purple-50/30 border border-indigo-100/60 p-4 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-100/30 to-transparent rounded-bl-full pointer-events-none" />
                          <div className="flex items-start gap-3 relative">
                            <div className="shrink-0 mt-0.5">
                              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="9" cy="9" r="6" stroke="url(#analysisGrad)" strokeWidth="1.5" fill="url(#analysisFill)" />
                                <line x1="13.2" y1="13.2" x2="17.5" y2="17.5" stroke="url(#analysisGrad)" strokeWidth="1.8" strokeLinecap="round" />
                                <rect x="5.5" y="10" width="1.5" height="3" rx="0.4" fill="#7c3aed" opacity="0.7" />
                                <rect x="8" y="8" width="1.5" height="5" rx="0.4" fill="#6366f1" opacity="0.8" />
                                <rect x="10.5" y="6.5" width="1.5" height="6.5" rx="0.4" fill="#8b5cf6" opacity="0.9" />
                                <path d="M6.2 9.5L8.8 7.5L11.3 6" stroke="white" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                                <circle cx="16" cy="4" r="0.8" fill="#8b5cf6" opacity="0.9" />
                                <line x1="16" y1="1.8" x2="16" y2="2.8" stroke="#8b5cf6" strokeWidth="0.7" strokeLinecap="round" opacity="0.6" />
                                <line x1="16" y1="5.2" x2="16" y2="6.2" stroke="#8b5cf6" strokeWidth="0.7" strokeLinecap="round" opacity="0.6" />
                                <line x1="13.8" y1="4" x2="14.8" y2="4" stroke="#8b5cf6" strokeWidth="0.7" strokeLinecap="round" opacity="0.6" />
                                <line x1="17.2" y1="4" x2="18.2" y2="4" stroke="#8b5cf6" strokeWidth="0.7" strokeLinecap="round" opacity="0.6" />
                                <defs>
                                  <linearGradient id="analysisGrad" x1="3" y1="17" x2="17" y2="3">
                                    <stop stopColor="#6366f1" />
                                    <stop offset="1" stopColor="#8b5cf6" />
                                  </linearGradient>
                                  <linearGradient id="analysisFill" x1="3" y1="15" x2="15" y2="3">
                                    <stop stopColor="#6366f1" stopOpacity="0.08" />
                                    <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.03" />
                                  </linearGradient>
                                </defs>
                              </svg>
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 mb-1.5">
                                <p className="text-[10px] text-indigo-600" style={{ fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>Analysis</p>
                                <div className="h-px flex-1 bg-gradient-to-r from-indigo-200/60 to-transparent" />
                                <Sparkles className="w-3 h-3 text-indigo-400/60" />
                              </div>
                              <p className="text-[12px] text-foreground/80 leading-[1.7]">{item.reasoning}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Section 4: Final Recommendation */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setAnalysisExpanded(prev => ({ ...prev, recommendation: !prev.recommendation }))}
                className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/30 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>Final Recommendation & Deployment Strategy</span>
                </div>
                {analysisExpanded.recommendation ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </button>
              {analysisExpanded.recommendation && (
                <div className="p-5 space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}>
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-[13px] text-green-800 mb-2" style={{ fontWeight: 700 }}>
                          Recommended: Staged deployment of Experiments 1 & 2
                        </h4>
                        <p className="text-[12px] text-green-800 leading-relaxed">
                          Deploy <span style={{ fontWeight: 600 }}>Experiment 1</span> (retrain with latest data) first as a low-risk baseline improvement, followed by <span style={{ fontWeight: 600 }}>Experiment 2</span> (add payment_delay feature) in a second phase. This staged approach delivers <span style={{ fontWeight: 600 }}>+13% combined accuracy improvement</span> with a projected <span style={{ fontWeight: 600 }}>$5.7M annual revenue recovery</span> at a total compute cost of only $460. Defer Experiment 3 until post-deployment performance review.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/30 rounded-lg p-4">
                    <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>Proposed Deployment Timeline</p>
                    <div className="space-y-3">
                      {[
                        { phase: "Phase 1", time: "Week 1-2", action: "Deploy Exp 1 to staging → A/B test → 10% canary rollout", status: "Low Risk", statusColor: "bg-green-50 text-green-700 border-green-200" },
                        { phase: "Phase 2", time: "Week 3-4", action: "Validate Exp 1 metrics → Deploy Exp 2 to staging → Feature pipeline setup", status: "Medium Risk", statusColor: "bg-amber-50 text-amber-700 border-amber-200" },
                        { phase: "Phase 3", time: "Week 5-6", action: "Combined model with both improvements → Full production rollout with rollback", status: "Monitored", statusColor: "bg-indigo-50 text-indigo-700 border-indigo-200" },
                        { phase: "Review", time: "Week 8", action: "Performance review → Re-evaluate Exp 3 architecture change", status: "Planned", statusColor: "bg-muted text-muted-foreground border-border" },
                      ].map((step, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] bg-indigo-600" style={{ fontWeight: 700 }}>
                              {idx + 1}
                            </div>
                            {idx < 3 && <div className="w-px h-5 bg-border mt-1" />}
                          </div>
                          <div className="flex-1 pb-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-foreground" style={{ fontWeight: 600 }}>{step.phase}</span>
                              <span className="text-[10px] text-muted-foreground">{step.time}</span>
                              <span className={`text-[9px] px-1.5 py-0.5 rounded-full border ${step.statusColor}`} style={{ fontWeight: 500 }}>
                                {step.status}
                              </span>
                            </div>
                            <p className="text-[11px] text-muted-foreground mt-0.5">{step.action}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => navigate("/deployment-recommendation")}
                      className="px-5 py-2.5 text-white rounded-lg text-[13px] hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer shadow-md"
                      style={{ fontWeight: 600, background: "linear-gradient(135deg, #22c55e, #16a34a)" }}
                    >
                      <ArrowRight className="w-4 h-4" />
                      Proceed with Exp 1 & 2 to Deployment
                    </button>
                    <button
                      onClick={() => navigate("/model-configuration")}
                      className="px-4 py-2.5 bg-muted text-foreground rounded-lg text-[13px] hover:bg-accent transition-colors flex items-center gap-2 cursor-pointer"
                      style={{ fontWeight: 500 }}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Modify Configuration
                    </button>
                    
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {hasAccepted && !allCompleted && (
          <button
            onClick={() => navigate("/deployment-recommendation")}
            className="mt-8 bg-indigo-600 text-white rounded-xl px-6 py-3 text-[14px] hover:bg-indigo-700 transition-colors flex items-center gap-2 cursor-pointer"
          >
            Proceed to Deployment
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
          </>
        )}

        {activeTab === "past" && (
          <div className="space-y-4">
            {/* Summary stats */}
            <div className="grid grid-cols-5 gap-3 mb-2">
              {[
                { label: "Total Experiments", value: pastExperiments.length.toString(), color: "text-foreground", icon: FlaskConical, bg: "bg-muted/50" },
                { label: "Successful", value: pastExperiments.filter(e => e.outcome === "success").length.toString(), color: "text-green-600", icon: CheckCircle2, bg: "bg-green-50" },
                { label: "Partial", value: pastExperiments.filter(e => e.outcome === "partial").length.toString(), color: "text-amber-600", icon: AlertTriangle, bg: "bg-amber-50" },
                { label: "Failed", value: pastExperiments.filter(e => e.outcome === "failed").length.toString(), color: "text-red-600", icon: X, bg: "bg-red-50" },
                { label: "Avg. Confidence", value: `${Math.round(pastExperiments.reduce((a, e) => a + e.confidenceScore, 0) / pastExperiments.length)}%`, color: "text-indigo-600", icon: Target, bg: "bg-indigo-50" },
              ].map(s => (
                <div key={s.label} className="bg-card border border-border rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[11px] text-muted-foreground">{s.label}</p>
                    <div className={`w-6 h-6 rounded-md ${s.bg} flex items-center justify-center`}>
                      <s.icon className={`w-3 h-3 ${s.color}`} />
                    </div>
                  </div>
                  <p className={`text-[20px] ${s.color}`} style={{ fontWeight: 600 }}>{s.value}</p>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="bg-card border border-border rounded-xl p-3">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 flex-1 min-w-[180px] bg-muted/40 rounded-lg px-3 py-2 border border-border/50">
                  <Search className="w-3.5 h-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    value={pastFilters.search}
                    onChange={(e) => setPastFilters({ ...pastFilters, search: e.target.value })}
                    placeholder="Search experiments..."
                    className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground/60"
                  />
                  {pastFilters.search && (
                    <button onClick={() => setPastFilters({ ...pastFilters, search: "" })} className="p-0.5 rounded hover:bg-muted transition-colors cursor-pointer">
                      <X className="w-3 h-3 text-muted-foreground" />
                    </button>
                  )}
                </div>
                <select
                  value={pastFilters.type}
                  onChange={(e) => setPastFilters({ ...pastFilters, type: e.target.value })}
                  className="text-[12px] px-3 py-2 bg-muted/40 border border-border/50 rounded-lg outline-none cursor-pointer"
                  style={{ fontWeight: 500 }}
                >
                  <option value="All">All Types</option>
                  <option value="Data Retraining">Data Retraining</option>
                  <option value="Feature Engineering">Feature Engineering</option>
                  <option value="Model Architecture Change">Architecture Change</option>
                  <option value="Hyperparameter Tuning">Hyperparameter Tuning</option>
                </select>
                <select
                  value={pastFilters.outcome}
                  onChange={(e) => setPastFilters({ ...pastFilters, outcome: e.target.value })}
                  className="text-[12px] px-3 py-2 bg-muted/40 border border-border/50 rounded-lg outline-none cursor-pointer"
                  style={{ fontWeight: 500 }}
                >
                  <option value="All">All Outcomes</option>
                  <option value="success">Successful</option>
                  <option value="partial">Partial</option>
                  <option value="failed">Failed</option>
                </select>
                <select
                  value={pastFilters.owner}
                  onChange={(e) => setPastFilters({ ...pastFilters, owner: e.target.value })}
                  className="text-[12px] px-3 py-2 bg-muted/40 border border-border/50 rounded-lg outline-none cursor-pointer"
                  style={{ fontWeight: 500 }}
                >
                  <option value="All">All Owners</option>
                  <option value="Sarah Chen">Sarah Chen</option>
                  <option value="James Park">James Park</option>
                  <option value="Maria Lopez">Maria Lopez</option>
                </select>
                {(pastFilters.type !== "All" || pastFilters.outcome !== "All" || pastFilters.owner !== "All" || pastFilters.search) && (
                  <button
                    onClick={() => setPastFilters({ type: "All", outcome: "All", owner: "All", search: "" })}
                    className="text-[11px] text-indigo-600 hover:text-indigo-700 cursor-pointer flex items-center gap-1"
                    style={{ fontWeight: 500 }}
                  >
                    <X className="w-3 h-3" />
                    Clear filters
                  </button>
                )}
                <span className="text-[11px] text-muted-foreground ml-auto">
                  {filteredPastExperiments.length} of {pastExperiments.length} experiments
                </span>
              </div>
            </div>

            {filteredPastExperiments.map((exp) => {
              const isExpanded = expandedPast === exp.id;
              const outcomeStyles = {
                success: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700", label: "Successful" },
                partial: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", label: "Partial Success" },
                failed: { bg: "bg-red-50", border: "border-red-200", text: "text-red-700", label: "Failed" },
              };
              const style = outcomeStyles[exp.outcome];

              return (
                <div
                  key={exp.id}
                  className="bg-card border border-border rounded-xl overflow-hidden transition-all hover:border-indigo-200"
                >
                  {/* Main row */}
                  <div
                    className="p-5 cursor-pointer"
                    onClick={() => setExpandedPast(isExpanded ? null : exp.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${style.bg}`}>
                          {exp.outcome === "success" ? (
                            <CheckCircle2 className={`w-5 h-5 ${style.text}`} />
                          ) : exp.outcome === "partial" ? (
                            <FlaskConical className={`w-5 h-5 ${style.text}`} />
                          ) : (
                            <X className={`w-5 h-5 ${style.text}`} />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="text-[11px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded" style={{ fontWeight: 500 }}>
                              {exp.id}
                            </span>
                            <h3 className="text-[14px] text-foreground" style={{ fontWeight: 500 }}>
                              {exp.title}
                            </h3>
                            {exp.suggestedByAI && (
                              <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200" style={{ fontWeight: 600 }}>
                                <Bot className="w-2.5 h-2.5" />
                                AI
                              </span>
                            )}
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${
                              exp.lifecycleStatus === "Completed" ? "bg-green-50 text-green-700 border-green-200" :
                              exp.lifecycleStatus === "Aborted" ? "bg-red-50 text-red-700 border-red-200" :
                              exp.lifecycleStatus === "Running" ? "bg-blue-50 text-blue-700 border-blue-200" :
                              "bg-muted text-muted-foreground border-border"
                            }`} style={{ fontWeight: 500 }}>
                              {exp.lifecycleStatus}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200" style={{ fontWeight: 500 }}>
                              {exp.type}
                            </span>
                            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                              <Database className="w-2.5 h-2.5" />
                              {exp.dataset}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[12px] text-muted-foreground flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {exp.ranDate}
                            </span>
                            <span className="text-[12px] text-muted-foreground flex items-center gap-1.5">
                              {exp.ranBy === "Sarah Chen" && (
                                <img src={SARAH_CHEN_AVATAR} alt="Sarah Chen" className="w-4 h-4 rounded-full object-cover" />
                              )}
                              by {exp.ranBy}
                            </span>
                            <span className="text-[12px] text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {exp.duration}
                            </span>
                            <span className={`text-[11px] flex items-center gap-1 ${exp.confidenceScore >= 80 ? "text-green-600" : exp.confidenceScore >= 60 ? "text-amber-600" : "text-red-500"}`} style={{ fontWeight: 500 }}>
                              <Target className="w-3 h-3" />
                              {exp.confidenceScore}% confidence
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <p className="text-[11px] text-muted-foreground">Accuracy</p>
                          <div className="flex items-center gap-1">
                            <span className="text-[12px] text-muted-foreground">{exp.accuracyBefore}</span>
                            <ArrowRight className="w-3 h-3 text-muted-foreground" />
                            <span className="text-[13px]" style={{ fontWeight: 600 }}>{exp.accuracyAfter}</span>
                            <span className={`text-[12px] flex items-center gap-0.5 ${
                              exp.accuracyDelta.startsWith("+") ? "text-green-600" : "text-red-600"
                            }`} style={{ fontWeight: 600 }}>
                              {exp.accuracyDelta.startsWith("+") ? (
                                <TrendingUp className="w-3 h-3" />
                              ) : (
                                <TrendingDown className="w-3 h-3" />
                              )}
                              {exp.accuracyDelta}
                            </span>
                          </div>
                          {exp.businessImpact.revenueRecovery && (
                            <p className={`text-[10px] mt-0.5 flex items-center justify-end gap-0.5 ${exp.businessImpact.revenueRecovery.startsWith("-") ? "text-red-500" : "text-green-600"}`} style={{ fontWeight: 500 }}>
                              <DollarSign className="w-2.5 h-2.5" />
                              {exp.businessImpact.revenueRecovery}
                            </p>
                          )}
                        </div>
                        <span className={`text-[11px] px-2.5 py-1 rounded-full border ${style.bg} ${style.border} ${style.text}`} style={{ fontWeight: 500 }}>
                          {style.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="border-t border-border px-5 pb-5">
                      {/* Hypothesis */}
                      <div className="mt-4 mb-4 bg-indigo-50/50 border border-indigo-100 rounded-lg p-3.5">
                        <div className="flex items-start gap-2">
                          <Lightbulb className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-[11px] text-indigo-700 mb-1" style={{ fontWeight: 600 }}>Experiment Hypothesis</p>
                            <p className="text-[12px] text-foreground/80 leading-relaxed">{exp.hypothesis}</p>
                          </div>
                        </div>
                      </div>

                      {/* Business Impact */}
                      <div className="mb-4 flex items-center gap-4 px-3 py-2.5 bg-gradient-to-r from-green-50/60 to-emerald-50/40 border border-green-100 rounded-lg">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-green-600" />
                          <span className="text-[11px] text-muted-foreground">Churn Reduction:</span>
                          <span className={`text-[12px] ${exp.businessImpact.churnReduction.startsWith("-") ? "text-red-600" : "text-green-700"}`} style={{ fontWeight: 600 }}>{exp.businessImpact.churnReduction}</span>
                        </div>
                        <div className="w-px h-4 bg-green-200" />
                        <div className="flex items-center gap-1.5">
                          <DollarSign className="w-3.5 h-3.5 text-green-600" />
                          <span className="text-[11px] text-muted-foreground">Revenue Impact:</span>
                          <span className={`text-[12px] ${exp.businessImpact.revenueRecovery.startsWith("-") ? "text-red-600" : "text-green-700"}`} style={{ fontWeight: 600 }}>{exp.businessImpact.revenueRecovery}</span>
                        </div>
                        <div className="w-px h-4 bg-green-200" />
                        <div className="flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5 text-indigo-500" />
                          <span className="text-[11px] text-muted-foreground">Confidence:</span>
                          <span className={`text-[12px] ${exp.confidenceScore >= 80 ? "text-green-700" : exp.confidenceScore >= 60 ? "text-amber-700" : "text-red-600"}`} style={{ fontWeight: 600 }}>{exp.confidenceScore}%</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-muted/30 rounded-lg p-4">
                          <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>
                            Configuration Used
                          </p>
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[12px] text-muted-foreground">Optimization Metric</span>
                              <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{exp.config.optimizationMetric}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[12px] text-muted-foreground">Threshold</span>
                              <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{exp.config.threshold}</span>
                            </div>
                            <div>
                              <span className="text-[12px] text-muted-foreground">Features</span>
                              <div className="flex flex-wrap gap-1.5 mt-1.5">
                                {exp.config.features.map(f => (
                                  <code key={f} className="text-[11px] bg-muted px-2 py-0.5 rounded">
                                    {f}
                                  </code>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-muted/30 rounded-lg p-4">
                          <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>
                            Run Details
                          </p>
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[12px] text-muted-foreground">Duration</span>
                              <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{exp.duration}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[12px] text-muted-foreground">Compute Cost</span>
                              <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{exp.computeCost}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[12px] text-muted-foreground">Agent</span>
                              <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{exp.model}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[12px] text-muted-foreground">Run By</span>
                              <span className="text-[12px] text-foreground flex items-center gap-1.5" style={{ fontWeight: 500 }}>
                                {exp.ranBy === "Sarah Chen" && (
                                  <img src={SARAH_CHEN_AVATAR} alt="Sarah Chen" className="w-4 h-4 rounded-full object-cover" />
                                )}
                                {exp.ranBy}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 mt-4">
                        {reapplyConfirm === exp.id ? (
                          <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-lg px-4 py-2.5 w-full">
                            <Bot className="w-4 h-4 text-indigo-600 shrink-0" />
                            <p className="text-[12px] text-indigo-800 flex-1">
                              This will create a new experiment using the same configuration from <span style={{ fontWeight: 600 }}>{exp.id}</span>. Continue?
                            </p>
                            <button
                              onClick={() => {
                                setReapplyConfirm(null);
                                navigate("/model-configuration");
                              }}
                              className="px-3 py-1.5 bg-indigo-600 text-white rounded-md text-[12px] hover:bg-indigo-700 transition-colors cursor-pointer flex items-center gap-1.5"
                              style={{ fontWeight: 500 }}
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              Confirm & Configure
                            </button>
                            <button
                              onClick={() => setReapplyConfirm(null)}
                              className="px-3 py-1.5 bg-muted text-muted-foreground rounded-md text-[12px] hover:bg-accent transition-colors cursor-pointer"
                              style={{ fontWeight: 500 }}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <>
                            {exp.outcome === "success" && (
                              <button
                                onClick={() => navigate("/deployment-recommendation")}
                                className="px-4 py-2 text-white rounded-lg text-[13px] hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                                style={{ fontWeight: 500, background: "linear-gradient(135deg, #22c55e, #16a34a)" }}
                              >
                                <Rocket className="w-3.5 h-3.5" />
                                Promote to Deployment
                              </button>
                            )}
                            <button
                              onClick={() => setReapplyConfirm(exp.id)}
                              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-[13px] hover:bg-indigo-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                              style={{ fontWeight: 500 }}
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              Re-apply
                            </button>
                            <button
                              onClick={() => navigate("/model-configuration")}
                              className="px-4 py-2 bg-muted text-foreground rounded-lg text-[13px] hover:bg-accent transition-colors flex items-center gap-1.5 cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              Clone & Modify
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); setDetailDrawer(exp.id); }}
                              className="px-4 py-2 bg-muted text-muted-foreground rounded-lg text-[13px] hover:bg-accent transition-colors flex items-center gap-1.5 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              Full Details
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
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
            <h3 className="text-[15px]">Agent Rationale</h3>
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
            Based on root cause analysis, I recommend prioritizing{" "}
            <span style={{ fontWeight: 600 }}>Experiment 2</span> (adding
            recent_payment_delay) as it has the highest expected impact with low compute cost.
          </p>
        </div>

        <div className="bg-muted/40 rounded-xl p-4 mb-4">
          <p className="text-[12px] text-muted-foreground mb-2" style={{ fontWeight: 500 }}>
            Decision Summary
          </p>
          <div className="space-y-2">
            {experiments.map((exp) => {
              const status = statuses[exp.id] || "pending";
              return (
                <div key={exp.id} className="flex items-center justify-between">
                  <span className="text-[12px] text-foreground">Exp {exp.id}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full ${
                      status === "accepted"
                        ? "bg-green-50 text-green-700"
                        : status === "rejected"
                        ? "bg-red-50 text-red-700"
                        : status === "modified"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-muted text-muted-foreground"
                    }`}
                    style={{ fontWeight: 500 }}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-3 bg-muted/40 rounded-lg">
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            <span style={{ fontWeight: 500 }}>Human-in-the-loop:</span> All experiment decisions
            require your explicit approval. The agent cannot execute experiments without consent.
          </p>
        </div>

        {/* AI Experiment Insights */}
        <div className="mt-4 bg-gradient-to-br from-indigo-50/60 to-violet-50/40 border border-indigo-100 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <h4 className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>AI Insights</h4>
          </div>
          <div className="space-y-2.5">
            {[
              { icon: <TrendingUp className="w-3 h-3 text-green-600" />, text: "3 experiments improved accuracy this quarter, avg +3.3%" },
              { icon: <Trophy className="w-3 h-3 text-amber-500" />, text: "Best performing: Feature engineering (avg_session_duration)" },
              { icon: <Rocket className="w-3 h-3 text-indigo-600" />, text: "Recommendation: Promote PE-1042 to deployment" },
              { icon: <AlertTriangle className="w-3 h-3 text-amber-500" />, text: "Detected feature drift in customer_activity_score — experiment suggested" },
            ].map((insight, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="mt-0.5 shrink-0">{insight.icon}</div>
                <p className="text-[11px] text-foreground/80 leading-relaxed">{insight.text}</p>
              </div>
            ))}
          </div>
        </div>

        <BackendReasoning
          title="Experiment Pipeline"
          blocks={experimentBlocks}
        />
      </div>
      )}

      {/* Experiment Details Drawer */}
      {detailDrawer && drawerExp && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setDetailDrawer(null)} />
          <div className="fixed right-0 top-0 h-full w-[480px] bg-card border-l border-border shadow-2xl z-50 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-indigo-600" />
                  <h2 className="text-[16px] text-foreground" style={{ fontWeight: 700 }}>Experiment Details</h2>
                </div>
                <button onClick={() => setDetailDrawer(null)} className="p-1.5 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              {/* Header info */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded" style={{ fontWeight: 500 }}>{drawerExp.id}</span>
                  {drawerExp.suggestedByAI && (
                    <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200" style={{ fontWeight: 600 }}>
                      <Bot className="w-2.5 h-2.5" />
                      AI Suggested
                    </span>
                  )}
                </div>
                <h3 className="text-[15px] text-foreground mb-2" style={{ fontWeight: 600 }}>{drawerExp.title}</h3>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200" style={{ fontWeight: 500 }}>{drawerExp.type}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    drawerExp.lifecycleStatus === "Completed" ? "bg-green-50 text-green-700 border-green-200" :
                    drawerExp.lifecycleStatus === "Aborted" ? "bg-red-50 text-red-700 border-red-200" :
                    "bg-muted text-muted-foreground border-border"
                  }`} style={{ fontWeight: 500 }}>{drawerExp.lifecycleStatus}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    drawerExp.outcome === "success" ? "bg-green-50 text-green-700 border-green-200" :
                    drawerExp.outcome === "partial" ? "bg-amber-50 text-amber-700 border-amber-200" :
                    "bg-red-50 text-red-700 border-red-200"
                  }`} style={{ fontWeight: 500 }}>
                    {drawerExp.outcome === "success" ? "Successful" : drawerExp.outcome === "partial" ? "Partial" : "Failed"}
                  </span>
                </div>
              </div>

              {/* Hypothesis */}
              <div className="mb-5 bg-indigo-50/50 border border-indigo-100 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-indigo-600" />
                  <p className="text-[12px] text-indigo-700" style={{ fontWeight: 600 }}>Experiment Hypothesis</p>
                </div>
                <p className="text-[12px] text-foreground/80 leading-relaxed">{drawerExp.hypothesis}</p>
              </div>

              {/* Metrics */}
              <div className="mb-5">
                <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>Evaluation Metrics</p>
                <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground">Accuracy Change</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12px] text-muted-foreground">{drawerExp.accuracyBefore}</span>
                      <ArrowRight className="w-3 h-3 text-muted-foreground" />
                      <span className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>{drawerExp.accuracyAfter}</span>
                      <span className={`text-[12px] ${drawerExp.accuracyDelta.startsWith("+") ? "text-green-600" : "text-red-600"}`} style={{ fontWeight: 600 }}>{drawerExp.accuracyDelta}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground">Optimization Metric</span>
                    <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{drawerExp.config.optimizationMetric}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground">Threshold</span>
                    <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{drawerExp.config.threshold}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground">Confidence Score</span>
                    <span className={`text-[12px] ${drawerExp.confidenceScore >= 80 ? "text-green-600" : drawerExp.confidenceScore >= 60 ? "text-amber-600" : "text-red-500"}`} style={{ fontWeight: 600 }}>{drawerExp.confidenceScore}%</span>
                  </div>
                </div>
              </div>

              {/* Business Impact */}
              <div className="mb-5">
                <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>Business Impact</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Users className="w-3 h-3 text-green-600" />
                      <span className="text-[10px] text-muted-foreground">Churn Reduction</span>
                    </div>
                    <p className={`text-[16px] ${drawerExp.businessImpact.churnReduction.startsWith("-") ? "text-red-600" : "text-green-600"}`} style={{ fontWeight: 700 }}>{drawerExp.businessImpact.churnReduction}</p>
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <DollarSign className="w-3 h-3 text-green-600" />
                      <span className="text-[10px] text-muted-foreground">Revenue Impact</span>
                    </div>
                    <p className={`text-[16px] ${drawerExp.businessImpact.revenueRecovery.startsWith("-") ? "text-red-600" : "text-green-600"}`} style={{ fontWeight: 700 }}>{drawerExp.businessImpact.revenueRecovery}</p>
                  </div>
                </div>
              </div>

              {/* Run Details */}
              <div className="mb-5">
                <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>Run Details</p>
                <div className="bg-muted/30 rounded-lg p-4 space-y-2.5">
                  {[
                    { label: "Dataset", value: drawerExp.dataset, icon: <Database className="w-3 h-3 text-muted-foreground" /> },
                    { label: "Duration", value: drawerExp.duration, icon: <Clock className="w-3 h-3 text-muted-foreground" /> },
                    { label: "Compute Cost", value: drawerExp.computeCost, icon: <DollarSign className="w-3 h-3 text-muted-foreground" /> },
                    { label: "Model", value: drawerExp.model, icon: <Cpu className="w-3 h-3 text-muted-foreground" /> },
                    { label: "Run Date", value: drawerExp.ranDate, icon: <Calendar className="w-3 h-3 text-muted-foreground" /> },
                    { label: "Run By", value: drawerExp.ranBy, icon: <User className="w-3 h-3 text-muted-foreground" /> },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-[12px] text-muted-foreground flex items-center gap-1.5">{item.icon}{item.label}</span>
                      <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-5">
                <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>Features Used</p>
                <div className="flex flex-wrap gap-1.5">
                  {drawerExp.config.features.map(f => (
                    <code key={f} className="text-[11px] bg-muted px-2 py-0.5 rounded">{f}</code>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-3 border-t border-border">
                {drawerExp.outcome === "success" && (
                  <button
                    onClick={() => { setDetailDrawer(null); navigate("/deployment-recommendation"); }}
                    className="px-4 py-2 text-white rounded-lg text-[13px] hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                    style={{ fontWeight: 500, background: "linear-gradient(135deg, #22c55e, #16a34a)" }}
                  >
                    <Rocket className="w-3.5 h-3.5" />
                    Promote to Deployment
                  </button>
                )}
                <button
                  onClick={() => { setDetailDrawer(null); navigate("/model-configuration"); }}
                  className="px-4 py-2 bg-muted text-foreground rounded-lg text-[13px] hover:bg-accent transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Re-apply
                </button>
                <button
                  onClick={() => { setDetailDrawer(null); navigate("/audit-trail"); }}
                  className="px-4 py-2 bg-muted text-muted-foreground rounded-lg text-[13px] hover:bg-accent transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5" />
                  Audit Trail
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}