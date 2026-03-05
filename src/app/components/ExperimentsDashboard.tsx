import { useState } from "react";
import { useNavigate } from "react-router";
import {
  FlaskConical,
  CheckCircle2,
  X,
  TrendingUp,
  TrendingDown,
  Clock,
  Calendar,
  Bot,
  Sparkles,
  AlertTriangle,
  DollarSign,
  Target,
  Users,
  Trophy,
  ChevronDown,
  Search,
  Database,
  Lightbulb,
  Rocket,
  User,
  Eye,
  ArrowRight,
  Cpu,
  RotateCcw,
  Play,
  Loader2,
  Pause,
  Ban,
  Copy,
  PanelRightOpen,
  PanelRightClose,
  Pencil,
} from "lucide-react";
import { SARAH_CHEN_AVATAR } from "./avatars";

type LifecycleStatus = "Running" | "Completed" | "Aborted" | "Pending Review" | "Scheduled";
type ExperimentType = "Data Retraining" | "Feature Engineering" | "Model Architecture Change" | "Hyperparameter Tuning";
type Outcome = "success" | "partial" | "failed" | "pending";
type TabKey = "all" | "suggested" | "running";

interface Experiment {
  id: string;
  title: string;
  model: string;
  type: ExperimentType;
  dataset: string;
  owner: string;
  date: string;
  duration: string;
  computeCost: string;
  lifecycleStatus: LifecycleStatus;
  outcome: Outcome;
  suggestedByAI: boolean;
  confidenceScore: number;
  accuracyBefore: string;
  accuracyAfter: string;
  accuracyDelta: string;
  businessImpact: { churnReduction: string; revenueRecovery: string };
  hypothesis: string;
  features: string[];
  optimizationMetric: string;
  threshold: number;
  aiReason?: string;
}

