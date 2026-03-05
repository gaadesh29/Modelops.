import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Rocket,
  Search,
  Filter,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Eye,
  Shield,
  RotateCcw,
  Zap,
  Activity,
  Bot,
  User,
  Calendar,
  ArrowUpRight,
  BarChart3,
  X,
  Settings,
  Plus,
  ExternalLink,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

// Deployment data
const deployments = [
  {
    id: "DEP-2384",
    model: "Churn Prevention Model",
    strategy: "Canary (10%)",
    environment: "Production",
    traffic: "10% → candidate",
    status: "Monitoring",
    validationWindow: "48h monitoring",
    startedAt: "Mar 4, 2026 10:02 AM",
    triggeredBy: "AI Agent",
    rollback: "Enabled",
    safetyControls: { autoRollback: true, latencyAlerts: true, circuitBreaker: true, manualOverride: true },
    metrics: {
      accuracy: 91.2,
      latency: 42,
      errorRate: 0.3,
      traffic: 1240,
      drift: 0.08,
    },
    timeline: [
      { time: "10:02 AM", event: "Deployment initiated by AI Agent", icon: "bot", status: "complete" },
      { time: "10:05 AM", event: "Canary rollout started (10% traffic)", icon: "rocket", status: "complete" },
      { time: "10:30 AM", event: "Initial metrics validated — stable", icon: "check", status: "complete" },
      { time: "Current", event: "Monitoring window active (18h / 48h)", icon: "eye", status: "active" },
    ],
  },
  {
    id: "DEP-2383",
    model: "Fraud Detection Model",
    strategy: "Shadow Mode",
    environment: "Production",
    traffic: "100% shadow",
    status: "Healthy",
    validationWindow: "72h monitoring",
    startedAt: "Mar 3, 2026 2:15 PM",
    triggeredBy: "Data Scientist",
    rollback: "Not triggered",
    safetyControls: { autoRollback: true, latencyAlerts: true, circuitBreaker: true, manualOverride: true },
    metrics: {
      accuracy: 94.8,
      latency: 38,
      errorRate: 0.1,
      traffic: 3420,
      drift: 0.03,
    },
    timeline: [
      { time: "2:15 PM", event: "Shadow deployment started", icon: "rocket", status: "complete" },
      { time: "2:20 PM", event: "Shadow traffic mirroring active", icon: "eye", status: "complete" },
      { time: "6:00 PM", event: "24h checkpoint — all metrics healthy", icon: "check", status: "complete" },
      { time: "Current", event: "Monitoring continues (36h / 72h)", icon: "eye", status: "active" },
    ],
  },
  {
    id: "DEP-2382",
    model: "Demand Planning Model",
    strategy: "Full Rollout",
    environment: "Production",
    traffic: "100%",
    status: "Healthy",
    validationWindow: "Complete",
    startedAt: "Mar 2, 2026 9:00 AM",
    triggeredBy: "Scheduled Release",
    rollback: "Not triggered",
    safetyControls: { autoRollback: true, latencyAlerts: false, circuitBreaker: true, manualOverride: true },
    metrics: {
      accuracy: 87.5,
      latency: 55,
      errorRate: 0.5,
      traffic: 5680,
      drift: 0.12,
    },
    timeline: [
      { time: "9:00 AM", event: "Scheduled full rollout initiated", icon: "calendar", status: "complete" },
      { time: "9:05 AM", event: "Traffic migration complete", icon: "rocket", status: "complete" },
      { time: "Mar 3", event: "24h validation passed", icon: "check", status: "complete" },
      { time: "Mar 4", event: "Post-deployment review completed", icon: "check", status: "complete" },
    ],
  },
  {
    id: "DEP-2381",
    model: "Credit Risk Model",
    strategy: "A/B Test (50/50)",
    environment: "Staging",
    traffic: "50% → candidate",
    status: "Healthy",
    validationWindow: "7 day test",
    startedAt: "Feb 28, 2026 11:30 AM",
    triggeredBy: "Data Scientist",
    rollback: "Not triggered",
    safetyControls: { autoRollback: true, latencyAlerts: true, circuitBreaker: false, manualOverride: true },
    metrics: {
      accuracy: 89.1,
      latency: 61,
      errorRate: 0.8,
      traffic: 2100,
      drift: 0.05,
    },
    timeline: [
      { time: "11:30 AM", event: "A/B test deployment started", icon: "rocket", status: "complete" },
      { time: "11:35 AM", event: "Traffic split active (50/50)", icon: "check", status: "complete" },
      { time: "Mar 2", event: "Day 3 checkpoint — metrics trending positive", icon: "check", status: "complete" },
      { time: "Current", event: "Test in progress (Day 5 / 7)", icon: "eye", status: "active" },
    ],
  },
  {
    id: "DEP-2380",
    model: "Customer Lifetime Model",
    strategy: "Canary (10%)",
    environment: "Production",
    traffic: "10% → candidate",
    status: "Alert",
    validationWindow: "48h monitoring",
    startedAt: "Feb 27, 2026 3:45 PM",
    triggeredBy: "AI Agent",
    rollback: "Enabled",
    safetyControls: { autoRollback: true, latencyAlerts: true, circuitBreaker: true, manualOverride: true },
    metrics: {
      accuracy: 78.3,
      latency: 89,
      errorRate: 2.1,
      traffic: 980,
      drift: 0.22,
    },
    timeline: [
      { time: "3:45 PM", event: "Canary deployment started", icon: "rocket", status: "complete" },
      { time: "4:00 PM", event: "Initial metrics collected", icon: "check", status: "complete" },
      { time: "6:30 PM", event: "Accuracy degradation detected (78.3%)", icon: "alert", status: "alert" },
      { time: "Current", event: "Under investigation — rollback standby", icon: "alert", status: "alert" },
    ],
  },
  {
    id: "DEP-2379",
    model: "Sentiment Analysis Model",
    strategy: "Full Rollout",
    environment: "Production",
    traffic: "100%",
    status: "Completed",
    validationWindow: "Complete",
    startedAt: "Feb 25, 2026 8:00 AM",
    triggeredBy: "Scheduled Release",
    rollback: "Not triggered",
    safetyControls: { autoRollback: true, latencyAlerts: true, circuitBreaker: true, manualOverride: true },
    metrics: {
      accuracy: 88.2,
      latency: 34,
      errorRate: 0.2,
      traffic: 8900,
      drift: 0.04,
    },
    timeline: [
      { time: "8:00 AM", event: "Full rollout initiated", icon: "rocket", status: "complete" },
      { time: "8:10 AM", event: "All traffic migrated", icon: "check", status: "complete" },
      { time: "Feb 26", event: "Validation window completed", icon: "check", status: "complete" },
      { time: "Feb 27", event: "Deployment marked as complete", icon: "check", status: "complete" },
    ],
  },
];

