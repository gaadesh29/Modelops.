import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Bot,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  CircleAlert,
  MoreVertical,
  SlidersHorizontal,
  Settings,
  BarChart3,
  Rocket,
  Trash2,
  Archive,
  ShieldOff,
  FlaskConical,
  Zap,
  Search,
  X,
} from "lucide-react";
import { BackendReasoning, monitorDetailBlocks } from "./BackendReasoning";

const models = [
  {
    name: "Churn Predictor",
    accuracy: "74%",
    drift: "High",
    lastDeployed: "Feb 28, 2026",
    status: "Alert",
  },
  {
    name: "Fraud Detector",
    accuracy: "92%",
    drift: "Low",
    lastDeployed: "Mar 1, 2026",
    status: "Healthy",
  },
  {
    name: "Demand Planner",
    accuracy: "85%",
    drift: "Medium",
    lastDeployed: "Feb 25, 2026",
    status: "Monitor",
  },
  {
    name: "Credit Risk Scorer",
    accuracy: "89%",
    drift: "Low",
    lastDeployed: "Mar 2, 2026",
    status: "Healthy",
  },
  {
    name: "Customer Lifetime Value",
    accuracy: "81%",
    drift: "Medium",
    lastDeployed: "Feb 20, 2026",
    status: "Monitor",
  },
  {
    name: "Sentiment Analyzer",
    accuracy: "88%",
    drift: "Low",
    lastDeployed: "Mar 3, 2026",
    status: "Healthy",
  },
  {
    name: "Price Optimizer",
    accuracy: "79%",
    drift: "Medium",
    lastDeployed: "Feb 18, 2026",
    status: "Monitor",
  },
  {
    name: "Recommendation Engine",
    accuracy: "91%",
    drift: "Low",
    lastDeployed: "Mar 1, 2026",
    status: "Healthy",
  },
  {
    name: "Inventory Forecaster",
    accuracy: "83%",
    drift: "Medium",
    lastDeployed: "Feb 22, 2026",
    status: "Monitor",
  },
  {
    name: "Lead Qualifier",
    accuracy: "86%",
    drift: "Low",
    lastDeployed: "Feb 27, 2026",
    status: "Healthy",
  },
  {
    name: "Claims Processor",
    accuracy: "76%",
    drift: "Low",
    lastDeployed: "Feb 15, 2026",
    status: "Monitor",
  },
  {
    name: "Revenue Forecaster",
    accuracy: "90%",
    drift: "Low",
    lastDeployed: "Mar 2, 2026",
    status: "Healthy",
  },
];

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
    Alert: {
      bg: "bg-red-50 border-red-200",
      text: "text-red-700",
      icon: <AlertTriangle className="w-3.5 h-3.5" />,
    },
    Healthy: {
      bg: "bg-green-50 border-green-200",
      text: "text-green-700",
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    },
    Monitor: {
      bg: "bg-amber-50 border-amber-200",
      text: "text-amber-700",
      icon: <Eye className="w-3.5 h-3.5" />,
    },
  };
  const c = config[status] || config.Healthy;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] border ${c.bg} ${c.text}`}
      style={{ fontWeight: 500 }}
    >
      {c.icon}
      {status}
    </span>
  );
}

function DriftBadge({ drift }: { drift: string }) {
  const colors: Record<string, string> = {
    High: "text-red-600 bg-red-50",
    Medium: "text-amber-600 bg-amber-50",
    Low: "text-green-600 bg-green-50",
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-[12px] ${colors[drift] || ""}`}
      style={{ fontWeight: 500 }}
    >
      {drift}
    </span>
  );
}

