import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Bot,
  CheckCircle2,
  Clock,
  Shield,
  AlertTriangle,
  FlaskConical,
  Rocket,
  Search as SearchIcon,
  Download,
  Eye,
  PanelRightOpen,
  PanelRightClose,
  Settings,
  ChevronDown,
  X,
  List,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { BackendReasoning, auditBlocks } from "./BackendReasoning";
import { SARAH_CHEN_AVATAR } from "./avatars";

type ActivityEntry = {
  time: string;
  date: string;
  action: string;
  activityType: string;
  model: string;
  environment: string;
  performedBy: string;
  performedByRole: string;
  description: string;
  category: string;
  status: string;
  details: string;
  icon: typeof AlertTriangle;
  iconBg: string;
  iconColor: string;
  impactMetrics?: { label: string; value: string; positive: boolean }[];
  agentNotes?: string;
  tags?: string[];
};

const auditEntries: ActivityEntry[] = [
  {
    time: "10:02 AM",
    date: "Mar 4, 2026",
    action: "Model v3.4 deployed using canary rollout",
    activityType: "Deployment",
    model: "Churn Predictor",
    environment: "Production",
    performedBy: "ML Engineer",
    performedByRole: "ML Engineer",
    description: "Model v3.4 deployed to production using canary rollout strategy with 10% initial traffic split",
    category: "Deployment",
    status: "Completed",
    details: "Canary deployment initiated with automatic rollback threshold at 80% accuracy",
    icon: Rocket,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    impactMetrics: [
      { label: "Accuracy change", value: "+8%", positive: true },
      { label: "Recall improvement", value: "+12%", positive: true },
    ],
    agentNotes: "Deployment approved after successful A/B test with 95% confidence interval.",
    tags: ["Verified", "User-approved"],
  },
  {
    time: "09:45 AM",
    date: "Mar 4, 2026",
    action: "Tested new feature 'transaction velocity'",
    activityType: "Experiment Run",
    model: "Fraud Detector",
    environment: "Development",
    performedBy: "Dr. Sarah Chen",
    performedByRole: "Data Scientist",
    description: "Experiment run testing new 'transaction velocity' feature for fraud detection accuracy improvement",
    category: "Experiments",
    status: "Completed",
    details: "Feature engineering experiment with 5-fold cross validation on development dataset",
    icon: FlaskConical,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    impactMetrics: [
      { label: "AUC improvement", value: "+3.2%", positive: true },
      { label: "False positive rate", value: "-1.8%", positive: true },
    ],
    agentNotes: "Transaction velocity feature shows strong signal in fraud pattern detection.",
    tags: ["Verified", "User-approved"],
  },
  {
    time: "09:12 AM",
    date: "Mar 4, 2026",
    action: "Suggested threshold adjustment from 0.70 to 0.62",
    activityType: "Configuration Change",
    model: "Churn Predictor",
    environment: "Production",
    performedBy: "AI Agent",
    performedByRole: "AI Agent",
    description: "AI Agent suggested lowering the prediction threshold from 0.70 to 0.62 based on drift analysis",
    category: "AI Agent Action",
    status: "Pending Approval",
    details: "Threshold optimization based on recent customer activity pattern changes",
    icon: Bot,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    impactMetrics: [
      { label: "Expected recall", value: "+15%", positive: true },
      { label: "Precision trade-off", value: "-3%", positive: false },
    ],
    agentNotes: "Model drift detected due to changes in customer activity patterns. Lowering threshold improves recall for at-risk customers.",
    tags: ["AI-generated", "Pending"],
  },
  {
    time: "08:30 AM",
    date: "Mar 4, 2026",
    action: "Retrained model using updated dataset",
    activityType: "Model Update",
    model: "Credit Risk Model",
    environment: "Staging",
    performedBy: "Dr. Sarah Chen",
    performedByRole: "Data Scientist",
    description: "Model retrained with updated Q1 2026 financial dataset including new regulatory features",
    category: "Model Update",
    status: "Completed",
    details: "Retraining completed with 2.3M records, 45 features, using XGBoost v2.1",
    icon: BarChart3,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    impactMetrics: [
      { label: "Accuracy change", value: "+2.1%", positive: true },
      { label: "Gini coefficient", value: "+0.04", positive: true },
    ],
    tags: ["Verified", "User-approved"],
  },
  {
    time: "07:55 AM",
    date: "Mar 4, 2026",
    action: "Drift score exceeded threshold",
    activityType: "Alert Triggered",
    model: "Demand Forecast",
    environment: "Production",
    performedBy: "System",
    performedByRole: "System Automation",
    description: "PSI drift score of 0.31 exceeded warning threshold of 0.25 for demand forecasting model",
    category: "Monitoring",
    status: "Investigated",
    details: "Seasonal pattern shift detected in retail demand data",
    icon: AlertTriangle,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    impactMetrics: [
      { label: "Drift score (PSI)", value: "0.31", positive: false },
      { label: "Forecast error", value: "+4.2%", positive: false },
    ],
    agentNotes: "Seasonal demand patterns shifted earlier than historical trends suggest. Recommend retraining with latest 60-day window.",
    tags: ["Automated", "Investigated"],
  },
  {
    time: "07:30 AM",
    date: "Mar 4, 2026",
    action: "AI Agent suggested experiment based on drift detection",
    activityType: "AI Agent Action",
    model: "Churn Predictor",
    environment: "Development",
    performedBy: "AI Agent",
    performedByRole: "AI Agent",
    description: "AI Agent suggested experiment: retrain with latest 90-day data window after detecting feature drift",
    category: "AI Agent Action",
    status: "Pending Approval",
    details: "Automated experiment recommendation triggered by drift exceeding 0.2 PSI threshold",
    icon: Bot,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    agentNotes: "AI Agent suggested experiment based on drift detection. Customer activity score feature showed 35% distribution shift.",
    tags: ["AI-generated", "Pending"],
  },
  {
    time: "06:45 AM",
    date: "Mar 4, 2026",
    action: "Recommendation Engine v2.8 promoted to staging",
    activityType: "Deployment",
    model: "Recommendation Engine",
    environment: "Staging",
    performedBy: "ML Engineer",
    performedByRole: "ML Engineer",
    description: "Recommendation Engine model v2.8 promoted from development to staging for integration testing",
    category: "Deployment",
    status: "Completed",
    details: "Staging deployment with shadow mode enabled for production traffic comparison",
    icon: Rocket,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    impactMetrics: [
      { label: "CTR improvement", value: "+5.6%", positive: true },
      { label: "Latency impact", value: "+2ms", positive: false },
    ],
    tags: ["Verified", "Automated"],
  },
  {
    time: "06:00 AM",
    date: "Mar 4, 2026",
    action: "Scheduled model health check completed",
    activityType: "Configuration Change",
    model: "Fraud Detector",
    environment: "Production",
    performedBy: "System",
    performedByRole: "System Automation",
    description: "Daily scheduled health check completed for all production models — no anomalies detected",
    category: "Monitoring",
    status: "Completed",
    details: "Health check validated model accuracy, latency, throughput, and data schema consistency",
    icon: CheckCircle2,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    tags: ["Automated", "Verified"],
  },
];