// Chart data for trends
const weeklyDeployments = [
  { week: "W1 Feb", deployments: 3, rollbacks: 0, success: 100 },
  { week: "W2 Feb", deployments: 5, rollbacks: 1, success: 80 },
  { week: "W3 Feb", deployments: 4, rollbacks: 0, success: 100 },
  { week: "W4 Feb", deployments: 6, rollbacks: 0, success: 100 },
  { week: "W1 Mar", deployments: 4, rollbacks: 0, success: 100 },
];

const monitoringData = [
  { time: "0h", accuracy: 91.0, latency: 40, errorRate: 0.3 },
  { time: "4h", accuracy: 91.2, latency: 41, errorRate: 0.3 },
  { time: "8h", accuracy: 90.8, latency: 43, errorRate: 0.4 },
  { time: "12h", accuracy: 91.5, latency: 42, errorRate: 0.3 },
  { time: "16h", accuracy: 91.3, latency: 41, errorRate: 0.2 },
  { time: "18h", accuracy: 91.2, latency: 42, errorRate: 0.3 },
];

type FilterState = {
  environment: string;
  status: string;
  strategy: string;
  search: string;
};

export default function Deployments() {
  const navigate = useNavigate();
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [kpiFilter, setKpiFilter] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    environment: "All",
    status: "All",
    strategy: "All",
    search: "",
  });

  const filteredDeployments = deployments.filter((d) => {
    if (kpiFilter === "Active Deployments" && !(["Monitoring", "Healthy", "Alert"].includes(d.status) && d.validationWindow !== "Complete")) return false;
    if (kpiFilter === "Healthy" && d.status !== "Healthy") return false;
    if (kpiFilter === "Alerts" && d.status !== "Alert") return false;
    if (filters.environment !== "All" && d.environment !== filters.environment) return false;
    if (filters.status !== "All" && d.status !== filters.status) return false;
    if (filters.strategy !== "All" && !d.strategy.toLowerCase().includes(filters.strategy.toLowerCase())) return false;
    if (filters.search && !d.model.toLowerCase().includes(filters.search.toLowerCase()) && !d.id.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const activeCount = deployments.filter((d) => ["Monitoring", "Healthy", "Alert"].includes(d.status) && d.validationWindow !== "Complete").length;
  const healthyCount = deployments.filter((d) => d.status === "Healthy").length;
  const alertCount = deployments.filter((d) => d.status === "Alert").length;

  const statusBadge = (status: string) => {
    switch (status) {
      case "Healthy":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200" style={{ fontWeight: 600 }}><CheckCircle2 className="w-3 h-3" />Healthy</span>;
      case "Monitoring":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] bg-blue-50 text-blue-700 border border-blue-200" style={{ fontWeight: 600 }}><Eye className="w-3 h-3" />Monitoring</span>;
      case "Alert":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] bg-red-50 text-red-700 border border-red-200" style={{ fontWeight: 600 }}><AlertTriangle className="w-3 h-3" />Alert</span>;
      case "Completed":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] bg-gray-100 text-gray-600 border border-gray-200" style={{ fontWeight: 600 }}><CheckCircle2 className="w-3 h-3" />Completed</span>;
      case "Rolled Back":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] bg-amber-50 text-amber-700 border border-amber-200" style={{ fontWeight: 600 }}><RotateCcw className="w-3 h-3" />Rolled Back</span>;
      default:
        return null;
    }
  };

  const triggeredByIcon = (by: string) => {
    switch (by) {
      case "AI Agent": return <Bot className="w-3.5 h-3.5 text-indigo-500" />;
      case "Data Scientist": return <User className="w-3.5 h-3.5 text-blue-500" />;
      case "Scheduled Release": return <Calendar className="w-3.5 h-3.5 text-violet-500" />;
      default: return null;
    }
  };

  const timelineIcon = (icon: string, status: string) => {
    const color = status === "alert" ? "text-red-500" : status === "active" ? "text-blue-500" : "text-emerald-500";
    const bg = status === "alert" ? "bg-red-50" : status === "active" ? "bg-blue-50" : "bg-emerald-50";
    const IconComponent = icon === "bot" ? Bot : icon === "rocket" ? Rocket : icon === "check" ? CheckCircle2 : icon === "eye" ? Eye : icon === "alert" ? AlertTriangle : icon === "calendar" ? Calendar : Activity;
    return (
      <div className={`w-7 h-7 rounded-full ${bg} flex items-center justify-center shrink-0`}>
        <IconComponent className={`w-3.5 h-3.5 ${color}`} />
      </div>
    );
  };

  return (
    <div className="h-full overflow-y-auto p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] text-foreground" style={{ fontWeight: 700 }}>Deployments</h1>
          <p className="text-[13px] text-muted-foreground mt-0.5">
            Monitor active model rollouts, review historical deployments, and manage release safety.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button className="flex items-center gap-2 px-3.5 py-2 border border-border rounded-lg text-[13px] text-foreground hover:bg-accent transition-colors cursor-pointer" style={{ fontWeight: 500 }}>
            <Settings className="w-3.5 h-3.5" />
            Deployment Policies
          </button>
          <button className="flex items-center gap-2 px-3.5 py-2 bg-indigo-600 text-white rounded-lg text-[13px] hover:bg-indigo-700 transition-colors cursor-pointer" style={{ fontWeight: 500 }}>
            <Plus className="w-3.5 h-3.5" />
            New Deployment
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {[
          { label: "Active Deployments", value: activeCount, color: "text-indigo-600", bg: "bg-indigo-50", icon: Rocket, filterable: true },
          { label: "Healthy", value: healthyCount, color: "text-emerald-600", bg: "bg-emerald-50", icon: CheckCircle2, filterable: true },
          { label: "Alerts", value: alertCount, color: "text-red-600", bg: "bg-red-50", icon: AlertTriangle, filterable: true },
          { label: "Avg. Validation", value: "42h", color: "text-blue-600", bg: "bg-blue-50", icon: Clock, filterable: false },
          { label: "Last Deployment", value: "3h ago", color: "text-violet-600", bg: "bg-violet-50", icon: Clock, filterable: false },
        ].map(({ label, value, color, bg, icon: Icon, filterable }) => {
          const isActive = kpiFilter === label;
          return (
          <button
            key={label}
            onClick={() => filterable && setKpiFilter(isActive ? null : label)}
            className={`text-left bg-card rounded-xl p-4 transition-all ${
              filterable ? "cursor-pointer hover:shadow-md" : "cursor-default"
            } ${
              isActive
                ? "ring-2 ring-indigo-500 border border-indigo-300 shadow-md"
                : "border border-border"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] text-muted-foreground" style={{ fontWeight: 500 }}>{label}</span>
              <div className={`w-7 h-7 rounded-lg ${bg} flex items-center justify-center`}>
                <Icon className={`w-3.5 h-3.5 ${color}`} />
              </div>
            </div>
            <p className={`text-[20px] ${color}`} style={{ fontWeight: 700 }}>{value}</p>
            {filterable && (
              <p className="text-[10px] text-muted-foreground/60 mt-1">{isActive ? "Click to clear filter" : "Click to filter"}</p>
            )}
          </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="bg-card border border-border rounded-xl p-3 mb-4 flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-1 min-w-[200px] bg-muted/40 rounded-lg px-3 py-2 border border-border/50">
          <Search className="w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            placeholder="Search deployments, models..."
            className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground/60"
          />
          {filters.search && (
            <button onClick={() => setFilters({ ...filters, search: "" })} className="cursor-pointer">
              <X className="w-3 h-3 text-muted-foreground" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-muted-foreground" />
          <select
            value={filters.environment}
            onChange={(e) => setFilters({ ...filters, environment: e.target.value })}
            className="bg-muted/40 border border-border/50 rounded-lg px-2.5 py-2 text-[12px] text-foreground cursor-pointer focus:outline-none"
          >
            <option value="All">All Environments</option>
            <option value="Production">Production</option>
            <option value="Staging">Staging</option>
          </select>
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="bg-muted/40 border border-border/50 rounded-lg px-2.5 py-2 text-[12px] text-foreground cursor-pointer focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Healthy">Healthy</option>
            <option value="Monitoring">Monitoring</option>
            <option value="Alert">Alert</option>
            <option value="Completed">Completed</option>
            <option value="Rolled Back">Rolled Back</option>
          </select>
          <select
            value={filters.strategy}
            onChange={(e) => setFilters({ ...filters, strategy: e.target.value })}
            className="bg-muted/40 border border-border/50 rounded-lg px-2.5 py-2 text-[12px] text-foreground cursor-pointer focus:outline-none"
          >
            <option value="All">All Strategies</option>
            <option value="Canary">Canary</option>
            <option value="Shadow">Shadow</option>
            <option value="Full">Full Rollout</option>
            <option value="A/B">A/B Test</option>
          </select>
        </div>
      </div>

      {/* Deployment Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden mb-6">
        {/* Table Header */}
        <div className="grid grid-cols-[100px_1fr_130px_100px_120px_110px_120px_130px_80px] gap-2 px-4 py-2.5 bg-muted/30 border-b border-border text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>
          <span>ID</span>
          <span>Model</span>
          <span>Strategy</span>
          <span>Env</span>
          <span>Status</span>
          <span>Validation</span>
          <span>Started</span>
          <span>Triggered By</span>
          <span></span>
        </div>

        {/* Table Rows */}
        {filteredDeployments.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <Search className="w-5 h-5 text-muted-foreground/40 mx-auto mb-2" />
            <p className="text-[13px] text-muted-foreground">No deployments match your filters</p>
          </div>
        ) : (
          filteredDeployments.map((dep) => (
            <div key={dep.id}>
              {/* Row */}
              <button
                onClick={() => setExpandedRow(expandedRow === dep.id ? null : dep.id)}
                className={`w-full grid grid-cols-[100px_1fr_130px_100px_120px_110px_120px_130px_80px] gap-2 px-4 py-3 text-left border-b border-border/50 hover:bg-accent/30 transition-colors cursor-pointer ${
                  expandedRow === dep.id ? "bg-accent/20" : ""
                }`}
              >
                <span className="text-[12px] text-indigo-600" style={{ fontWeight: 600 }}>{dep.id}</span>
                <span className="text-[12px] text-foreground truncate" style={{ fontWeight: 500 }}>{dep.model}</span>
                <span className="text-[11px] text-muted-foreground">{dep.strategy}</span>
                <span className={`text-[11px] ${dep.environment === "Production" ? "text-emerald-600" : "text-blue-600"}`} style={{ fontWeight: 500 }}>{dep.environment}</span>
                <span>{statusBadge(dep.status)}</span>
                <span className="text-[11px] text-muted-foreground">{dep.validationWindow}</span>
                <span className="text-[11px] text-muted-foreground">{dep.startedAt.split(",")[0]}</span>
                <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  {triggeredByIcon(dep.triggeredBy)}
                  {dep.triggeredBy}
                </span>
                <span className="flex items-center justify-end">
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expandedRow === dep.id ? "rotate-180" : ""}`} />
                </span>
              </button>

              {/* Expanded Detail Panel */}
              {expandedRow === dep.id && (
                <div className="px-6 py-5 bg-muted/10 border-b border-border">
                  <div className="grid grid-cols-3 gap-5">
                    {/* Left: Overview + Timeline */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-[12px] text-muted-foreground mb-2" style={{ fontWeight: 600 }}>Deployment Overview</h4>
                        <div className="bg-card border border-border rounded-lg p-3.5 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-muted-foreground">Model</span>
                            <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{dep.model}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-muted-foreground">Environment</span>
                            <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{dep.environment}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-muted-foreground">Strategy</span>
                            <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{dep.strategy}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-muted-foreground">Traffic</span>
                            <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{dep.traffic}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-muted-foreground">Rollback</span>
                            <span className={`text-[12px] ${dep.rollback === "Enabled" ? "text-amber-600" : "text-muted-foreground"}`} style={{ fontWeight: 500 }}>{dep.rollback}</span>
                          </div>
                        </div>
                      </div>

                      {/* Activity Timeline */}
                      <div>
                        <h4 className="text-[12px] text-muted-foreground mb-2" style={{ fontWeight: 600 }}>Activity Timeline</h4>
                        <div className="bg-card border border-border rounded-lg p-3.5">
                          <div className="space-y-3">
                            {dep.timeline.map((event, i) => (
                              <div key={i} className="flex items-start gap-2.5">
                                {timelineIcon(event.icon, event.status)}
                                <div className="flex-1 min-w-0">
                                  <p className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>{event.event}</p>
                                  <p className="text-[10px] text-muted-foreground mt-0.5">{event.time}</p>
                                </div>
                                {event.status === "active" && (
                                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse mt-2 shrink-0" />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Center: Live Metrics */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-[12px] text-muted-foreground mb-2" style={{ fontWeight: 600 }}>Live Monitoring</h4>
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {[
                            { label: "Accuracy", value: `${dep.metrics.accuracy}%`, status: dep.metrics.accuracy >= 85 ? "healthy" : dep.metrics.accuracy >= 80 ? "warning" : "critical" },
                            { label: "Latency (p95)", value: `${dep.metrics.latency}ms`, status: dep.metrics.latency <= 50 ? "healthy" : dep.metrics.latency <= 75 ? "warning" : "critical" },
                            { label: "Error Rate", value: `${dep.metrics.errorRate}%`, status: dep.metrics.errorRate <= 0.5 ? "healthy" : dep.metrics.errorRate <= 1.5 ? "warning" : "critical" },
                            { label: "Drift Score", value: dep.metrics.drift.toFixed(2), status: dep.metrics.drift <= 0.1 ? "healthy" : dep.metrics.drift <= 0.2 ? "warning" : "critical" },
                          ].map(({ label, value, status }) => (
                            <div key={label} className="bg-card border border-border rounded-lg p-3">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[10px] text-muted-foreground" style={{ fontWeight: 500 }}>{label}</span>
                                <span className={`w-2 h-2 rounded-full ${
                                  status === "healthy" ? "bg-emerald-500" : status === "warning" ? "bg-amber-500" : "bg-red-500"
                                }`} />
                              </div>
                              <p className={`text-[16px] ${
                                status === "healthy" ? "text-emerald-600" : status === "warning" ? "text-amber-600" : "text-red-600"
                              }`} style={{ fontWeight: 700 }}>{value}</p>
                            </div>
                          ))}
                        </div>

                        {/* Mini Chart */}
                        <div className="bg-card border border-border rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] text-muted-foreground" style={{ fontWeight: 500 }}>Accuracy Trend</span>
                            <span className="text-[10px] text-emerald-600" style={{ fontWeight: 500 }}>Last 18h</span>
                          </div>
                          <ResponsiveContainer width="100%" height={100}>
                            <AreaChart data={monitoringData.map((d, i) => ({ ...d, key: `${dep.id}-${i}` }))}>
                              <defs>
                                <linearGradient id={`grad-${dep.id}`} x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                              </defs>
                              <CartesianGrid key={`grid-${dep.id}`} strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                              <XAxis key={`xaxis-${dep.id}`} dataKey="time" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                              <YAxis key={`yaxis-${dep.id}`} domain={[89, 93]} tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={30} />
                              <Tooltip key={`tooltip-${dep.id}`} contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e5e7eb" }} />
                              <Area key={`area-${dep.id}`} type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} fill={`url(#grad-${dep.id})`} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>

                    {/* Right: Safety Controls + Actions */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-[12px] text-muted-foreground mb-2" style={{ fontWeight: 600 }}>Safety Controls</h4>
                        <div className="bg-card border border-border rounded-lg p-3.5 space-y-2.5">
                          {[
                            { label: "Auto Rollback", enabled: dep.safetyControls.autoRollback, icon: RotateCcw },
                            { label: "Latency Alerts", enabled: dep.safetyControls.latencyAlerts, icon: AlertTriangle },
                            { label: "Circuit Breaker", enabled: dep.safetyControls.circuitBreaker, icon: Zap },
                            { label: "Manual Override", enabled: dep.safetyControls.manualOverride, icon: Shield },
                          ].map(({ label, enabled, icon: Icon }) => (
                            <div key={label} className="flex items-center gap-2.5">
                              <Icon className={`w-3.5 h-3.5 ${enabled ? "text-amber-500" : "text-muted-foreground/30"}`} />
                              <span className={`text-[12px] flex-1 ${enabled ? "text-foreground" : "text-muted-foreground/50"}`} style={{ fontWeight: 500 }}>{label}</span>
                              <span className={`w-2 h-2 rounded-full ${enabled ? "bg-emerald-500" : "bg-muted-foreground/20"}`} />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2">
                        <button
                          onClick={() => navigate("/deployment-recommendation")}
                          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-indigo-600 text-white rounded-lg text-[12px] hover:bg-indigo-700 transition-colors cursor-pointer"
                          style={{ fontWeight: 500 }}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View Full Details
                        </button>
                        <button className="w-full flex items-center justify-center gap-2 px-3 py-2.5 border border-border rounded-lg text-[12px] text-foreground hover:bg-accent transition-colors cursor-pointer" style={{ fontWeight: 500 }}>
                          <BarChart3 className="w-3.5 h-3.5" />
                          View Metrics
                        </button>
                        {dep.status === "Alert" && (
                          <button className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-red-50 border border-red-200 text-red-700 rounded-lg text-[12px] hover:bg-red-100 transition-colors cursor-pointer" style={{ fontWeight: 500 }}>
                            <RotateCcw className="w-3.5 h-3.5" />
                            Rollback Deployment
                          </button>
                        )}
                      </div>

                      {/* AI Insight */}
                      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Bot className="w-3.5 h-3.5 text-indigo-600" />
                          <span className="text-[11px] text-indigo-700" style={{ fontWeight: 600 }}>AI Insight</span>
                        </div>
                        {dep.status === "Alert" ? (
                          <p className="text-[11px] text-indigo-700 leading-relaxed">
                            Accuracy degradation detected. Recommend investigating feature drift before proceeding. Auto-rollback will trigger if accuracy drops below 80%.
                          </p>
                        ) : dep.status === "Monitoring" ? (
                          <p className="text-[11px] text-indigo-700 leading-relaxed">
                            Metrics are stable during canary phase. Recommend continuing monitoring for the full 48h validation window before expanding traffic.
                          </p>
                        ) : (
                          <p className="text-[11px] text-indigo-700 leading-relaxed">
                            Deployment metrics are within healthy thresholds. No action required.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Deployment Trends */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>Deployment Trends</h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">Weekly deployment volume and success rate</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span className="text-[11px] text-muted-foreground">Deployments</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="text-[11px] text-muted-foreground">Rollbacks</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-[11px] text-muted-foreground">Success %</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={weeklyDeployments}>
            <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis key="xaxis" dataKey="week" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <YAxis key="yaxis-left" yAxisId="left" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={30} />
            <YAxis key="yaxis-right" yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={35} tickFormatter={(v: number) => `${v}%`} />
            <Tooltip key="tooltip" contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e5e7eb" }} />
            <Line key="line-deployments" yAxisId="left" type="monotone" dataKey="deployments" stroke="#6366f1" strokeWidth={2} dot={{ r: 3, fill: "#6366f1" }} />
            <Line key="line-rollbacks" yAxisId="left" type="monotone" dataKey="rollbacks" stroke="#f87171" strokeWidth={2} dot={{ r: 3, fill: "#f87171" }} />
            <Line key="line-success" yAxisId="right" type="monotone" dataKey="success" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: "#10b981" }} strokeDasharray="5 3" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}