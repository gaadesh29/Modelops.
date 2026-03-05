import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Search,
  Plus,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Tag,
  GitBranch,
  Layers,
  ArrowUpRight,
  Activity,
  Cpu,
  Zap,
  Eye,
  TrendingUp,
  TrendingDown,
  Box,
  Shield,
  BarChart3,
  Server,
  ChevronRight,
  Archive,
  RotateCcw,
  UserMinus,
  ShieldAlert,
  LineChart,
  CreditCard,
  Heart,
  MessageSquareText,
  DollarSign,
  Sparkles,
  Package,
  Target,
  FileCheck,
  Upload,
  FolderGit2,
  Database,
  Globe,
  FileCode2,
  Workflow,
  ChevronDown,
  ExternalLink,
  Terminal,
  CloudUpload,
} from "lucide-react";
import { SARAH_CHEN_AVATAR } from "./avatars";

type ModelStatus = "deployed" | "staging" | "archived" | "training";

interface Model {
  id: string;
  name: string;
  version: string;
  type: string;
  framework: string;
  status: ModelStatus;
  accuracy: string;
  latency: string;
  lastUpdated: string;
  owner: string;
  ownerName: string;
  tags: string[];
  requests: string;
  trend: "up" | "down" | "stable";
  trendDelta: string;
  sparkline: number[];
  environment: string;
  description: string;
}