const allExperiments: Experiment[] = [
  {
    id: "EXP-1051",
    title: "Retrain with Q4 production data",
    model: "Churn Prevention Model",
    type: "Data Retraining",
    dataset: "Q4 2025 Production Logs",
    owner: "Sarah Chen",
    date: "Mar 2, 2026",
    duration: "Running (2h 15m)",
    computeCost: "$280",
    lifecycleStatus: "Running",
    outcome: "pending",
    suggestedByAI: true,
    confidenceScore: 88,
    accuracyBefore: "87%",
    accuracyAfter: "—",
    accuracyDelta: "—",
    businessImpact: { churnReduction: "~1.5%", revenueRecovery: "~$2.2M" },
    hypothesis: "Incorporating Q4 production data will capture seasonal churn patterns missed by the Q3-trained model.",
    features: ["customer_activity_score", "payment_delay_history", "seasonal_engagement_index"],
    optimizationMetric: "F1 Score",
    threshold: 0.70,
    aiReason: "Detected 12% feature drift in customer_activity_score over the past 30 days.",
  },
  {
    id: "EXP-1049",
    title: "Add feature: support_sentiment_score",
    model: "Churn Prevention Model",
    type: "Feature Engineering",
    dataset: "Support Tickets + NLP Embeddings",
    owner: "James Park",
    date: "Feb 28, 2026",
    duration: "Scheduled",
    computeCost: "$150 (est.)",
    lifecycleStatus: "Scheduled",
    outcome: "pending",
    suggestedByAI: true,
    confidenceScore: 74,
    accuracyBefore: "87%",
    accuracyAfter: "—",
    accuracyDelta: "—",
    businessImpact: { churnReduction: "~1.0%", revenueRecovery: "~$1.5M" },
    hypothesis: "Customer sentiment from support interactions is a strong leading indicator of churn not currently captured.",
    features: ["support_sentiment_score", "ticket_frequency", "resolution_time"],
    optimizationMetric: "Recall",
    threshold: 0.65,
    aiReason: "Correlation analysis found 0.72 Pearson coefficient between negative support sentiment and 90-day churn.",
  },
  {
    id: "EXP-1047",
    title: "Ensemble: XGBoost + Neural Net hybrid",
    model: "Fraud Detection Model",
    type: "Model Architecture Change",
    dataset: "Fraud Detection Training v4.1",
    owner: "Maria Lopez",
    date: "Feb 25, 2026",
    duration: "Pending (awaiting approval)",
    computeCost: "$920 (est.)",
    lifecycleStatus: "Pending Review",
    outcome: "pending",
    suggestedByAI: true,
    confidenceScore: 69,
    accuracyBefore: "92%",
    accuracyAfter: "—",
    accuracyDelta: "—",
    businessImpact: { churnReduction: "N/A", revenueRecovery: "~$4.1M (fraud savings)" },
    hypothesis: "An ensemble approach combining XGBoost's feature importance with neural network pattern detection may catch sophisticated fraud patterns.",
    features: ["transaction_velocity", "geo_anomaly_score", "device_fingerprint", "merchant_risk_category"],
    optimizationMetric: "Precision",
    threshold: 0.95,
    aiReason: "Identified 3 new fraud patterns in Q4 that current single-model architecture misses.",
  },
  {
    id: "PE-1042",
    title: "Retrain with Q3 customer activity data",
    model: "Churn Prevention Model",
    type: "Data Retraining",
    dataset: "Q3 Customer Activity",
    owner: "Sarah Chen",
    date: "Jan 15, 2026",
    duration: "3h 42m",
    computeCost: "$310",
    lifecycleStatus: "Completed",
    outcome: "success",
    suggestedByAI: true,
    confidenceScore: 94,
    accuracyBefore: "82%",
    accuracyAfter: "87%",
    accuracyDelta: "+5%",
    businessImpact: { churnReduction: "1.5%", revenueRecovery: "$2.4M" },
    hypothesis: "Retraining the model with updated customer behavior data will improve churn prediction accuracy.",
    features: ["customer_activity_score", "payment_delay_history", "customer_tenure"],
    optimizationMetric: "F1 Score",
    threshold: 0.68,
  },
  {
    id: "PE-1038",
    title: "Add feature: avg_session_duration",
    model: "Churn Prevention Model",
    type: "Feature Engineering",
    dataset: "Session Analytics v2",
    owner: "James Park",
    date: "Dec 28, 2025",
    duration: "1h 55m",
    computeCost: "$95",
    lifecycleStatus: "Completed",
    outcome: "partial",
    suggestedByAI: false,
    confidenceScore: 61,
    accuracyBefore: "80%",
    accuracyAfter: "82%",
    accuracyDelta: "+2%",
    businessImpact: { churnReduction: "0.4%", revenueRecovery: "$0.6M" },
    hypothesis: "Session duration correlates with engagement; adding it should help predict disengagement-driven churn.",
    features: ["customer_activity_score", "avg_session_duration", "customer_tenure", "support_ticket_frequency"],
    optimizationMetric: "Recall",
    threshold: 0.60,
  },
  {
    id: "PE-1035",
    title: "Tune learning rate & regularization",
    model: "Fraud Detection Model",
    type: "Hyperparameter Tuning",
    dataset: "Fraud Detection Training v3.8",
    owner: "Maria Lopez",
    date: "Dec 18, 2025",
    duration: "4h 50m",
    computeCost: "$410",
    lifecycleStatus: "Completed",
    outcome: "success",
    suggestedByAI: false,
    confidenceScore: 86,
    accuracyBefore: "90%",
    accuracyAfter: "92%",
    accuracyDelta: "+2%",
    businessImpact: { churnReduction: "N/A", revenueRecovery: "$1.8M (fraud savings)" },
    hypothesis: "Adjusting learning rate decay and L2 regularization will reduce overfitting on high-frequency transaction patterns.",
    features: ["transaction_velocity", "amount_deviation", "merchant_risk_category", "time_since_last_txn"],
    optimizationMetric: "Precision",
    threshold: 0.93,
  },
  {
    id: "PE-1031",
    title: "Switch to LightGBM architecture",
    model: "Churn Prevention Model",
    type: "Model Architecture Change",
    dataset: "Full Training Corpus v3.1",
    owner: "Sarah Chen",
    date: "Dec 10, 2025",
    duration: "6h 10m",
    computeCost: "$620",
    lifecycleStatus: "Aborted",
    outcome: "failed",
    suggestedByAI: true,
    confidenceScore: 42,
    accuracyBefore: "80%",
    accuracyAfter: "76%",
    accuracyDelta: "-4%",
    businessImpact: { churnReduction: "-0.3%", revenueRecovery: "-$0.4M" },
    hypothesis: "LightGBM's gradient-based approach may capture non-linear patterns better than the current XGBoost model.",
    features: ["customer_activity_score", "payment_delay_history", "customer_tenure", "recent_purchase_activity"],
    optimizationMetric: "Accuracy",
    threshold: 0.72,
  },
  {
    id: "PE-1024",
    title: "Hyperparameter tuning (learning rate, depth)",
    model: "Churn Prevention Model",
    type: "Hyperparameter Tuning",
    dataset: "Q2-Q3 Combined Dataset",
    owner: "Maria Lopez",
    date: "Nov 22, 2025",
    duration: "5h 15m",
    computeCost: "$450",
    lifecycleStatus: "Completed",
    outcome: "success",
    suggestedByAI: false,
    confidenceScore: 83,
    accuracyBefore: "78%",
    accuracyAfter: "80%",
    accuracyDelta: "+2%",
    businessImpact: { churnReduction: "0.6%", revenueRecovery: "$0.9M" },
    hypothesis: "Optimizing learning rate and tree depth will improve convergence and generalization on unseen data.",
    features: ["customer_activity_score", "customer_tenure", "support_ticket_frequency"],
    optimizationMetric: "F1 Score",
    threshold: 0.65,
  },
  {
    id: "PE-1019",
    title: "Retrain with updated churn labels",
    model: "Churn Prevention Model",
    type: "Data Retraining",
    dataset: "Corrected Churn Labels v2",
    owner: "James Park",
    date: "Nov 5, 2025",
    duration: "4h 30m",
    computeCost: "$380",
    lifecycleStatus: "Completed",
    outcome: "success",
    suggestedByAI: true,
    confidenceScore: 88,
    accuracyBefore: "75%",
    accuracyAfter: "78%",
    accuracyDelta: "+3%",
    businessImpact: { churnReduction: "0.8%", revenueRecovery: "$1.2M" },
    hypothesis: "Correcting mislabeled churn instances will reduce noise in training and improve classification boundaries.",
    features: ["customer_activity_score", "payment_delay_history", "customer_tenure"],
    optimizationMetric: "Precision",
    threshold: 0.70,
  },
  {
    id: "PE-1015",
    title: "Feature selection via SHAP analysis",
    model: "Demand Planning Model",
    type: "Feature Engineering",
    dataset: "Demand Signals Q3 2025",
    owner: "Sarah Chen",
    date: "Oct 20, 2025",
    duration: "2h 30m",
    computeCost: "$180",
    lifecycleStatus: "Completed",
    outcome: "success",
    suggestedByAI: true,
    confidenceScore: 91,
    accuracyBefore: "83%",
    accuracyAfter: "85%",
    accuracyDelta: "+2%",
    businessImpact: { churnReduction: "N/A", revenueRecovery: "$1.1M (inventory savings)" },
    hypothesis: "SHAP-based feature selection will remove noisy features and improve demand forecast accuracy.",
    features: ["weekly_sales_velocity", "promotional_calendar", "weather_index", "competitor_pricing"],
    optimizationMetric: "MAE",
    threshold: 0.85,
  },
];