const timeRangeOptions = ["Last 24 hours", "Last 7 days", "Last 30 days", "Custom range"];
const environmentOptions = ["All environments", "Development", "Staging", "Production"];
const activityTypeOptions = ["All types", "Deployment", "Model Update", "Experiment Run", "Configuration Change", "Alert Triggered", "AI Agent Action"];
const modelOptions = ["All models", "Churn Predictor", "Fraud Detector", "Demand Forecast", "Credit Risk Model", "Recommendation Engine"];
const userOptions = ["All users", "Data Scientist", "ML Engineer", "AI Agent", "System Automation"];

const userProfiles: Record<string, { name: string; avatar: string }> = {
  "Data Scientist": {
    name: "Dr. Sarah Chen",
    avatar: SARAH_CHEN_AVATAR,
  },
  "ML Engineer": {
    name: "James Park",
    avatar: "https://images.unsplash.com/photo-1660074127797-1c429fbb8cd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWxlJTIwZW5naW5lZXIlMjBoZWFkc2hvdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjYyODQwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  "AI Agent": {
    name: "ModelOps Agent",
    avatar: "",
  },
  "System Automation": {
    name: "System Process",
    avatar: "",
  },
};

export default function AuditTrail() {
  const navigate = useNavigate();

  const [showRightPanel, setShowRightPanel] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [timeRange, setTimeRange] = useState("Last 24 hours");
  const [environment, setEnvironment] = useState("All environments");
  const [activityType, setActivityType] = useState("All types");
  const [modelFilter, setModelFilter] = useState("All models");
  const [userFilter, setUserFilter] = useState("All users");
  const [selectedEntry, setSelectedEntry] = useState<ActivityEntry | null>(null);
  const [viewMode, setViewMode] = useState<"table" | "timeline">("table");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const filteredEntries = auditEntries.filter((entry) => {
    if (environment !== "All environments" && entry.environment !== environment) return false;
    if (activityType !== "All types" && entry.activityType !== activityType) return false;
    if (modelFilter !== "All models" && entry.model !== modelFilter) return false;
    if (userFilter !== "All users" && entry.performedByRole !== userFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        entry.action.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.model.toLowerCase().includes(q) ||
        entry.performedBy.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const envColor = (env: string) => {
    switch (env) {
      case "Production": return "bg-red-50 text-red-700 border-red-200";
      case "Staging": return "bg-amber-50 text-amber-700 border-amber-200";
      case "Development": return "bg-blue-50 text-blue-700 border-blue-200";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const statusStyle = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-50 text-green-700";
      case "In Progress": return "bg-blue-50 text-blue-700";
      case "Pending Approval": return "bg-amber-50 text-amber-700";
      case "Investigated": return "bg-indigo-50 text-indigo-700";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const tagStyle = (tag: string) => {
    switch (tag) {
      case "Verified": return "bg-green-50 text-green-700 border-green-200";
      case "User-approved": return "bg-blue-50 text-blue-700 border-blue-200";
      case "AI-generated": return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "Automated": return "bg-purple-50 text-purple-700 border-purple-200";
      case "Pending": return "bg-amber-50 text-amber-700 border-amber-200";
      case "Investigated": return "bg-orange-50 text-orange-700 border-orange-200";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const FilterDropdown = ({ label, value, options, onChange, id }: { label: string; value: string; options: string[]; onChange: (v: string) => void; id: string }) => (
    <div className="relative">
      <button
        onClick={() => setOpenDropdown(openDropdown === id ? null : id)}
        className="flex items-center gap-1.5 px-3 py-2 bg-card border border-border rounded-lg text-[12px] text-foreground hover:bg-muted transition-colors cursor-pointer min-w-[130px] justify-between"
      >
        <span className="truncate" style={{ fontWeight: 500 }}>{value === options[0] ? label : value}</span>
        <ChevronDown className="w-3 h-3 text-muted-foreground shrink-0" />
      </button>
      {openDropdown === id && (
        <div className="absolute top-full mt-1 left-0 w-48 bg-card border border-border rounded-lg shadow-lg z-30 py-1 max-h-48 overflow-y-auto">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => { onChange(opt); setOpenDropdown(null); }}
              className={`w-full text-left px-3 py-2 text-[12px] hover:bg-muted transition-colors cursor-pointer flex items-center gap-2.5 ${value === opt ? "text-indigo-600 bg-indigo-50/50" : "text-foreground"}`}
              style={value === opt ? { fontWeight: 600 } : { fontWeight: 400 }}
            >
              {id === "user" && opt !== "All users" && userProfiles[opt] ? (
                <>
                  {userProfiles[opt].avatar ? (
                    <img src={userProfiles[opt].avatar} alt={userProfiles[opt].name} className="w-5 h-5 rounded-full object-cover shrink-0" />
                  ) : opt === "AI Agent" ? (
                    <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                      <Bot className="w-3 h-3 text-indigo-600" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center shrink-0">
                      <Settings className="w-3 h-3 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-[12px] leading-tight">{userProfiles[opt].name}</span>
                    <span className="text-[10px] text-muted-foreground leading-tight">{opt}</span>
                  </div>
                </>
              ) : (
                opt
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-full relative">
      <div className="flex-1 p-8 overflow-y-auto">
        <button
          onClick={() => navigate("/")}
          className="text-[13px] text-muted-foreground hover:text-foreground transition-colors mb-4 flex items-center gap-1 cursor-pointer"
        >
          ← Back to Dashboard
        </button>

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-foreground">Activity Log</h1>
            <p className="text-[14px] text-muted-foreground mt-1">
              Track deployments, experiments, model updates, and system changes across environments.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 bg-muted rounded-lg text-[13px] text-foreground hover:bg-accent transition-colors flex items-center gap-2 cursor-pointer">
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-card border border-border rounded-xl p-4 mb-6">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <SearchIcon className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search activity logs..."
                className="w-full pl-9 pr-8 py-2 bg-muted/40 border border-border rounded-lg text-[12px] outline-none focus:ring-1 focus:ring-indigo-300 focus:border-indigo-300 placeholder:text-muted-foreground"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer">
                  <X className="w-3 h-3 text-muted-foreground" />
                </button>
              )}
            </div>
            <FilterDropdown id="time" label="Time Range" value={timeRange} options={timeRangeOptions} onChange={setTimeRange} />
            <FilterDropdown id="env" label="Environment" value={environment} options={environmentOptions} onChange={setEnvironment} />
            <FilterDropdown id="type" label="Activity Type" value={activityType} options={activityTypeOptions} onChange={setActivityType} />
            <FilterDropdown id="model" label="Model" value={modelFilter} options={modelOptions} onChange={setModelFilter} />
            <FilterDropdown id="user" label="User" value={userFilter} options={userOptions} onChange={setUserFilter} />
          </div>
          {(environment !== "All environments" || activityType !== "All types" || modelFilter !== "All models" || userFilter !== "All users" || searchQuery) && (
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
              <span className="text-[11px] text-muted-foreground">Active filters:</span>
              {environment !== "All environments" && (
                <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {environment}
                  <button onClick={() => setEnvironment("All environments")} className="cursor-pointer"><X className="w-2.5 h-2.5" /></button>
                </span>
              )}
              {activityType !== "All types" && (
                <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {activityType}
                  <button onClick={() => setActivityType("All types")} className="cursor-pointer"><X className="w-2.5 h-2.5" /></button>
                </span>
              )}
              {modelFilter !== "All models" && (
                <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {modelFilter}
                  <button onClick={() => setModelFilter("All models")} className="cursor-pointer"><X className="w-2.5 h-2.5" /></button>
                </span>
              )}
              {userFilter !== "All users" && (
                <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {userFilter}
                  <button onClick={() => setUserFilter("All users")} className="cursor-pointer"><X className="w-2.5 h-2.5" /></button>
                </span>
              )}
              <button
                onClick={() => { setEnvironment("All environments"); setActivityType("All types"); setModelFilter("All models"); setUserFilter("All users"); setSearchQuery(""); }}
                className="text-[11px] text-red-500 hover:text-red-700 cursor-pointer ml-auto"
                style={{ fontWeight: 500 }}
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* View toggle & count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-[12px] text-muted-foreground">
            Showing <span style={{ fontWeight: 600 }} className="text-foreground">{filteredEntries.length}</span> of {auditEntries.length} activities
          </p>
          <div className="flex items-center bg-muted rounded-lg p-0.5">
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1.5 rounded-md text-[12px] transition-colors cursor-pointer flex items-center gap-1.5 ${viewMode === "table" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              style={viewMode === "table" ? { fontWeight: 500 } : {}}
            >
              <List className="w-3.5 h-3.5" />
              Table
            </button>
            <button
              onClick={() => setViewMode("timeline")}
              className={`px-3 py-1.5 rounded-md text-[12px] transition-colors cursor-pointer flex items-center gap-1.5 ${viewMode === "timeline" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              style={viewMode === "timeline" ? { fontWeight: 500 } : {}}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Timeline
            </button>
          </div>
        </div>

        {/* Compliance badge */}
        <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
          <Shield className="w-3.5 h-3.5 text-green-600" />
          <p className="text-[11px] text-green-700">
            All actions are logged for governance, compliance, and auditability.
          </p>
        </div>

        {viewMode === "table" ? (
          /* Table View */
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>Timestamp</th>
                  <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>Activity Type</th>
                  <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>Model</th>
                  <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>Environment</th>
                  <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>Performed By</th>
                  <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>Description</th>
                  <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredEntries.map((entry, i) => (
                  <tr
                    key={i}
                    onClick={() => setSelectedEntry(selectedEntry === entry ? null : entry)}
                    className={`border-b border-border last:border-b-0 hover:bg-muted/20 transition-colors cursor-pointer ${selectedEntry === entry ? "bg-indigo-50/40" : ""}`}
                  >
                    <td className="px-5 py-3.5">
                      <p className="text-[13px] text-foreground tabular-nums" style={{ fontWeight: 500 }}>{entry.time}</p>
                      <p className="text-[11px] text-muted-foreground">{entry.date}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-md ${entry.iconBg} flex items-center justify-center shrink-0`}>
                          <entry.icon className={`w-3 h-3 ${entry.iconColor}`} />
                        </div>
                        <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{entry.activityType}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{entry.model}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-[11px] px-2 py-0.5 rounded-full border ${envColor(entry.environment)}`} style={{ fontWeight: 500 }}>
                        {entry.environment}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-foreground">
                      <span className="flex items-center gap-1.5">
                        {entry.performedBy.includes("Sarah Chen") && (
                          <img src={SARAH_CHEN_AVATAR} alt="Sarah Chen" className="w-5 h-5 rounded-full object-cover" />
                        )}
                        {entry.performedBy === "AI Agent" && <Bot className="w-3.5 h-3.5 text-indigo-600" />}
                        {entry.performedBy === "System" && <Settings className="w-3.5 h-3.5 text-muted-foreground" />}
                        <span className="text-[12px]">{entry.performedBy}</span>
                      </span>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{entry.performedByRole}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-[12px] text-foreground leading-relaxed max-w-[220px]" style={{ fontWeight: 500 }}>{entry.action}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5 max-w-[220px] truncate">{entry.details}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full ${statusStyle(entry.status)}`} style={{ fontWeight: 500 }}>
                        {entry.status === "Completed" ? <CheckCircle2 className="w-3 h-3" /> : entry.status === "Investigated" ? <Eye className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredEntries.length === 0 && (
              <div className="px-8 py-12 text-center">
                <SearchIcon className="w-6 h-6 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-[14px] text-muted-foreground" style={{ fontWeight: 500 }}>No activities match your filters</p>
                <p className="text-[12px] text-muted-foreground/60 mt-1">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        ) : (
          /* Timeline View */
          <div className="space-y-0">
            {filteredEntries.map((entry, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full ${entry.iconBg} flex items-center justify-center shrink-0 z-10 border-2 border-white shadow-sm`}>
                    <entry.icon className={`w-3.5 h-3.5 ${entry.iconColor}`} />
                  </div>
                  {i < filteredEntries.length - 1 && <div className="w-0.5 flex-1 bg-border" />}
                </div>
                <div
                  onClick={() => setSelectedEntry(selectedEntry === entry ? null : entry)}
                  className={`flex-1 mb-4 bg-card border border-border rounded-xl p-4 hover:shadow-sm transition-all cursor-pointer ${selectedEntry === entry ? "ring-1 ring-indigo-300 border-indigo-200" : ""}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] text-foreground" style={{ fontWeight: 600 }}>{entry.activityType}</span>
                      <span className="text-[10px] text-muted-foreground">•</span>
                      <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{entry.model}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${envColor(entry.environment)}`} style={{ fontWeight: 500 }}>
                        {entry.environment}
                      </span>
                    </div>
                    <span className="text-[11px] text-muted-foreground tabular-nums">{entry.time} · {entry.date}</span>
                  </div>
                  <p className="text-[13px] text-foreground mb-1" style={{ fontWeight: 500 }}>{entry.action}</p>
                  <p className="text-[12px] text-muted-foreground leading-relaxed mb-2">{entry.details}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {entry.performedBy.includes("Sarah Chen") && <img src={SARAH_CHEN_AVATAR} alt="Sarah Chen" className="w-4 h-4 rounded-full object-cover" />}
                      {entry.performedBy === "AI Agent" && <Bot className="w-3 h-3 text-indigo-600" />}
                      {entry.performedBy === "System" && <Settings className="w-3 h-3 text-muted-foreground" />}
                      <span className="text-[11px] text-muted-foreground">{entry.performedBy}</span>
                    </div>
                    <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full ${statusStyle(entry.status)}`} style={{ fontWeight: 500 }}>
                      {entry.status === "Completed" ? <CheckCircle2 className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                      {entry.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Activity Detail Panel (inline) */}
        {selectedEntry && (
          <div className="mt-6 bg-card border border-border rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-muted/30">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-md ${selectedEntry.iconBg} flex items-center justify-center`}>
                  <selectedEntry.icon className={`w-3.5 h-3.5 ${selectedEntry.iconColor}`} />
                </div>
                <h3 className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>Activity Detail</h3>
              </div>
              <button onClick={() => setSelectedEntry(null)} className="p-1 rounded-md hover:bg-muted transition-colors cursor-pointer">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
            <div className="p-5 grid grid-cols-2 gap-6">
              {/* Activity Summary */}
              <div>
                <p className="text-[11px] text-muted-foreground mb-1" style={{ fontWeight: 600 }}>Activity Summary</p>
                <p className="text-[13px] text-foreground leading-relaxed">{selectedEntry.description}</p>
              </div>
              {/* Affected Model */}
              <div>
                <p className="text-[11px] text-muted-foreground mb-1" style={{ fontWeight: 600 }}>Affected Model</p>
                <p className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>{selectedEntry.model}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{selectedEntry.activityType}</p>
              </div>
              {/* Environment */}
              <div>
                <p className="text-[11px] text-muted-foreground mb-1" style={{ fontWeight: 600 }}>Environment</p>
                <span className={`text-[11px] px-2.5 py-1 rounded-full border ${envColor(selectedEntry.environment)}`} style={{ fontWeight: 500 }}>
                  {selectedEntry.environment}
                </span>
              </div>
              {/* Performed By */}
              <div>
                <p className="text-[11px] text-muted-foreground mb-1" style={{ fontWeight: 600 }}>Performed By</p>
                <div className="flex items-center gap-1.5">
                  {selectedEntry.performedBy.includes("Sarah Chen") && <img src={SARAH_CHEN_AVATAR} alt="Sarah Chen" className="w-5 h-5 rounded-full object-cover" />}
                  {selectedEntry.performedBy === "AI Agent" && <Bot className="w-3.5 h-3.5 text-indigo-600" />}
                  <span className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>{selectedEntry.performedBy}</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">{selectedEntry.performedByRole}</p>
              </div>
              {/* Impact Metrics */}
              {selectedEntry.impactMetrics && (
                <div>
                  <p className="text-[11px] text-muted-foreground mb-2" style={{ fontWeight: 600 }}>Impact Metrics</p>
                  <div className="space-y-1.5">
                    {selectedEntry.impactMetrics.map((m, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        {m.positive ? (
                          <ArrowUpRight className="w-3.5 h-3.5 text-green-600" />
                        ) : (
                          <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />
                        )}
                        <span className="text-[12px] text-muted-foreground">{m.label}:</span>
                        <span className={`text-[12px] ${m.positive ? "text-green-700" : "text-red-600"}`} style={{ fontWeight: 600 }}>{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* AI Agent Notes */}
              {selectedEntry.agentNotes && (
                <div>
                  <p className="text-[11px] text-muted-foreground mb-1" style={{ fontWeight: 600 }}>AI Agent Notes</p>
                  <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                    <div className="flex items-start gap-2">
                      <Bot className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                      <p className="text-[12px] text-indigo-800 leading-relaxed">"{selectedEntry.agentNotes}"</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {/* Tags */}
            {selectedEntry.tags && selectedEntry.tags.length > 0 && (
              <div className="px-5 pb-4 flex items-center gap-2">
                {selectedEntry.tags.map((tag) => (
                  <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-full border ${tagStyle(tag)}`} style={{ fontWeight: 500 }}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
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
              <Shield className="w-4.5 h-4.5 text-indigo-600" />
            </div>
            <h3 className="text-[15px]">Compliance</h3>
          </div>
          <button
            onClick={() => setShowRightPanel(false)}
            className="p-1.5 rounded-md hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
            title="Hide panel"
          >
            <PanelRightClose className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <span className="text-[13px] text-green-800" style={{ fontWeight: 600 }}>
              Fully Compliant
            </span>
          </div>
          <p className="text-[13px] text-green-800 leading-relaxed">
            All agent actions are recorded with timestamps, actor identity, and decision
            rationale for full audit and governance compliance.
          </p>
        </div>

        <div className="space-y-3 mb-4">
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
              Total Actions Logged
            </p>
            <p className="text-[20px] text-foreground" style={{ fontWeight: 600 }}>
              {auditEntries.length}
            </p>
          </div>
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
              Human Decisions
            </p>
            <p className="text-[20px] text-foreground" style={{ fontWeight: 600 }}>
              {auditEntries.filter((e) => e.category === "Human Decision").length}
            </p>
          </div>
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
              Agent Actions
            </p>
            <p className="text-[20px] text-foreground" style={{ fontWeight: 600 }}>
              {auditEntries.filter((e) => e.performedBy === "AI Agent").length}
            </p>
          </div>
        </div>

        <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl mb-4">
          <p className="text-[12px] text-indigo-700 mb-1" style={{ fontWeight: 500 }}>
            Governance Controls
          </p>
          <ul className="space-y-1.5">
            {[
              "Immutable audit log",
              "Role-based access control",
              "Decision traceability",
              "Regulatory export ready",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[12px] text-indigo-900">
                <CheckCircle2 className="w-3 h-3 text-indigo-600 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-3">
            <Bot className="w-4 h-4 text-indigo-600" />
            <p className="text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>
              Agent Summary
            </p>
          </div>
          <div className="bg-muted/40 rounded-xl p-4">
            <p className="text-[12px] text-foreground leading-relaxed">
              "The design focuses on transparent agent workflows where data scientists remain in
              control while the AI automates investigation, experimentation, and deployment."
            </p>
          </div>
        </div>

        <BackendReasoning
          title="Audit & Compliance API"
          blocks={auditBlocks}
        />
      </div>
      )}
    </div>
  );
}