const models: Model[] = [
  {
    id: "1", name: "Churn Predictor", version: "v3.1", type: "Binary Classification", framework: "XGBoost",
    status: "deployed", accuracy: "74%", latency: "189ms", lastUpdated: "2h ago", owner: "SC", ownerName: "Sarah Chen",
    tags: ["production", "critical"], requests: "42.3K/day", trend: "down", trendDelta: "-13%",
    sparkline: [87, 84, 81, 78, 76, 74], environment: "US-East, EU-West", description: "Predicts customer churn probability using behavioral and transactional features",
  },
  {
    id: "2", name: "Fraud Detector", version: "v5.2", type: "Anomaly Detection", framework: "PyTorch",
    status: "deployed", accuracy: "92%", latency: "8ms", lastUpdated: "12h ago", owner: "SC", ownerName: "Sarah Chen",
    tags: ["production", "critical"], requests: "156K/day", trend: "stable", trendDelta: "+0.1%",
    sparkline: [92, 92, 92, 92, 92, 92], environment: "All Regions", description: "Real-time transaction fraud scoring using deep learning ensemble with anomaly detection",
  },
  {
    id: "3", name: "Demand Planner", version: "v1.8", type: "Time Series Forecasting", framework: "Prophet",
    status: "deployed", accuracy: "85%", latency: "142ms", lastUpdated: "5d ago", owner: "MJ", ownerName: "Maria Johnson",
    tags: ["forecasting"], requests: "24.5K/day", trend: "down", trendDelta: "-3.2%",
    sparkline: [88, 87, 86, 85, 85, 84], environment: "US-East", description: "Forecasts product demand using seasonal decomposition, promotions, and market signals",
  },
  {
    id: "4", name: "Credit Risk Scorer", version: "v3.0", type: "Risk Classification", framework: "LightGBM",
    status: "deployed", accuracy: "89%", latency: "15ms", lastUpdated: "2d ago", owner: "RP", ownerName: "Raj Patel",
    tags: ["production", "compliance"], requests: "31.2K/day", trend: "stable", trendDelta: "+0.3%",
    sparkline: [89, 89, 89, 89, 89, 89], environment: "US-East, EU-West", description: "Scores credit applications using gradient boosting with regulatory compliance constraints",
  },
  {
    id: "5", name: "Customer Lifetime Value", version: "v2.3", type: "Regression", framework: "XGBoost",
    status: "deployed", accuracy: "81%", latency: "34ms", lastUpdated: "3d ago", owner: "AK", ownerName: "Alex Kim",
    tags: ["production"], requests: "18.7K/day", trend: "down", trendDelta: "-2.1%",
    sparkline: [84, 83, 83, 82, 81, 81], environment: "US-East", description: "Estimates customer lifetime value using purchase history, engagement metrics, and cohort analysis",
  },
  {
    id: "6", name: "Sentiment Analyzer", version: "v4.0", type: "NLP Classification", framework: "BERT / HuggingFace",
    status: "deployed", accuracy: "88%", latency: "89ms", lastUpdated: "1d ago", owner: "SC", ownerName: "Sarah Chen",
    tags: ["production", "nlp"], requests: "52.1K/day", trend: "stable", trendDelta: "+0.2%",
    sparkline: [88, 88, 88, 88, 88, 88], environment: "US-East", description: "Classifies customer feedback sentiment using fine-tuned transformer models",
  },
  {
    id: "7", name: "Price Optimizer", version: "v2.1", type: "Optimization", framework: "scikit-learn",
    status: "deployed", accuracy: "79%", latency: "15ms", lastUpdated: "6d ago", owner: "MJ", ownerName: "Maria Johnson",
    tags: ["pricing"], requests: "12.4K/day", trend: "down", trendDelta: "-1.8%",
    sparkline: [82, 81, 80, 80, 79, 79], environment: "US-East", description: "Optimizes pricing using demand elasticity models, competitor analysis, and margin constraints",
  },
  {
    id: "8", name: "Recommendation Engine", version: "v2.4", type: "Collaborative Filtering", framework: "TensorFlow",
    status: "deployed", accuracy: "91%", latency: "45ms", lastUpdated: "1d ago", owner: "AK", ownerName: "Alex Kim",
    tags: ["production", "ecommerce"], requests: "89.1K/day", trend: "up", trendDelta: "+1.2%",
    sparkline: [89, 90, 90, 91, 91, 91], environment: "US-East, EU-West", description: "Generates personalized product recommendations using collaborative filtering and content-based hybrid",
  },
  {
    id: "9", name: "Inventory Forecaster", version: "v1.5", type: "Time Series Forecasting", framework: "Prophet",
    status: "deployed", accuracy: "83%", latency: "120ms", lastUpdated: "4d ago", owner: "MJ", ownerName: "Maria Johnson",
    tags: ["supply-chain"], requests: "8.3K/day", trend: "down", trendDelta: "-1.5%",
    sparkline: [85, 85, 84, 84, 83, 83], environment: "US-East", description: "Forecasts inventory requirements using sales velocity, lead times, and supplier reliability data",
  },
  {
    id: "10", name: "Lead Qualifier", version: "v2.0", type: "Classification", framework: "XGBoost",
    status: "deployed", accuracy: "86%", latency: "12ms", lastUpdated: "3d ago", owner: "RP", ownerName: "Raj Patel",
    tags: ["production", "sales"], requests: "15.6K/day", trend: "stable", trendDelta: "+0.4%",
    sparkline: [86, 86, 86, 86, 86, 86], environment: "US-East", description: "Scores and ranks inbound leads using behavioral signals and firmographic data",
  },
  {
    id: "11", name: "Claims Processor", version: "v1.7", type: "Multi-class Classification", framework: "LightGBM",
    status: "deployed", accuracy: "76%", latency: "22ms", lastUpdated: "8d ago", owner: "SC", ownerName: "Sarah Chen",
    tags: ["insurance"], requests: "6.2K/day", trend: "down", trendDelta: "-1.0%",
    sparkline: [78, 78, 77, 77, 76, 76], environment: "US-East", description: "Classifies and triages insurance claims using document features and historical patterns",
  },
  {
    id: "12", name: "Revenue Forecaster", version: "v3.2", type: "Time Series Regression", framework: "Prophet",
    status: "deployed", accuracy: "90%", latency: "95ms", lastUpdated: "1d ago", owner: "AK", ownerName: "Alex Kim",
    tags: ["production", "finance"], requests: "4.8K/day", trend: "stable", trendDelta: "+0.5%",
    sparkline: [89, 90, 90, 90, 90, 90], environment: "US-East, EU-West", description: "Projects quarterly revenue using pipeline data, seasonality, and macroeconomic indicators",
  },
];