const lifecycleStatusConfig: Record<LifecycleStatus, { bg: string; text: string; border: string; icon: typeof CheckCircle2 }> = {
  Running: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", icon: Loader2 },
  Completed: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200", icon: CheckCircle2 },
  Aborted: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", icon: Ban },
  "Pending Review": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", icon: Pause },
  Scheduled: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", icon: Clock },
};

const outcomeConfig: Record<Outcome, { bg: string; text: string; border: string; label: string }> = {
  success: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200", label: "Successful" },
  partial: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", label: "Partial Success" },
  failed: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", label: "Failed" },
  pending: { bg: "bg-muted", text: "text-muted-foreground", border: "border-border", label: "Pending" },
};

const typeColors: Record<ExperimentType, string> = {
  "Data Retraining": "bg-sky-50 text-sky-700 border-sky-200",
  "Feature Engineering": "bg-violet-50 text-violet-700 border-violet-200",
  "Model Architecture Change": "bg-rose-50 text-rose-700 border-rose-200",
  "Hyperparameter Tuning": "bg-teal-50 text-teal-700 border-teal-200",
};

export default function ExperimentsDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [detailDrawer, setDetailDrawer] = useState<string | null>(null);
  const [showRightPanel, setShowRightPanel] = useState(true);

  const [filters, setFilters] = useState({
    search: "",
    type: "All",
    status: "All",
    outcome: "All",
    owner: "All",
  });

  // Tab filtering
  const tabFiltered = allExperiments.filter(exp => {
    if (activeTab === "suggested") return exp.suggestedByAI;
    if (activeTab === "running") return exp.lifecycleStatus === "Running" || exp.lifecycleStatus === "Scheduled" || exp.lifecycleStatus === "Pending Review";
    return true;
  });

  // Filter logic
  const filtered = tabFiltered.filter(exp => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!exp.title.toLowerCase().includes(q) && !exp.id.toLowerCase().includes(q) && !exp.model.toLowerCase().includes(q)) return false;
    }
    if (filters.type !== "All" && exp.type !== filters.type) return false;
    if (filters.status !== "All" && exp.lifecycleStatus !== filters.status) return false;
    if (filters.outcome !== "All" && exp.outcome !== filters.outcome) return false;
    if (filters.owner !== "All" && exp.owner !== filters.owner) return false;
    return true;
  });

  const drawerExp = detailDrawer ? allExperiments.find(e => e.id === detailDrawer) : null;

  // Summary stats
  const total = allExperiments.length;
  const successful = allExperiments.filter(e => e.outcome === "success").length;
  const running = allExperiments.filter(e => e.lifecycleStatus === "Running").length;
  const avgConf = Math.round(allExperiments.filter(e => e.outcome !== "pending").reduce((a, e) => a + e.confidenceScore, 0) / allExperiments.filter(e => e.outcome !== "pending").length);
  const totalRevenue = "$10.5M";

  const clearFilters = () => setFilters({ search: "", type: "All", status: "All", outcome: "All", owner: "All" });
  const hasFilters = filters.search || filters.type !== "All" || filters.status !== "All" || filters.outcome !== "All" || filters.owner !== "All";

  return (
    <div className="flex h-full relative">
      <div className={`flex-1 p-8 overflow-y-auto transition-all ${showRightPanel ? "" : ""}`}>
        <h1 className="text-foreground mb-1">Experiments</h1>
        <p className="text-[14px] text-muted-foreground mb-6">
          Track, manage, and analyze all model experiments across your ML pipeline
        </p>

        {/* Summary Metrics */}
        <div className="grid grid-cols-5 gap-3 mb-6">
          {[
            { label: "Total Experiments", value: total.toString(), icon: FlaskConical, color: "text-foreground", bg: "bg-muted/50" },
            { label: "Successful", value: successful.toString(), icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
            { label: "Currently Running", value: running.toString(), icon: Loader2, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Avg. Confidence", value: `${avgConf}%`, icon: Target, color: "text-indigo-600", bg: "bg-indigo-50" },
            { label: "Total Revenue Impact", value: totalRevenue, icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
          ].map(s => (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
                <div className={`w-7 h-7 rounded-lg ${s.bg} flex items-center justify-center`}>
                  <s.icon className={`w-3.5 h-3.5 ${s.color}`} />
                </div>
              </div>
              <p className={`text-[22px] ${s.color}`} style={{ fontWeight: 700 }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
            {([
              { key: "all" as TabKey, label: "All Experiments", count: allExperiments.length },
              { key: "suggested" as TabKey, label: "AI Suggested", count: allExperiments.filter(e => e.suggestedByAI).length },
              { key: "running" as TabKey, label: "In Progress", count: allExperiments.filter(e => ["Running", "Scheduled", "Pending Review"].includes(e.lifecycleStatus)).length },
            ]).map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-md text-[13px] transition-colors cursor-pointer flex items-center gap-2 ${
                  activeTab === tab.key
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontWeight: activeTab === tab.key ? 600 : 400 }}
              >
                {tab.key === "suggested" && <Bot className="w-3.5 h-3.5" />}
                {tab.key === "running" && <Play className="w-3.5 h-3.5" />}
                {tab.key === "all" && <FlaskConical className="w-3.5 h-3.5" />}
                {tab.label}
                <span className={`text-[11px] px-1.5 py-0.5 rounded-full ${activeTab === tab.key ? "bg-indigo-100 text-indigo-700" : "bg-muted text-muted-foreground"}`} style={{ fontWeight: 500 }}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-xl p-3 mb-5">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-1 min-w-[200px] bg-muted/40 rounded-lg px-3 py-2 border border-border/50">
              <Search className="w-3.5 h-3.5 text-muted-foreground" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                placeholder="Search by name, ID, or model..."
                className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground/60"
              />
              {filters.search && (
                <button onClick={() => setFilters({ ...filters, search: "" })} className="p-0.5 rounded hover:bg-muted transition-colors cursor-pointer">
                  <X className="w-3 h-3 text-muted-foreground" />
                </button>
              )}
            </div>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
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
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="text-[12px] px-3 py-2 bg-muted/40 border border-border/50 rounded-lg outline-none cursor-pointer"
              style={{ fontWeight: 500 }}
            >
              <option value="All">All Statuses</option>
              <option value="Running">Running</option>
              <option value="Completed">Completed</option>
              <option value="Aborted">Aborted</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Scheduled">Scheduled</option>
            </select>
            <select
              value={filters.outcome}
              onChange={(e) => setFilters({ ...filters, outcome: e.target.value })}
              className="text-[12px] px-3 py-2 bg-muted/40 border border-border/50 rounded-lg outline-none cursor-pointer"
              style={{ fontWeight: 500 }}
            >
              <option value="All">All Outcomes</option>
              <option value="success">Successful</option>
              <option value="partial">Partial</option>
              <option value="failed">Failed</option>
              <option value="pending">Pending</option>
            </select>
            <select
              value={filters.owner}
              onChange={(e) => setFilters({ ...filters, owner: e.target.value })}
              className="text-[12px] px-3 py-2 bg-muted/40 border border-border/50 rounded-lg outline-none cursor-pointer"
              style={{ fontWeight: 500 }}
            >
              <option value="All">All Owners</option>
              <option value="Sarah Chen">Sarah Chen</option>
              <option value="James Park">James Park</option>
              <option value="Maria Lopez">Maria Lopez</option>
            </select>
            {hasFilters && (
              <button onClick={clearFilters} className="text-[11px] text-indigo-600 hover:text-indigo-700 cursor-pointer flex items-center gap-1" style={{ fontWeight: 500 }}>
                <X className="w-3 h-3" />
                Clear
              </button>
            )}
            <span className="text-[11px] text-muted-foreground ml-auto">
              {filtered.length} of {tabFiltered.length}
            </span>
          </div>
        </div>

        {/* Experiment List */}
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="bg-card border border-border rounded-xl p-12 text-center">
              <FlaskConical className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-[14px] text-muted-foreground" style={{ fontWeight: 500 }}>No experiments match your filters</p>
              <button onClick={clearFilters} className="text-[13px] text-indigo-600 hover:underline cursor-pointer mt-1">Clear filters</button>
            </div>
          )}

          {filtered.map((exp) => {
            const isExpanded = expandedId === exp.id;
            const lsConfig = lifecycleStatusConfig[exp.lifecycleStatus];
            const outConfig = outcomeConfig[exp.outcome];
            const LsIcon = lsConfig.icon;

            return (
              <div
                key={exp.id}
                className={`bg-card border rounded-xl overflow-hidden transition-all ${
                  exp.lifecycleStatus === "Running" ? "border-blue-200 bg-blue-50/10" :
                  exp.outcome === "success" ? "border-border hover:border-green-200" :
                  exp.outcome === "failed" ? "border-border hover:border-red-200" :
                  "border-border hover:border-indigo-200"
                }`}
              >
                {/* Main row */}
                <div className="px-5 py-4 cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : exp.id)}>
                  <div className="flex items-center justify-between gap-4">
                    {/* Left: core info */}
                    <div className="flex-1 min-w-0">
                      {/* Row 1: ID + Title + AI badge */}
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[11px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded shrink-0" style={{ fontWeight: 500 }}>{exp.id}</span>
                        <h3 className="text-[14px] text-foreground truncate" style={{ fontWeight: 500 }}>{exp.title}</h3>
                        {exp.suggestedByAI && (
                          <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0" style={{ fontWeight: 600 }}>
                            <Bot className="w-2.5 h-2.5" />
                            AI
                          </span>
                        )}
                      </div>
                      {/* Row 2: clean dot-separated metadata */}
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <span className={`px-1.5 py-0.5 rounded-full border text-[10px] ${typeColors[exp.type]}`} style={{ fontWeight: 500 }}>{exp.type}</span>
                        <span className="opacity-30">·</span>
                        <span>{exp.model}</span>
                        <span className="opacity-30">·</span>
                        <span>{exp.owner}</span>
                        <span className="opacity-30">·</span>
                        <span>{exp.date}</span>
                      </div>
                    </div>

                    {/* Right: status + metric + chevron */}
                    <div className="flex items-center gap-3 shrink-0">
                      {/* Lifecycle status */}
                      <span className={`text-[10px] px-2 py-1 rounded-full border inline-flex items-center gap-1 ${lsConfig.bg} ${lsConfig.text} ${lsConfig.border}`} style={{ fontWeight: 500 }}>
                        <LsIcon className={`w-2.5 h-2.5 ${exp.lifecycleStatus === "Running" ? "animate-spin" : ""}`} />
                        {exp.lifecycleStatus}
                      </span>

                      {/* Outcome (completed only) */}
                      {exp.outcome !== "pending" && (
                        <span className={`text-[10px] px-2 py-1 rounded-full border ${outConfig.bg} ${outConfig.text} ${outConfig.border}`} style={{ fontWeight: 500 }}>
                          {outConfig.label}
                        </span>
                      )}

                      {/* Key metric */}
                      <div className="w-[88px] text-right">
                        {exp.outcome !== "pending" ? (
                          <>
                            <div className="flex items-center justify-end gap-1">
                              <span className="text-[12px] text-muted-foreground">{exp.accuracyBefore}</span>
                              <ArrowRight className="w-2.5 h-2.5 text-muted-foreground/50" />
                              <span className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>{exp.accuracyAfter}</span>
                            </div>
                            <span className={`text-[11px] ${
                              exp.accuracyDelta.startsWith("+") ? "text-green-600" : "text-red-600"
                            }`} style={{ fontWeight: 600 }}>
                              {exp.accuracyDelta}
                            </span>
                          </>
                        ) : (
                          <span className="text-[11px] text-indigo-600" style={{ fontWeight: 500 }}>
                            {exp.businessImpact.revenueRecovery}
                          </span>
                        )}
                      </div>

                      <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                    </div>
                  </div>
                </div>

                {/* Expanded content */}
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

                    {/* Config & Run Details */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-muted/30 rounded-lg p-4">
                        <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>Configuration</p>
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[12px] text-muted-foreground">Optimization Metric</span>
                            <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{exp.optimizationMetric}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[12px] text-muted-foreground">Threshold</span>
                            <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{exp.threshold}</span>
                          </div>
                          <div>
                            <span className="text-[12px] text-muted-foreground">Features</span>
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
                              {exp.features.map(f => (
                                <code key={f} className="text-[11px] bg-muted px-2 py-0.5 rounded">{f}</code>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-muted/30 rounded-lg p-4">
                        <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>Run Details</p>
                        <div className="space-y-2.5">
                          {[
                            { label: "Dataset", value: exp.dataset },
                            { label: "Duration", value: exp.duration },
                            { label: "Compute Cost", value: exp.computeCost },
                            { label: "Model", value: exp.model },
                            { label: "Owner", value: exp.owner },
                          ].map(item => (
                            <div key={item.label} className="flex items-center justify-between">
                              <span className="text-[12px] text-muted-foreground">{item.label}</span>
                              <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{item.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      {exp.outcome === "success" && (
                        <button
                          onClick={(e) => { e.stopPropagation(); navigate("/deployment-recommendation"); }}
                          className="px-4 py-2 text-white rounded-lg text-[13px] hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                          style={{ fontWeight: 500, background: "linear-gradient(135deg, #22c55e, #16a34a)" }}
                        >
                          <Rocket className="w-3.5 h-3.5" />
                          Promote to Deployment
                        </button>
                      )}
                      <button
                        onClick={(e) => { e.stopPropagation(); setDetailDrawer(exp.id); }}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-[13px] hover:bg-indigo-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                        style={{ fontWeight: 500 }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Details
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); navigate("/model-configuration"); }}
                        className="px-4 py-2 bg-muted text-foreground rounded-lg text-[13px] hover:bg-accent transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Run Again
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); navigate("/model-configuration"); }}
                        className="px-4 py-2 bg-muted text-muted-foreground rounded-lg text-[13px] hover:bg-accent transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Clone & Modify
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Panel Toggle */}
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

      {/* Right Panel - AI Insights */}
      {showRightPanel && (
        <div className="w-80 shrink-0 border-l border-border bg-card p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-indigo-600" />
              </div>
              <h3 className="text-[15px]" style={{ fontWeight: 600 }}>AI Insights</h3>
            </div>
            <button
              onClick={() => setShowRightPanel(false)}
              className="p-1.5 rounded-md hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
            >
              <PanelRightClose className="w-4 h-4" />
            </button>
          </div>

          {/* Key Insights */}
          <div className="space-y-3 mb-5">
            {[
              { icon: <TrendingUp className="w-3.5 h-3.5 text-green-600" />, title: "Quarterly Improvement", text: "3 experiments improved accuracy this quarter with an average gain of +3.3%", color: "border-green-100 bg-green-50/30" },
              { icon: <Trophy className="w-3.5 h-3.5 text-amber-500" />, title: "Best Performer", text: "Feature engineering (avg_session_duration) showed strongest ROI at $2.4M revenue impact", color: "border-amber-100 bg-amber-50/30" },
              { icon: <Rocket className="w-3.5 h-3.5 text-indigo-600" />, title: "Deployment Ready", text: "PE-1042 meets all deployment criteria. Recommend promoting to canary deployment.", color: "border-indigo-100 bg-indigo-50/30" },
              { icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />, title: "Drift Detected", text: "Feature drift in customer_activity_score increased 12% — new retraining experiment suggested", color: "border-amber-100 bg-amber-50/30" },
            ].map((insight, i) => (
              <div key={i} className={`border ${insight.color} rounded-lg p-3`}>
                <div className="flex items-start gap-2">
                  <div className="mt-0.5 shrink-0">{insight.icon}</div>
                  <div>
                    <p className="text-[11px] text-foreground mb-0.5" style={{ fontWeight: 600 }}>{insight.title}</p>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">{insight.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Experiment Breakdown by Type */}
          <div className="mb-5">
            <p className="text-[11px] text-muted-foreground mb-3" style={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>By Type</p>
            <div className="space-y-2">
              {(["Data Retraining", "Feature Engineering", "Model Architecture Change", "Hyperparameter Tuning"] as ExperimentType[]).map(type => {
                const count = allExperiments.filter(e => e.type === type).length;
                const successCount = allExperiments.filter(e => e.type === type && e.outcome === "success").length;
                return (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${typeColors[type]}`} style={{ fontWeight: 500 }}>{type}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-foreground" style={{ fontWeight: 500 }}>{count}</span>
                      <span className="text-[10px] text-green-600">({successCount} ok)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Experiment Breakdown by Model */}
          <div className="mb-5">
            <p className="text-[11px] text-muted-foreground mb-3" style={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>By Model</p>
            <div className="space-y-2">
              {["Churn Prevention Model", "Fraud Detection Model", "Demand Planning Model"].map(model => {
                const count = allExperiments.filter(e => e.model === model).length;
                return (
                  <div key={model} className="flex items-center justify-between">
                    <span className="text-[11px] text-foreground" style={{ fontWeight: 500 }}>{model.replace(" Model", "")}</span>
                    <span className="text-[11px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded" style={{ fontWeight: 500 }}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="pt-4 border-t border-border space-y-2">
            <button
              onClick={() => navigate("/experiment-suggestions")}
              className="w-full px-3 py-2 text-[12px] bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-2 cursor-pointer border border-indigo-200"
              style={{ fontWeight: 500 }}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              View Suggested Experiments
            </button>
            <button
              onClick={() => navigate("/model-configuration")}
              className="w-full px-3 py-2 text-[12px] bg-muted text-foreground rounded-lg hover:bg-accent transition-colors flex items-center gap-2 cursor-pointer"
              style={{ fontWeight: 500 }}
            >
              <Pencil className="w-3.5 h-3.5" />
              New Experiment
            </button>
          </div>
        </div>
      )}

      {/* Experiment Details Drawer */}
      {detailDrawer && drawerExp && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setDetailDrawer(null)} />
          <div className="fixed right-0 top-0 h-full w-[500px] bg-card border-l border-border shadow-2xl z-50 overflow-y-auto">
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

              {/* Header */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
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
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${typeColors[drawerExp.type]}`} style={{ fontWeight: 500 }}>{drawerExp.type}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${lifecycleStatusConfig[drawerExp.lifecycleStatus].bg} ${lifecycleStatusConfig[drawerExp.lifecycleStatus].text} ${lifecycleStatusConfig[drawerExp.lifecycleStatus].border}`} style={{ fontWeight: 500 }}>
                    {drawerExp.lifecycleStatus}
                  </span>
                  {drawerExp.outcome !== "pending" && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${outcomeConfig[drawerExp.outcome].bg} ${outcomeConfig[drawerExp.outcome].text} ${outcomeConfig[drawerExp.outcome].border}`} style={{ fontWeight: 500 }}>
                      {outcomeConfig[drawerExp.outcome].label}
                    </span>
                  )}
                  <span className="text-[10px] text-muted-foreground">on {drawerExp.model}</span>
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

              {/* Evaluation Metrics */}
              <div className="mb-5">
                <p className="text-[12px] text-muted-foreground mb-3" style={{ fontWeight: 600 }}>Evaluation Metrics</p>
                <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground">Accuracy Change</span>
                    {drawerExp.outcome !== "pending" ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12px] text-muted-foreground">{drawerExp.accuracyBefore}</span>
                        <ArrowRight className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>{drawerExp.accuracyAfter}</span>
                        <span className={`text-[12px] ${drawerExp.accuracyDelta.startsWith("+") ? "text-green-600" : "text-red-600"}`} style={{ fontWeight: 600 }}>{drawerExp.accuracyDelta}</span>
                      </div>
                    ) : (
                      <span className="text-[12px] text-muted-foreground">Pending</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground">Optimization Metric</span>
                    <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{drawerExp.optimizationMetric}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground">Threshold</span>
                    <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{drawerExp.threshold}</span>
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
                    { label: "Date", value: drawerExp.date, icon: <Calendar className="w-3 h-3 text-muted-foreground" /> },
                    { label: "Owner", value: drawerExp.owner, icon: <User className="w-3 h-3 text-muted-foreground" /> },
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
                  {drawerExp.features.map(f => (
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
                  Run Again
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