export default function ModelMonitoring() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [archivedModels, setArchivedModels] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("archivedModels") || "[]");
    } catch { return []; }
  });
  const [archiveConfirm, setArchiveConfirm] = useState<string | null>(null);
  const [disableAgentConfirm, setDisableAgentConfirm] = useState<string | null>(null);
  const [retireConfirm, setRetireConfirm] = useState<string | null>(null);
  const menuButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const [menuDirection, setMenuDirection] = useState<"down" | "up">("down");
  const [agentEnabledMap, setAgentEnabledMap] = useState<Record<string, boolean>>(() => {
    const defaults: Record<string, boolean> = {};
    models.forEach(m => { defaults[m.name] = true; });
    return defaults;
  });
  const [searchQuery, setSearchQuery] = useState("");

  const handleAgentToggle = (modelName: string) => {
    if (agentEnabledMap[modelName] !== false) {
      // Currently ON → show confirmation before turning off
      setOpenMenu(null);
      setDisableAgentConfirm(modelName);
    } else {
      // Currently OFF → turn on immediately
      setAgentEnabledMap(prev => ({ ...prev, [modelName]: true }));
    }
  };

  const confirmDisableAgent = () => {
    if (disableAgentConfirm) {
      setAgentEnabledMap(prev => ({ ...prev, [disableAgentConfirm]: false }));
      setDisableAgentConfirm(null);
    }
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openMenu]);

  const visibleModels = models.filter(m => !archivedModels.includes(m.name));
  const filteredModels = visibleModels.filter(m => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return m.name.toLowerCase().includes(q) || m.status.toLowerCase().includes(q) || m.drift.toLowerCase().includes(q);
  });
  const activeModelCount = visibleModels.filter(m => agentEnabledMap[m.name] !== false).length;
  const needAttentionCount = visibleModels.filter(m => agentEnabledMap[m.name] !== false && (m.status === "Alert" || m.status === "Monitor")).length;

  return (
    <div className="flex h-full">
      {/* Main content */}
      <div className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-foreground">Model Monitoring</h1>
          <p className="text-[14px] text-muted-foreground mt-1">
            Track model performance, drift, and health across your operations pipeline
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Active Models", value: String(activeModelCount), sub: `${needAttentionCount} need attention` },
            { label: "Avg Success Rate", value: "84.2%", sub: "-2.1% this week" },
            { label: "Alerts", value: "1", sub: "1 critical" },
            { label: "Deployments", value: "8", sub: "This month" },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4">
              <p className="text-[12px] text-muted-foreground">{s.label}</p>
              <p className="text-[24px] mt-1" style={{ fontWeight: 600 }}>
                {s.value}
              </p>
              <p
                className={`text-[12px] mt-0.5 flex items-center gap-1 ${
                  s.sub.includes("-") || s.sub.includes("need attention") || s.sub.includes("critical")
                    ? "text-red-600"
                    : "text-muted-foreground"
                }`}
              >
                {s.sub.includes("-") ? (
                  <TrendingDown className="w-3 h-3" />
                ) : s.sub.includes("critical") ? (
                  <CircleAlert className="w-3 h-3" />
                ) : s.sub.includes("need attention") ? (
                  <AlertTriangle className="w-3 h-3 text-amber-500" />
                ) : null}
                {s.sub.includes("need attention") && !s.sub.includes("-") && !s.sub.includes("critical") ? (
                  <span className="text-amber-600">{s.sub}</span>
                ) : (
                  s.sub
                )}
              </p>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2 mb-4 bg-card border border-border rounded-xl px-4 py-2.5">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search models by name, status, or drift..."
            className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground/60"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="p-0.5 rounded hover:bg-muted transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          )}
          {searchQuery && (
            <span className="text-[11px] text-muted-foreground shrink-0">
              {filteredModels.length} result{filteredModels.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-xl overflow-visible">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>
                  Model Name
                </th>
                <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>
                  Success Rate
                </th>
                <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>
                  Drift Score
                </th>
                <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>
                  Last Deployment
                </th>
                <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>
                  Status
                </th>
                <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 500 }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredModels.map((model) => (
                <tr
                  key={model.name}
                  className={`border-b border-border last:border-b-0 hover:bg-muted/20 transition-colors ${
                    model.status === "Alert" ? "bg-red-50/40" : ""
                  }`}
                >
                  <td className="px-5 py-3.5 text-[14px]" style={{ fontWeight: 500 }}>
                    {model.name}
                  </td>
                  <td className="px-5 py-3.5 text-[14px] tabular-nums">{model.accuracy}</td>
                  <td className="px-5 py-3.5">
                    <DriftBadge drift={model.drift} />
                  </td>
                  <td className="px-5 py-3.5 text-[14px] text-muted-foreground">
                    {model.lastDeployed}
                  </td>
                  <td className="px-5 py-3.5">
                    {model.status === "Monitor" ? (
                      <button
                        onClick={() =>
                          navigate(
                            `/monitor/${model.name.toLowerCase().replace(/\s+/g, "-")}`
                          )
                        }
                        className="cursor-pointer"
                      >
                        <StatusBadge status={model.status} />
                      </button>
                    ) : (
                      <StatusBadge status={model.status} />
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="relative" ref={openMenu === model.name ? menuContainerRef : undefined}>
                      <button
                        ref={(el) => { menuButtonRefs.current[model.name] = el; }}
                        onClick={() => {
                          if (openMenu === model.name) {
                            setOpenMenu(null);
                          } else {
                            const btn = menuButtonRefs.current[model.name];
                            if (btn) {
                              const rect = btn.getBoundingClientRect();
                              const spaceBelow = window.innerHeight - rect.bottom;
                              setMenuDirection(spaceBelow < 350 ? "up" : "down");
                            }
                            setOpenMenu(model.name);
                          }
                        }}
                        className="p-1.5 rounded-md hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      {openMenu === model.name && (
                        <div className={`absolute right-0 w-72 bg-card border border-border rounded-lg shadow-lg z-20 overflow-hidden py-1 ${menuDirection === "up" ? "bottom-full mb-1" : "top-full mt-1"}`}>
                          {/* AI Agent Monitoring toggle */}
                          <div className="px-3.5 py-2.5 border-b border-border">
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-2">
                                <Bot className="w-3.5 h-3.5 text-indigo-600" />
                                <span className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>
                                  AI Agent Monitoring
                                </span>
                              </div>
                              <button
                                onClick={() => handleAgentToggle(model.name)}
                                className={`relative inline-flex h-4.5 w-8 items-center rounded-full transition-colors cursor-pointer shrink-0 ${
                                  agentEnabledMap[model.name] ? "bg-indigo-600" : "bg-gray-300"
                                }`}
                              >
                                <span
                                  className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform ${
                                    agentEnabledMap[model.name] ? "translate-x-[16px]" : "translate-x-[3px]"
                                  }`}
                                />
                              </button>
                            </div>
                            <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                              Allow the AI agent to automatically detect regressions, suggest experiments, and coordinate releases for this model.
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setOpenMenu(null);
                              navigate(`/monitor/${model.name.toLowerCase().replace(/\s+/g, "-")}`);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-foreground hover:bg-muted transition-colors cursor-pointer text-left"
                          >
                            <BarChart3 className="w-3.5 h-3.5 text-muted-foreground" />
                            View Details
                          </button>
                          <button
                            onClick={() => {
                              setOpenMenu(null);
                              navigate("/model-configuration");
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-foreground hover:bg-muted transition-colors cursor-pointer text-left"
                          >
                            <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
                            Configure Model
                          </button>
                          <button
                            onClick={() => {
                              setOpenMenu(null);
                              navigate("/experiment-suggestions");
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-foreground hover:bg-muted transition-colors cursor-pointer text-left"
                          >
                            <Settings className="w-3.5 h-3.5 text-muted-foreground" />
                            Run Experiment
                          </button>
                          <button
                            onClick={() => {
                              setOpenMenu(null);
                              navigate("/deployment-recommendation");
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-foreground hover:bg-muted transition-colors cursor-pointer text-left"
                          >
                            <Rocket className="w-3.5 h-3.5 text-muted-foreground" />
                            Deploy Model
                          </button>
                          <div className="border-t border-border my-1" />
                          <button
                            onClick={() => {
                              setOpenMenu(null);
                              setArchiveConfirm(model.name);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer text-left"
                          >
                            <Archive className="w-3.5 h-3.5" />
                            Archive Model
                          </button>
                          <button
                            onClick={() => {
                              setOpenMenu(null);
                              setRetireConfirm(model.name);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-red-600 hover:bg-red-50 transition-colors cursor-pointer text-left"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Retire Model
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right panel - AI Agent Insights */}
      <div className="w-80 shrink-0 border-l border-border bg-card p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
            <Bot className="w-4.5 h-4.5 text-indigo-600" />
          </div>
          <h3 className="text-[15px]">AI Agent Insights</h3>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-red-600" />
            <span className="text-[13px] text-red-700" style={{ fontWeight: 600 }}>
              Performance Alert
            </span>
          </div>
          <p className="text-[13px] text-red-800 leading-relaxed">
            <span style={{ fontWeight: 500 }}>Churn Predictor</span> success rate dropped from{" "}
            <span style={{ fontWeight: 600 }}>87%</span> to{" "}
            <span style={{ fontWeight: 600 }}>74%</span>.
          </p>
          <p className="text-[13px] text-red-700 mt-2 leading-relaxed">
            Feature drift detected in{" "}
            <code className="bg-red-100 px-1.5 py-0.5 rounded text-[12px]">
              customer_activity_score
            </code>
          </p>
        </div>

        <div className="bg-muted/40 border border-border rounded-xl p-4 mb-5">
          <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
            Recommended Action
          </p>
          <p className="text-[13px] text-foreground leading-relaxed">
            Run an automated investigation to identify root causes and evaluate remediation
            options.
          </p>
        </div>

        <button
          onClick={() => navigate("/regression-alert")}
          className="w-full bg-indigo-600 text-white rounded-xl px-4 py-3 text-[14px] hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          Investigate with AI Agent
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="mt-auto pt-6 border-t border-border">
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            All agent actions are logged for audit and compliance. Human approval required for
            any agent changes.
          </p>
        </div>

        <BackendReasoning
          title="Monitoring Pipeline"
          blocks={monitorDetailBlocks.slice(0, 3)}
        />
      </div>

      {/* Archive confirmation modal */}
      {archiveConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-[420px] p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                <Archive className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h3 className="text-[15px] text-foreground" style={{ fontWeight: 600 }}>Archive Model</h3>
                <p className="text-[12px] text-muted-foreground">This action can be reversed from the Models page</p>
              </div>
            </div>
            <p className="text-[13px] text-foreground leading-relaxed mb-2">
              Are you sure you want to archive <span style={{ fontWeight: 600 }}>{archiveConfirm}</span>?
            </p>
            <p className="text-[12px] text-muted-foreground leading-relaxed mb-5">
              The model will be removed from active monitoring and moved to the archived section. No predictions will be served by this model.
            </p>
            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => setArchiveConfirm(null)}
                className="px-4 py-2 rounded-lg border border-border text-[13px] text-foreground hover:bg-muted transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const updated = [...archivedModels, archiveConfirm];
                  setArchivedModels(updated);
                  localStorage.setItem("archivedModels", JSON.stringify(updated));
                  setArchiveConfirm(null);
                }}
                className="px-4 py-2 rounded-lg bg-amber-500 text-white text-[13px] hover:bg-amber-600 transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                Archive Model
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Disable AI Agent confirmation modal */}
      {disableAgentConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-[440px] p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-red-100 flex items-center justify-center">
                <ShieldOff className="w-5.5 h-5.5 text-red-600" />
              </div>
              <div>
                <h3 className="text-[15px] text-foreground" style={{ fontWeight: 600 }}>Unlink Model from AI Agent?</h3>
                <p className="text-[12px] text-muted-foreground">You can re-link this anytime from the actions menu</p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-5">
              <p className="text-[13px] text-red-800 mb-3" style={{ fontWeight: 500 }}>
                <span style={{ fontWeight: 600 }}>{disableAgentConfirm}</span> will be excluded from AI agent consideration. This means:
              </p>
              <div className="space-y-2.5">
                {[
                  { icon: <Search className="w-3.5 h-3.5 text-red-500" />, text: "No automatic issue detection or regression alerts" },
                  { icon: <FlaskConical className="w-3.5 h-3.5 text-red-500" />, text: "No experiment suggestions for improving performance" },
                  { icon: <Rocket className="w-3.5 h-3.5 text-red-500" />, text: "No automated deployment recommendations" },
                  { icon: <Zap className="w-3.5 h-3.5 text-red-500" />, text: "No regression triage or root cause analysis" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="mt-0.5 shrink-0">{item.icon}</div>
                    <p className="text-[12px] text-red-700 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-5">
                <p className="text-[12px] text-amber-700 leading-relaxed">
                  The model will be removed from active monitoring and no predictions will be served by this model in future.
                </p>
            </div>

            <p className="text-[12px] text-muted-foreground leading-relaxed mb-5">
              You'll need to manually monitor this model's performance, investigate issues, and manage deployments yourself.
            </p>

            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => setDisableAgentConfirm(null)}
                className="px-4 py-2.5 rounded-lg border border-border text-[13px] text-foreground hover:bg-muted transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                Keep Model Linked
              </button>
              <button
                onClick={confirmDisableAgent}
                className="px-4 py-2.5 rounded-lg bg-red-600 text-white text-[13px] hover:bg-red-700 transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                Unlink Model
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Retire confirmation modal */}
      {retireConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-[440px] p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-red-100 flex items-center justify-center">
                <Trash2 className="w-5.5 h-5.5 text-red-600" />
              </div>
              <div>
                <h3 className="text-[15px] text-foreground" style={{ fontWeight: 600 }}>Retire Model Permanently?</h3>
                <p className="text-[12px] text-red-500" style={{ fontWeight: 500 }}>This action is irreversible</p>
              </div>
            </div>

            <p className="text-[13px] text-foreground leading-relaxed mb-3">
              Are you sure you want to permanently retire <span style={{ fontWeight: 600 }}>{retireConfirm}</span>?
            </p>

            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-5">
              <p className="text-[13px] text-red-800 mb-3" style={{ fontWeight: 500 }}>
                This will permanently delete the model from the system:
              </p>
              <div className="space-y-2.5">
                {[
                  { icon: <Trash2 className="w-3.5 h-3.5 text-red-500" />, text: "All model artifacts, weights, and version history will be permanently deleted" },
                  { icon: <Bot className="w-3.5 h-3.5 text-red-500" />, text: "The model cannot be used for future agentic suggestions, experiments, or deployments" },
                  { icon: <Search className="w-3.5 h-3.5 text-red-500" />, text: "All monitoring data, drift history, and performance logs will be removed" },
                  { icon: <Rocket className="w-3.5 h-3.5 text-red-500" />, text: "Active serving endpoints will be decommissioned immediately" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="mt-0.5 shrink-0">{item.icon}</div>
                    <p className="text-[12px] text-red-700 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5">
              <p className="text-[12px] text-amber-700 leading-relaxed">
                <span style={{ fontWeight: 600 }}>Consider archiving instead.</span> Archived models can be restored later and retain their history. Retiring a model is permanent and cannot be reversed.
              </p>
            </div>

            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => setRetireConfirm(null)}
                className="px-4 py-2.5 rounded-lg border border-border text-[13px] text-foreground hover:bg-muted transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const updated = [...archivedModels, retireConfirm];
                  setArchivedModels(updated);
                  localStorage.setItem("archivedModels", JSON.stringify(updated));
                  setRetireConfirm(null);
                }}
                className="px-4 py-2.5 rounded-lg bg-red-600 text-white text-[13px] hover:bg-red-700 transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                Retire Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}