const statusConfig: Record<ModelStatus, { color: string; bg: string; border: string; icon: typeof CheckCircle2; label: string }> = {
  deployed: { color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", icon: CheckCircle2, label: "Deployed" },
  staging: { color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200", icon: Clock, label: "Staging" },
  training: { color: "text-blue-700", bg: "bg-blue-50", border: "border-blue-200", icon: Cpu, label: "Training" },
  archived: { color: "text-gray-600", bg: "bg-gray-50", border: "border-gray-200", icon: Archive, label: "Archived" },
};

const frameworkColors: Record<string, string> = {
  XGBoost: "from-green-500 to-emerald-600",
  PyTorch: "from-orange-500 to-red-500",
  Prophet: "from-blue-500 to-indigo-500",
  LightGBM: "from-cyan-500 to-blue-500",
  "BERT / HuggingFace": "from-violet-500 to-purple-600",
  "scikit-learn": "from-amber-500 to-orange-500",
  TensorFlow: "from-rose-500 to-pink-600",
};

const modelIcons: Record<string, typeof GitBranch> = {
  "Churn Predictor": UserMinus,
  "Fraud Detector": ShieldAlert,
  "Demand Planner": LineChart,
  "Credit Risk Scorer": CreditCard,
  "Customer Lifetime Value": Heart,
  "Sentiment Analyzer": MessageSquareText,
  "Price Optimizer": DollarSign,
  "Recommendation Engine": Sparkles,
  "Inventory Forecaster": Package,
  "Lead Qualifier": Target,
  "Claims Processor": FileCheck,
  "Revenue Forecaster": BarChart3,
};

function MiniSparkline({ data, trend }: { data: number[]; trend: string }) {
  if (data.every(d => d === 0)) return <span className="text-[11px] text-muted-foreground">No data</span>;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 28;
  const w = 64;
  const step = w / (data.length - 1);

  const points = data.map((d, i) => `${i * step},${h - ((d - min) / range) * (h - 4) - 2}`).join(" ");
  const color = trend === "down" ? "#ef4444" : trend === "up" ? "#10b981" : "#6366f1";

  return (
    <svg width={w} height={h} className="shrink-0">
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={(data.length - 1) * step} cy={h - ((data[data.length - 1] - min) / range) * (h - 4) - 2} r="3" fill={color} />
    </svg>
  );
}

export default function Models() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showRegisterMenu, setShowRegisterMenu] = useState(false);
  const registerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (registerRef.current && !registerRef.current.contains(e.target as Node)) {
        setShowRegisterMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Read archived models from localStorage and apply archived status
  const archivedNames: string[] = (() => {
    try {
      return JSON.parse(localStorage.getItem("archivedModels") || "[]");
    } catch { return []; }
  })();

  const modelsWithArchiveStatus = models.map(m =>
    archivedNames.includes(m.name) ? { ...m, status: "archived" as ModelStatus, requests: "0/day", trend: "stable" as const, trendDelta: "—" } : m
  );

  const filtered = modelsWithArchiveStatus.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.framework.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "all" || m.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const counts = {
    all: modelsWithArchiveStatus.length,
    deployed: modelsWithArchiveStatus.filter(m => m.status === "deployed").length,
    staging: modelsWithArchiveStatus.filter(m => m.status === "staging").length,
    training: modelsWithArchiveStatus.filter(m => m.status === "training").length,
    archived: modelsWithArchiveStatus.filter(m => m.status === "archived").length,
  };

  const handleUnarchive = (modelName: string) => {
    const updated = archivedNames.filter(n => n !== modelName);
    localStorage.setItem("archivedModels", JSON.stringify(updated));
    window.location.reload();
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      {/* Hero header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Box className="w-5.5 h-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-foreground tracking-tight">Model Portfolio</h1>
                <p className="text-[13px] text-muted-foreground mt-0.5">
                  Central catalog of all deployed models across environments
                </p>
              </div>
            </div>
          </div>
          <div ref={registerRef} className="relative">
            <button
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-[13px] hover:from-indigo-700 hover:to-violet-700 transition-all flex items-center gap-2 shadow-md shadow-indigo-500/20 cursor-pointer"
              style={{ fontWeight: 500 }}
              onClick={() => setShowRegisterMenu(!showRegisterMenu)}
            >
              <Plus className="w-4 h-4" />
              Register Model
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showRegisterMenu ? "rotate-180" : ""}`} />
            </button>
            {showRegisterMenu && (
              <div className="absolute right-0 top-full mt-2 w-[380px] bg-card border border-border rounded-2xl shadow-2xl z-50 overflow-hidden">
                {/* Header */}
                <div className="px-5 pt-4 pb-3 border-b border-border bg-muted/20">
                  <p className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>Register a New Model</p>
                  <p className="text-[12px] text-muted-foreground mt-0.5">Choose how to add your model to the portfolio</p>
                </div>

                {/* Primary options */}
                <div className="p-2">
                  <p className="px-3 pt-2 pb-1.5 text-[10px] text-muted-foreground tracking-wide" style={{ fontWeight: 600 }}>UPLOAD & IMPORT</p>
                  {[
                    { icon: Upload, label: "Upload Model Package", desc: "Upload a packaged model bundle (.zip, .tar.gz, .whl)", tag: null, gradient: "from-indigo-500 to-violet-500" },
                    { icon: FolderGit2, label: "Import from Git Repository", desc: "Connect a Git repo containing model code & config", tag: null, gradient: "from-emerald-500 to-green-600" },
                    { icon: CloudUpload, label: "Import from Cloud Storage", desc: "Pull model package from S3, GCS, or Azure Blob Storage", tag: null, gradient: "from-cyan-500 to-blue-500" },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => {
                        setShowRegisterMenu(false);
                        if (opt.label === "Import from Git Repository") {
                          window.open("https://github.com/GAAYUSHKR?tab=repositories", "_blank");
                        }
                      }}
                      className="w-full flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer text-left group/item"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${opt.gradient} flex items-center justify-center shrink-0 mt-0.5 shadow-sm`}>
                        <opt.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] text-foreground group-hover/item:text-indigo-600 transition-colors" style={{ fontWeight: 500 }}>{opt.label}</span>
                          {opt.tag && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] bg-indigo-100 text-indigo-600" style={{ fontWeight: 600 }}>{opt.tag}</span>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{opt.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="border-t border-border mx-3" />

                {/* Integration options */}
                <div className="p-2">
                  <p className="px-3 pt-2 pb-1.5 text-[10px] text-muted-foreground tracking-wide" style={{ fontWeight: 600 }}>PLATFORM INTEGRATIONS</p>
                  {[
                    { icon: Database, label: "From Model Registry", desc: "Sync a model registered in your internal registry", tag: "Popular", gradient: "from-blue-500 to-indigo-600" },
                    { icon: Workflow, label: "From Training Pipeline", desc: "Import model output from a CI/CD pipeline run", tag: null, gradient: "from-violet-500 to-purple-600" },
                    { icon: Globe, label: "From HuggingFace Hub", desc: "Pull a pre-trained or fine-tuned model from HF Hub", tag: null, gradient: "from-amber-500 to-orange-500" },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => setShowRegisterMenu(false)}
                      className="w-full flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer text-left group/item"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${opt.gradient} flex items-center justify-center shrink-0 mt-0.5 shadow-sm`}>
                        <opt.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] text-foreground group-hover/item:text-indigo-600 transition-colors" style={{ fontWeight: 500 }}>{opt.label}</span>
                          {opt.tag && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] bg-indigo-100 text-indigo-600" style={{ fontWeight: 600 }}>{opt.tag}</span>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{opt.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="border-t border-border mx-3" />

                {/* Code-based options */}
                <div className="p-2">
                  <p className="px-3 pt-2 pb-1.5 text-[10px] text-muted-foreground tracking-wide" style={{ fontWeight: 600 }}>ADVANCED</p>
                  {[
                    { icon: Terminal, label: "Register via CLI / SDK", desc: "Use the Teradata ModelOps Python SDK or CLI tool", gradient: "from-gray-600 to-gray-700" },
                    { icon: FileCode2, label: "Register via API", desc: "POST to the REST API with model metadata & artifact URL", gradient: "from-rose-500 to-pink-600" },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => setShowRegisterMenu(false)}
                      className="w-full flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer text-left group/item"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${opt.gradient} flex items-center justify-center shrink-0 mt-0.5 shadow-sm`}>
                        <opt.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[13px] text-foreground group-hover/item:text-indigo-600 transition-colors" style={{ fontWeight: 500 }}>{opt.label}</span>
                        <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{opt.desc}</p>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/40 shrink-0 mt-1.5 group-hover/item:text-indigo-400 transition-colors" />
                    </button>
                  ))}
                </div>

                {/* Footer */}
                <div className="px-5 py-3 bg-muted/30 border-t border-border flex items-center justify-between">
                  <p className="text-[11px] text-muted-foreground">
                    Need help? <span className="text-indigo-600 cursor-pointer hover:underline" style={{ fontWeight: 500 }}>View documentation</span>
                  </p>
                  <span className="text-[10px] text-muted-foreground/60 flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    8 formats supported
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-5 gap-3 mt-6">
          {([
            { key: "all", label: "Total Models", value: counts.all, icon: Layers, gradient: "from-slate-500 to-slate-600" },
            { key: "deployed", label: "Deployed", value: counts.deployed, icon: CheckCircle2, gradient: "from-emerald-500 to-green-600" },
            { key: "staging", label: "Staging", value: counts.staging, icon: Clock, gradient: "from-amber-500 to-orange-500" },
            { key: "training", label: "Training", value: counts.training, icon: Cpu, gradient: "from-blue-500 to-indigo-500" },
            { key: "archived", label: "Archived", value: counts.archived, icon: Archive, gradient: "from-gray-400 to-gray-500" },
          ] as const).map(s => (
            <button
              key={s.key}
              onClick={() => setActiveFilter(s.key)}
              className={`group rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                activeFilter === s.key
                  ? "border-indigo-300 bg-indigo-50/50 shadow-sm"
                  : "border-border bg-card hover:border-indigo-200 hover:shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${s.gradient} flex items-center justify-center`}>
                  <s.icon className="w-3.5 h-3.5 text-white" />
                </div>
                {activeFilter === s.key && (
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                )}
              </div>
              <p className="text-[22px] text-foreground" style={{ fontWeight: 700 }}>{s.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{s.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Search & View controls */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name, type, or platform..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
          />
        </div>
        <div className="flex items-center gap-1 bg-card border border-border rounded-xl p-1">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${viewMode === "grid" ? "bg-indigo-100 text-indigo-700" : "text-muted-foreground hover:text-foreground"}`}
            title="Grid view"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="9" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="1" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/></svg>
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${viewMode === "list" ? "bg-indigo-100 text-indigo-700" : "text-muted-foreground hover:text-foreground"}`}
            title="List view"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="2" width="14" height="3" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="1" y="7" width="14" height="3" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="1" y="12" width="14" height="3" rx="1" stroke="currentColor" strokeWidth="1.5"/></svg>
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-[12px] text-muted-foreground">
          Showing <span style={{ fontWeight: 600 }} className="text-foreground">{filtered.length}</span> of {models.length} models
          {activeFilter !== "all" && (
            <span> &middot; Filtered by <span className="text-indigo-600 capitalize" style={{ fontWeight: 500 }}>{activeFilter}</span></span>
          )}
        </p>
      </div>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((model) => {
            const config = statusConfig[model.status];
            const StatusIcon = config.icon;
            const gradient = frameworkColors[model.framework] || "from-gray-500 to-gray-600";
            const isAlert = model.trend === "down" && parseFloat(model.accuracy) < 80;
            const ModelIcon = modelIcons[model.name] || GitBranch;

            return (
              <div
                key={model.id}
                onClick={() => {
                  const slug = model.name.toLowerCase().replace(/\s+/g, "-");
                  navigate(`/monitor/${slug}`);
                }}
                className={`relative bg-card rounded-2xl border p-5 hover:shadow-lg transition-all cursor-pointer group overflow-hidden ${
                  isAlert ? "border-red-200 hover:border-red-300" : model.status === "archived" ? "border-gray-200 opacity-75 hover:opacity-100" : "border-border hover:border-indigo-200"
                }`}
              >
                {/* Subtle gradient accent line */}
                <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${model.status === "archived" ? "from-gray-300 to-gray-400" : gradient} opacity-60 group-hover:opacity-100 transition-opacity`} />

                {/* Header */}
                <div className="flex items-start justify-between mb-3.5">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-sm`}>
                      <ModelIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-[14px] text-foreground group-hover:text-indigo-600 transition-colors" style={{ fontWeight: 600 }}>
                          {model.name}
                        </h4>
                        {isAlert && <AlertTriangle className="w-3.5 h-3.5 text-red-500" />}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] text-muted-foreground">{model.framework}</span>
                        <span className="text-muted-foreground/30">&middot;</span>
                        <span className="text-[11px] text-muted-foreground">{model.type}</span>
                        <span className="text-muted-foreground/30">&middot;</span>
                        <code className="text-[10px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded" style={{ fontWeight: 500 }}>
                          {model.version}
                        </code>
                      </div>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg border ${config.bg} ${config.border} ${config.color}`} style={{ fontWeight: 600 }}>
                    <StatusIcon className="w-3 h-3" />
                    {config.label}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[12px] text-muted-foreground leading-relaxed mb-4 line-clamp-1">
                  {model.description}
                </p>

                {/* Metrics row */}
                <div className="grid grid-cols-4 gap-2 mb-4">
                  <div className="bg-muted/40 rounded-lg px-3 py-2">
                    <p className="text-[10px] text-muted-foreground mb-0.5">Accuracy</p>
                    <div className="flex items-center gap-1">
                      <span className="text-[15px] text-foreground tabular-nums" style={{ fontWeight: 700 }}>{model.accuracy}</span>
                      {model.trend !== "stable" && model.accuracy !== "—" && (
                        <span className={`text-[10px] flex items-center ${model.trend === "up" ? "text-green-600" : "text-red-500"}`} style={{ fontWeight: 600 }}>
                          {model.trend === "up" ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                          {model.trendDelta}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="bg-muted/40 rounded-lg px-3 py-2">
                    <p className="text-[10px] text-muted-foreground mb-0.5">Latency</p>
                    <span className="text-[15px] text-foreground tabular-nums" style={{ fontWeight: 700 }}>{model.latency}</span>
                  </div>
                  <div className="bg-muted/40 rounded-lg px-3 py-2">
                    <p className="text-[10px] text-muted-foreground mb-0.5">Requests</p>
                    <span className="text-[13px] text-foreground tabular-nums" style={{ fontWeight: 600 }}>{model.requests}</span>
                  </div>
                  <div className="bg-muted/40 rounded-lg px-3 py-2 flex flex-col items-center justify-center">
                    <p className="text-[10px] text-muted-foreground mb-0.5">Trend</p>
                    <MiniSparkline data={model.sparkline} trend={model.trend} />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                  <div className="flex items-center gap-1.5">
                    {model.status === "archived" ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] flex items-center gap-1 bg-gray-100 text-gray-500 border border-gray-200" style={{ fontWeight: 500 }}>
                        <Archive className="w-2.5 h-2.5" />
                        archived
                      </span>
                    ) : model.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className={`px-2 py-0.5 rounded-md text-[10px] flex items-center gap-1 ${
                        tag === "critical" ? "bg-red-50 text-red-600 border border-red-200" : "bg-muted/60 text-muted-foreground"
                      }`} style={{ fontWeight: 500 }}>
                        {tag === "critical" && <Shield className="w-2.5 h-2.5" />}
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2.5">
                    {model.status === "archived" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUnarchive(model.name);
                        }}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-colors cursor-pointer"
                        style={{ fontWeight: 500 }}
                      >
                        <RotateCcw className="w-3 h-3" />
                        Restore
                      </button>
                    )}
                    <div className="flex items-center gap-1.5">
                      {model.ownerName === "Sarah Chen" ? (
                        <img src={SARAH_CHEN_AVATAR} alt="Sarah Chen" className="w-5 h-5 rounded-full object-cover" />
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-[8px] text-white" style={{ fontWeight: 600 }}>
                          {model.owner}
                        </div>
                      )}
                      <span className="text-[11px] text-muted-foreground">{model.lastUpdated}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-indigo-500 transition-colors" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-5 py-3 text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>Model</th>
                <th className="text-left px-4 py-3 text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>Status</th>
                <th className="text-left px-4 py-3 text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>Success Rate</th>
                <th className="text-left px-4 py-3 text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>Response Time</th>
                <th className="text-left px-4 py-3 text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>Requests</th>
                <th className="text-left px-4 py-3 text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>Trend</th>
                <th className="text-left px-4 py-3 text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>Environment</th>
                <th className="text-left px-4 py-3 text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>Owner</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((model, i) => {
                const config = statusConfig[model.status];
                const StatusIcon = config.icon;
                const gradient = frameworkColors[model.framework] || "from-gray-500 to-gray-600";
                const isAlert = model.trend === "down" && parseFloat(model.accuracy) < 80;
                const ModelIcon = modelIcons[model.name] || GitBranch;

                return (
                  <tr
                    key={model.id}
                    onClick={() => {
                      const slug = model.name.toLowerCase().replace(/\s+/g, "-");
                      navigate(`/monitor/${slug}`);
                    }}
                    className={`border-b border-border/50 last:border-b-0 hover:bg-indigo-50/30 transition-colors cursor-pointer group ${
                      isAlert ? "bg-red-50/20" : ""
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                          <ModelIcon className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[13px] text-foreground group-hover:text-indigo-600 transition-colors" style={{ fontWeight: 600 }}>{model.name}</span>
                            {isAlert && <AlertTriangle className="w-3 h-3 text-red-500" />}
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-[11px] text-muted-foreground">{model.framework}</span>
                            <span className="text-muted-foreground/30">&middot;</span>
                            <code className="text-[10px] text-indigo-600 bg-indigo-50/80 px-1 py-0.5 rounded">{model.version}</code>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg border ${config.bg} ${config.border} ${config.color}`} style={{ fontWeight: 600 }}>
                        <StatusIcon className="w-3 h-3" />
                        {config.label}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <span className="text-[13px] text-foreground tabular-nums" style={{ fontWeight: 600 }}>{model.accuracy}</span>
                        {model.trend !== "stable" && model.accuracy !== "—" && (
                          <span className={`text-[10px] ${model.trend === "up" ? "text-green-600" : "text-red-500"}`} style={{ fontWeight: 600 }}>
                            {model.trendDelta}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-[13px] text-foreground tabular-nums">{model.latency}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-[13px] text-foreground tabular-nums">{model.requests}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <MiniSparkline data={model.sparkline} trend={model.trend} />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <Server className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[11px] text-muted-foreground">{model.environment}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        {model.ownerName === "Sarah Chen" ? (
                          <img src={SARAH_CHEN_AVATAR} alt="Sarah Chen" className="w-5 h-5 rounded-full object-cover" />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-[8px] text-white" style={{ fontWeight: 600 }}>
                            {model.owner}
                          </div>
                        )}
                        <span className="text-[11px] text-muted-foreground">{model.lastUpdated}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      {model.status === "archived" ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUnarchive(model.name);
                          }}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-colors cursor-pointer"
                          style={{ fontWeight: 500 }}
                        >
                          <RotateCcw className="w-3 h-3" />
                          Restore
                        </button>
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-indigo-500 transition-colors" />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}