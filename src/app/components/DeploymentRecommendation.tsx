import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Rocket,
  ArrowRight,
  Bot,
  Shield,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Server,
  FlaskConical,
  Layers,
  Globe,
  ChevronDown,
  Sparkles,
  Search as SearchIcon,
  Eye,
  PanelRightOpen,
  PanelRightClose,
  Mail,
  MessageSquare,
  Send,
  UserCheck,
  Users,
  X,
  FlaskRound,
  Target,
  BarChart3,
  Percent,
  Building2,
  Star,
  DollarSign,
  Zap,
} from "lucide-react";
import * as Popover from "@radix-ui/react-popover";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import "react-day-picker/dist/style.css";
import { BackendReasoning, deploymentBlocks } from "./BackendReasoning";
import { StakeholderSummary } from "./StakeholderSummary";

export default function DeploymentRecommendation() {
  const navigate = useNavigate();
  const [approved, setApproved] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [scheduled, setScheduled] = useState(false);
  const [deployOpen, setDeployOpen] = useState(false);
  const [selectedEnv, setSelectedEnv] = useState<string | null>(null);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [approvedEnv, setApprovedEnv] = useState("");
  const [approvedTarget, setApprovedTarget] = useState("");
  const [showAuditTrail, setShowAuditTrail] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(false);
  const [approvalRequested, setApprovalRequested] = useState(false);
  const [approvalGateOpen, setApprovalGateOpen] = useState(true);
  const [selectedApprovers, setSelectedApprovers] = useState<Set<string>>(new Set(["SC", "MR", "PP", "JL"]));

  // Risk & Safety Controls toggles
  const [riskControls, setRiskControls] = useState({
    autoRollback: true,
    alertThreshold: true,
    manualOverride: true,
    circuitBreaker: true,
    shadowMode: true,
  });

  // A/B Test modal state
  const [showABTestModal, setShowABTestModal] = useState(false);
  const [pendingABTest, setPendingABTest] = useState<{ stepIndex: number; altIndex: number } | null>(null);
  const [abCustomSplit, setAbCustomSplit] = useState("");
  const [abTestConfig, setAbTestConfig] = useState({
    trafficSplit: "50",
    duration: "7",
    primaryMetric: "accuracy",
    secondaryMetric: "latency",
    hypothesis: "The candidate model trained with updated feature weights and recalibrated on recent behavioral data is expected to improve churn prediction accuracy by approximately 9% over the current production model, when evaluated on equivalent production traffic over a 7-day window, without increasing p95 latency beyond the defined performance threshold.",
    minSampleSize: "10000",
    confidenceLevel: "95",
  });

  const auditEntries = [
    {
      time: "10:02 AM",
      action: "Drift detected in Churn Predictor",
      category: "Monitoring",
      agent: "ModelOps Agent",
      icon: AlertTriangle,
      iconBg: "bg-red-50",
      iconColor: "text-red-600",
      statusColor: "text-green-600",
    },
    {
      time: "10:04 AM",
      action: "Root cause analysis initiated",
      category: "Investigation",
      agent: "ModelOps Agent",
      icon: SearchIcon,
      iconBg: "bg-indigo-50",
      iconColor: "text-indigo-600",
      statusColor: "text-green-600",
    },
    {
      time: "10:10 AM",
      action: "Investigation completed — 3 findings reported",
      category: "Investigation",
      agent: "ModelOps Agent",
      icon: CheckCircle2,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
      statusColor: "text-green-600",
    },
    {
      time: "10:12 AM",
      action: "3 experiment suggestions generated",
      category: "Experiments",
      agent: "ModelOps Agent",
      icon: FlaskConical,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
      statusColor: "text-green-600",
    },
    {
      time: "10:15 AM",
      action: "Experiment 1 accepted by Dr. Sarah Chen",
      category: "Human Decision",
      agent: "Dr. Sarah Chen",
      icon: CheckCircle2,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
      statusColor: "text-green-600",
    },
    {
      time: "10:20 AM",
      action: "Retraining pipeline triggered",
      category: "Execution",
      agent: "ModelOps Agent",
      icon: Rocket,
      iconBg: "bg-indigo-50",
      iconColor: "text-indigo-600",
      statusColor: "text-green-600",
    },
    {
      time: "02:20 PM",
      action: "Canary deployment initiated (10%)",
      category: "Deployment",
      agent: "ModelOps Agent",
      icon: Rocket,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      statusColor: "text-green-600",
    },
    {
      time: "02:20 PM",
      action: "48-hour monitoring window started",
      category: "Monitoring",
      agent: "ModelOps Agent",
      icon: Eye,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      statusColor: "text-amber-600",
    },
  ];

  const strategySteps = [
    {
      step: 1,
      recommended: "Canary Deployment (10%)",
      detail: "Canary deploys to 10% of traffic to validate real-world performance",
      duration: "Immediate",
      alternatives: [
        { label: "Canary Deployment (10%)", detail: "Canary deploys to 10% of traffic to validate real-world performance", duration: "Immediate", isRecommended: true },
        { label: "Canary Deployment (5%)", detail: "Route 5% of production traffic — more conservative approach", duration: "Immediate", isRecommended: false },
        { label: "Canary Deployment (25%)", detail: "Route 25% of production traffic — faster validation", duration: "Immediate", isRecommended: false },
        { label: "Blue-Green Deployment", detail: "Deploy to parallel environment, switch traffic instantly", duration: "Immediate", isRecommended: false },
        { label: "Shadow Deployment", detail: "Mirror traffic to new version without affecting users", duration: "Immediate", isRecommended: false },
        { label: "A/B Test Deployment", detail: "Split traffic evenly between old and new for comparison", duration: "Immediate", isRecommended: false },
      ],
    },
    {
      step: 2,
      recommended: "Monitor for 48 hours",
      detail: "Continuously evaluate accuracy, latency, and drift metrics against baseline",
      duration: "48 hours",
      alternatives: [
        { label: "Monitor for 48 hours", detail: "Standard monitoring window — balanced risk vs speed", duration: "48 hours", isRecommended: true },
        { label: "Monitor for 24 hours", detail: "Shorter window — faster rollout, slightly higher risk", duration: "24 hours", isRecommended: false },
        { label: "Monitor for 72 hours", detail: "Extended window — captures weekly patterns", duration: "72 hours", isRecommended: false },
        { label: "Monitor for 1 week", detail: "Full weekly cycle — maximum confidence before rollout", duration: "7 days", isRecommended: false },
        { label: "Metric gate only (no time)", detail: "Proceed as soon as all metric thresholds are met", duration: "Variable", isRecommended: false },
      ],
    },
    {
      step: 3,
      recommended: "Full rollout after validation",
      detail: "If metrics pass thresholds, automatically expand to 100% of traffic",
      duration: "Automated",
      alternatives: [
        { label: "Full rollout after validation", detail: "Automatically expand to 100% of traffic if metrics pass", duration: "Automated", isRecommended: true },
        { label: "Gradual rollout (10% → 50% → 100%)", detail: "Step up traffic in phases with validation gates", duration: "Phased", isRecommended: false },
        { label: "Manual rollout approval", detail: "Require human approval before expanding beyond canary", duration: "Manual", isRecommended: false },
        { label: "Region-by-region rollout", detail: "Expand one region at a time with per-region validation", duration: "Sequential", isRecommended: false },
      ],
    },
  ];

  const [stepOverrides, setStepOverrides] = useState<Record<number, number>>({});
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  const getStepChoice = (stepIndex: number) => {
    const step = strategySteps[stepIndex];
    const choiceIndex = stepOverrides[stepIndex] ?? 0;
    return step.alternatives[choiceIndex];
  };

  const environments = [
    { id: "test", label: "Test", description: "Internal validation & QA", icon: FlaskConical, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200", ring: "ring-blue-500" },
    { id: "staging", label: "Staging", description: "Pre-production mirror", icon: Layers, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", ring: "ring-amber-500" },
    { id: "production", label: "Production", description: "Live customer traffic", icon: Globe, color: "text-green-600", bg: "bg-green-50", border: "border-green-200", ring: "ring-green-500" },
  ];

  const targets = [
    { id: "all-regions", label: "All Regions", region: "Global deployment", isAll: true },
    { id: "us-east-1", label: "US East (Virginia)", region: "us-east-1", isAll: false },
    { id: "us-west-2", label: "US West (Oregon)", region: "us-west-2", isAll: false },
    { id: "eu-west-1", label: "EU West (Ireland)", region: "eu-west-1", isAll: false },
    { id: "ap-south-1", label: "Asia Pacific (Mumbai)", region: "ap-south-1", isAll: false },
  ];

  return (
    <div className="flex h-full relative">
      <div className="flex-1 p-8 overflow-y-auto">
        <button
          onClick={() => navigate("/experiment-suggestions")}
          className="text-[13px] text-muted-foreground hover:text-foreground transition-colors mb-4 flex items-center gap-1 cursor-pointer"
        >
          ← Back to Experiments
        </button>

        <h1 className="text-foreground mb-1">Deployment Recommendation</h1>
        <p className="text-[14px] text-muted-foreground mb-8">
          AI agent recommends a safe deployment strategy with built-in rollback controls
        </p>

        {!approved && (
        <>
        {/* Summary card */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Rocket className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-[16px] text-foreground">Churn Prevention Agent — Version 3.4</h3>
              <p className="text-[13px] text-muted-foreground">
                Retrained agent with updated features
              </p>
            </div>
            <span className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] bg-green-50 text-green-700 border border-green-200" style={{ fontWeight: 500 }}>
              <CheckCircle2 className="w-3 h-3" />
              Ready to Deploy
            </span>
          </div>

          <div className="grid grid-cols-3 gap-6 p-4 bg-muted/30 rounded-lg">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                <p className="text-[12px] text-muted-foreground">Expected Improvement</p>
              </div>
              <p className="text-[20px] text-green-600" style={{ fontWeight: 600 }}>
                +9%
              </p>
              <p className="text-[12px] text-muted-foreground">accuracy</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                <p className="text-[12px] text-muted-foreground">Validation Period</p>
              </div>
              <p className="text-[20px] text-foreground" style={{ fontWeight: 600 }}>
                48h
              </p>
              <p className="text-[12px] text-muted-foreground">monitoring window</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-3.5 h-3.5 text-muted-foreground" />
                <p className="text-[12px] text-muted-foreground">Risk Assessment</p>
              </div>
              <p className="text-[20px] text-foreground" style={{ fontWeight: 600 }}>
                Low
              </p>
              <p className="text-[12px] text-muted-foreground">with canary strategy</p>
            </div>
          </div>
        </div>

        {/* Deployment strategy */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] text-foreground">Deployment Strategy</h3>
            {Object.keys(stepOverrides).some(k => stepOverrides[Number(k)] !== 0) && (
              <button
                onClick={() => setStepOverrides({})}
                className="text-[11px] text-indigo-600 hover:text-indigo-700 cursor-pointer flex items-center gap-1 transition-colors"
                style={{ fontWeight: 500 }}
              >
                <RotateCcw className="w-3 h-3" />
                Reset to recommended
              </button>
            )}
          </div>
          <div className="space-y-4">
            {strategySteps.map((s, index) => {
              const choice = getStepChoice(index);
              const isOverridden = (stepOverrides[index] ?? 0) !== 0;
              const isDropdownOpen = openDropdown === index;

              return (
                <div key={s.step} className={`flex gap-4 items-start rounded-xl p-3 -mx-3 transition-colors ${isOverridden ? "bg-amber-50/50" : ""}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] shrink-0 ${isOverridden ? "bg-amber-100 text-amber-700" : "bg-indigo-100 text-indigo-700"}`} style={{ fontWeight: 600 }}>
                    {s.step}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <p className="text-[14px] text-foreground truncate" style={{ fontWeight: 500 }}>
                          {choice.label}
                        </p>
                        {choice.isRecommended && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-indigo-50 text-indigo-600 border border-indigo-200 shrink-0" style={{ fontWeight: 600 }}>
                            <Sparkles className="w-2.5 h-2.5" />
                            Recommended
                          </span>
                        )}
                        {isOverridden && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-amber-50 text-amber-700 border border-amber-200 shrink-0" style={{ fontWeight: 600 }}>
                            Modified
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[12px] text-muted-foreground">{choice.duration}</span>
                        <div className="relative">
                          <button
                            onClick={() => setOpenDropdown(isDropdownOpen ? null : index)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent hover:border-border transition-all cursor-pointer"
                            style={{ fontWeight: 500 }}
                          >
                            Change
                            <ChevronDown className={`w-3 h-3 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                          </button>

                          {isDropdownOpen && (
                            <>
                              <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />
                              <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-xl shadow-xl z-50 w-[340px] py-1.5 overflow-hidden">
                                <p className="px-3 py-1.5 text-[10px] text-muted-foreground" style={{ fontWeight: 600 }}>
                                  STEP {s.step} ALTERNATIVES
                                </p>
                                {s.alternatives.map((alt, altIndex) => {
                                  const isActive = (stepOverrides[index] ?? 0) === altIndex;
                                  return (
                                    <button
                                      key={altIndex}
                                      onClick={() => {
                                        if (alt.label === "A/B Test Deployment") {
                                          setPendingABTest({ stepIndex: index, altIndex });
                                          setShowABTestModal(true);
                                          setOpenDropdown(null);
                                        } else {
                                          setStepOverrides({ ...stepOverrides, [index]: altIndex });
                                          setOpenDropdown(null);
                                        }
                                      }}
                                      className={`w-full flex items-start gap-3 px-3 py-2.5 text-left transition-colors cursor-pointer ${
                                        isActive ? "bg-indigo-50" : "hover:bg-muted/60"
                                      }`}
                                    >
                                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                                        isActive ? "border-indigo-600" : "border-border"
                                      }`}>
                                        {isActive && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-1.5">
                                          <p className={`text-[13px] ${isActive ? "text-indigo-700" : "text-foreground"}`} style={{ fontWeight: 500 }}>
                                            {alt.label}
                                          </p>
                                          {alt.isRecommended && (
                                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] bg-indigo-100 text-indigo-600" style={{ fontWeight: 600 }}>
                                              <Sparkles className="w-2 h-2" />
                                              AI pick
                                            </span>
                                          )}
                                        </div>
                                        <p className="text-[11px] text-muted-foreground mt-0.5">{alt.detail}</p>
                                      </div>
                                      <span className="text-[11px] text-muted-foreground shrink-0 mt-0.5">{alt.duration}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-[13px] text-muted-foreground mt-0.5">{choice.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Risk controls */}
        <div className="bg-card border border-border rounded-xl p-5 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                <Shield className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <h3 className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>Risk & Safety Controls</h3>
                <p className="text-[11px] text-muted-foreground">Toggle safeguards on or off before deployment</p>
              </div>
            </div>
            <div className={`px-2.5 py-1 rounded-full text-[11px] ${
              Object.values(riskControls).every(Boolean)
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-amber-50 text-amber-700 border border-amber-200"
            }`} style={{ fontWeight: 600 }}>
              {Object.values(riskControls).filter(Boolean).length}/5 Active
            </div>
          </div>

          <div className="space-y-2">
            {([
              { key: "autoRollback" as const, icon: RotateCcw, title: "Automatic Rollback", desc: "Revert if accuracy < 80%" },
              { key: "alertThreshold" as const, icon: AlertTriangle, title: "Latency Alerts", desc: "Alert if p95 latency rises > 15%" },
              { key: "circuitBreaker" as const, icon: Zap, title: "Circuit Breaker", desc: "Halt traffic if error rate > 5%" },
              { key: "manualOverride" as const, icon: Shield, title: "Manual Override", desc: "Allow operator intervention anytime" },
              { key: "shadowMode" as const, icon: Eye, title: "Shadow Mode", desc: "Validate in shadow before going live" },
            ]).map(({ key, icon: Icon, title, desc }) => {
              const enabled = riskControls[key];
              return (
                <div
                  key={key}
                  className={`flex items-center gap-3 rounded-lg px-3.5 py-3 transition-all ${
                    enabled ? "bg-muted/40" : "bg-muted/15"
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${enabled ? "text-amber-500" : "text-muted-foreground/40"}`} />
                  <div className="flex-1 min-w-0">
                    <span className={`text-[13px] ${enabled ? "text-foreground" : "text-muted-foreground"}`} style={{ fontWeight: 500 }}>{title}</span>
                    <span className={`text-[11px] ml-2 ${enabled ? "text-muted-foreground" : "text-muted-foreground/50"}`}>{desc}</span>
                  </div>
                  <button
                    onClick={() => setRiskControls(prev => ({ ...prev, [key]: !prev[key] }))}
                    className={`relative shrink-0 w-9 h-5 rounded-full transition-colors duration-200 cursor-pointer ${
                      enabled ? "bg-amber-500" : "bg-muted-foreground/20"
                    }`}
                    aria-label={`Toggle ${title}`}
                  >
                    <span
                      className={`absolute top-[2px] w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-200 ${
                        enabled ? "left-[18px]" : "left-[2px]"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {Object.values(riskControls).some(v => !v) && (
            <div className="flex items-center gap-2 mt-3 px-3 py-2 bg-red-50 border border-red-200 rounded-lg">
              <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <p className="text-[11px] text-red-600" style={{ fontWeight: 500 }}>
                {Object.values(riskControls).filter(v => !v).length} safeguard{Object.values(riskControls).filter(v => !v).length > 1 ? "s" : ""} disabled — reduced protection during deployment
              </p>
              <button
                onClick={() => setRiskControls({ autoRollback: true, alertThreshold: true, manualOverride: true, circuitBreaker: true, shadowMode: true })}
                className="ml-auto text-[11px] text-red-600 hover:text-red-800 underline cursor-pointer shrink-0"
                style={{ fontWeight: 500 }}
              >
                Re-enable all
              </button>
            </div>
          )}
        </div>
        </>
        )}

        {/* Release Readiness Checks (Governance Layer) */}
        {!approved && (
          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                <Shield className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-[15px] text-foreground">Release Readiness Validation</h3>
                <p className="text-[12px] text-muted-foreground">Pre-deployment governance checks</p>
              </div>
              <span className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200" style={{ fontWeight: 500 }}>
                <CheckCircle2 className="w-3 h-3" />
                All Passed
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {[
                "Model accuracy above production threshold",
                "Data schema validated",
                "Feature pipeline synced",
                "Security permissions verified",
                "Monitoring alerts configured",
                "Stakeholder summary generated",
              ].map((check, i) => (
                <div key={i} className="flex items-center gap-2.5 py-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-[13px] text-foreground">{check}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-border flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span className="text-[12px] text-muted-foreground">
                <span className="text-indigo-600" style={{ fontWeight: 500 }}>AI Assistant</span> has validated release checklist
              </span>
            </div>
          </div>
        )}

        {/* Approval Gate */}
        {!approved && (
          <div className="bg-card border border-border rounded-xl overflow-hidden mb-8">
            <button
              onClick={() => setApprovalGateOpen(!approvalGateOpen)}
              className="w-full px-6 py-4 border-b border-border bg-muted/20 cursor-pointer hover:bg-muted/30 transition-colors text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
                    <UserCheck className="w-4 h-4 text-violet-600" />
                  </div>
                  <div>
                    <h3 className="text-[15px] text-foreground">Approval Gate</h3>
                    <p className="text-[12px] text-muted-foreground">Required sign-offs before production deployment</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {approvalRequested ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] bg-amber-50 text-amber-700 border border-amber-200" style={{ fontWeight: 500 }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      Awaiting Approvals
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] bg-muted text-muted-foreground border border-border" style={{ fontWeight: 500 }}>
                      <Users className="w-3 h-3" />
                      {selectedApprovers.size} selected
                    </span>
                  )}
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${approvalGateOpen ? "rotate-180" : ""}`} />
                </div>
              </div>
            </button>

            {approvalGateOpen && (
            <div className="p-6">
              {/* Approval hierarchy */}
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] text-muted-foreground" style={{ fontWeight: 600 }}>APPROVAL HIERARCHY</p>
                {!approvalRequested && (
                  <button
                    onClick={() => {
                      const allInitials = ["SC", "MR", "PP", "JL"];
                      if (selectedApprovers.size === allInitials.length) {
                        setSelectedApprovers(new Set());
                      } else {
                        setSelectedApprovers(new Set(allInitials));
                      }
                    }}
                    className="text-[11px] text-violet-600 hover:text-violet-700 transition-colors cursor-pointer"
                    style={{ fontWeight: 500 }}
                  >
                    {selectedApprovers.size === 4 ? "Deselect All" : "Select All"}
                  </button>
                )}
              </div>
              <div className="relative">
                {/* Connector line */}
                <div className="absolute left-[17px] top-5 bottom-5 w-px bg-border" />
                <div className="space-y-0">
                  {[
                    { name: "Dr. Sarah Chen", role: "Data Scientist", email: "s.chen@company.com", level: "L1 — Technical Owner", initials: "SC", bg: "bg-indigo-100", color: "text-indigo-700", required: true },
                    { name: "Marcus Rodriguez", role: "Engineering Manager", email: "m.rodriguez@company.com", level: "L2 — Engineering", initials: "MR", bg: "bg-blue-100", color: "text-blue-700", required: true },
                    { name: "Priya Patel", role: "Product Manager", email: "p.patel@company.com", level: "L3 — Product", initials: "PP", bg: "bg-violet-100", color: "text-violet-700", required: true },
                    { name: "James Liu", role: "VP of Engineering", email: "j.liu@company.com", level: "L4 — Executive Sponsor", initials: "JL", bg: "bg-emerald-100", color: "text-emerald-700", required: false },
                  ].map((approver) => {
                    const isSelected = selectedApprovers.has(approver.initials);
                    return (
                    <div key={approver.name} className="relative flex items-start gap-3.5 pb-5 last:pb-0">
                      <div className={`relative z-10 w-[35px] h-[35px] rounded-full ${approver.bg} flex items-center justify-center shrink-0 border-2 border-white`}>
                        <span className={`text-[11px] ${approver.color}`} style={{ fontWeight: 700 }}>{approver.initials}</span>
                      </div>
                      <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <p className="text-[13px] text-foreground truncate" style={{ fontWeight: 500 }}>{approver.name}</p>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0" style={{ fontWeight: 500 }}>{approver.level}</span>
                            {approver.required && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-200 shrink-0" style={{ fontWeight: 600 }}>REQUIRED</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {approvalRequested ? (
                              isSelected ? (
                                <span className="inline-flex items-center gap-1 text-[11px] text-amber-600" style={{ fontWeight: 500 }}>
                                  <Clock className="w-3 h-3" />
                                  Pending
                                </span>
                              ) : (
                                <span className="text-[11px] text-muted-foreground">Skipped</span>
                              )
                            ) : (
                              <button
                                onClick={() => {
                                  const next = new Set(selectedApprovers);
                                  if (next.has(approver.initials)) {
                                    next.delete(approver.initials);
                                  } else {
                                    next.add(approver.initials);
                                  }
                                  setSelectedApprovers(next);
                                }}
                                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                                  isSelected
                                    ? "bg-violet-600 border-violet-600"
                                    : "border-border hover:border-violet-400"
                                }`}
                              >
                                {isSelected && (
                                  <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none"><path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                )}
                              </button>
                            )}
                          </div>
                        </div>
                        <p className="text-[12px] text-muted-foreground mt-0.5">{approver.role}</p>
                        {approvalRequested && isSelected && (
                          <div className="flex items-center gap-3 mt-1.5">
                            <span className="inline-flex items-center gap-1 text-[10px] text-green-600" style={{ fontWeight: 500 }}>
                              <Mail className="w-2.5 h-2.5" />
                              Email sent
                            </span>
                            <span className="inline-flex items-center gap-1 text-[10px] text-green-600" style={{ fontWeight: 500 }}>
                              <MessageSquare className="w-2.5 h-2.5" />
                              Slack notified
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    );
                  })}
                </div>
              </div>

              {/* Notification summary after request */}
              {approvalRequested && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1.5">
                        <Mail className="w-3.5 h-3.5 text-blue-600" />
                        <span className="text-[12px] text-blue-800" style={{ fontWeight: 600 }}>Email Notifications</span>
                      </div>
                      <p className="text-[11px] text-blue-700">Approval request emails sent to {selectedApprovers.size} stakeholder{selectedApprovers.size !== 1 ? "s" : ""} with deployment summary and one-click approve link.</p>
                      <p className="text-[10px] text-blue-500 mt-1.5" style={{ fontWeight: 500 }}>Sent at 2:22 PM today</p>
                    </div>
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-purple-600" />
                        <span className="text-[12px] text-purple-800" style={{ fontWeight: 600 }}>Slack Notifications</span>
                      </div>
                      <p className="text-[11px] text-purple-700">Automated messages posted to #mlops-deployments and individual DMs with approval thread link.</p>
                      <p className="text-[10px] text-purple-500 mt-1.5" style={{ fontWeight: 500 }}>Posted at 2:22 PM today</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5">
                    <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <p className="text-[12px] text-amber-800">
                      <span style={{ fontWeight: 500 }}>Estimated response time:</span> {selectedApprovers.size > 1 ? `${selectedApprovers.size - 1} of ${selectedApprovers.size}` : "1 of 1"} approvers typically respond within 2 hours. Escalation triggers automatically after 24 hours of inactivity.
                    </p>
                  </div>
                </div>
              )}

              {/* Request Approval button */}
              {!approvalRequested && (
                <div className="mt-5 pt-4 border-t border-border">
                  <button
                    onClick={() => setApprovalRequested(true)}
                    disabled={selectedApprovers.size === 0}
                    className="w-full bg-violet-600 text-white rounded-xl px-5 py-3 text-[14px] hover:bg-violet-700 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    {selectedApprovers.size === 0
                      ? "Select Stakeholders to Request Approval"
                      : selectedApprovers.size === 4
                        ? "Request Approval from All Stakeholders"
                        : `Request Approval from ${selectedApprovers.size} Stakeholder${selectedApprovers.size !== 1 ? "s" : ""}`}
                  </button>
                  <p className="text-[11px] text-muted-foreground text-center mt-2">
                    {selectedApprovers.size === 0
                      ? "Check the boxes above to select approvers"
                      : "This will send email and Slack notifications to selected approvers"}
                  </p>
                </div>
              )}
            </div>
            )}
          </div>
        )}

        {/* Action buttons */}
        {!approved ? (
          <div className="flex items-center gap-3">
            <Popover.Root open={deployOpen} onOpenChange={setDeployOpen}>
              <Popover.Trigger asChild>
                <button
                  className="bg-indigo-600 text-white rounded-xl px-6 py-3 text-[14px] hover:bg-indigo-700 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Approve Deployment
                </button>
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content
                  align="start"
                  sideOffset={8}
                  className="z-50 bg-card border border-border rounded-xl shadow-xl p-5 w-[370px]"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Server className="w-4 h-4 text-indigo-600" />
                    <p className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>
                      Where do you want to deploy?
                    </p>
                  </div>

                  {/* Environment selection */}
                  <label className="text-[12px] text-muted-foreground mb-2 block" style={{ fontWeight: 500 }}>
                    Environment
                  </label>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {environments.map((env) => {
                      const Icon = env.icon;
                      const isSelected = selectedEnv === env.id;
                      return (
                        <button
                          key={env.id}
                          onClick={() => setSelectedEnv(env.id)}
                          className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border transition-all cursor-pointer ${
                            isSelected
                              ? `${env.bg} ${env.border} ring-2 ${env.ring}`
                              : "bg-muted/40 border-border hover:bg-muted"
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isSelected ? env.color : "text-muted-foreground"}`} />
                          <span className={`text-[12px] ${isSelected ? "text-foreground" : "text-muted-foreground"}`} style={{ fontWeight: 500 }}>
                            {env.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedEnv && (
                    <div className={`text-[11px] px-3 py-2 rounded-lg mb-4 ${
                      environments.find(e => e.id === selectedEnv)?.bg
                    } ${environments.find(e => e.id === selectedEnv)?.border} border`}>
                      <span className="text-foreground" style={{ fontWeight: 500 }}>
                        {environments.find(e => e.id === selectedEnv)?.label}:
                      </span>{" "}
                      <span className="text-muted-foreground">
                        {environments.find(e => e.id === selectedEnv)?.description}
                      </span>
                      {selectedEnv === "production" && (
                        <div className="flex items-center gap-1 mt-1.5 text-amber-700">
                          <AlertTriangle className="w-3 h-3" />
                          <span style={{ fontWeight: 500 }}>Canary strategy will be applied</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Target / Region selection */}
                  <label className="text-[12px] text-muted-foreground mb-2 block" style={{ fontWeight: 500 }}>
                    Deployment Target
                  </label>
                  <div className="space-y-1.5 mb-4">
                    {targets.map((t) => {
                      const isSelected = selectedTarget === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => setSelectedTarget(t.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all cursor-pointer text-left ${
                            t.isAll
                              ? isSelected
                                ? "bg-violet-50 border-violet-300 ring-2 ring-violet-500"
                                : "bg-violet-50/40 border-violet-200 hover:bg-violet-50"
                              : isSelected
                                ? "bg-indigo-50 border-indigo-200 ring-2 ring-indigo-500"
                                : "bg-muted/30 border-border hover:bg-muted/60"
                          }`}
                        >
                          {t.isAll ? (
                            <Globe className={`w-3.5 h-3.5 ${isSelected ? "text-violet-600" : "text-violet-400"}`} />
                          ) : (
                            <Server className={`w-3.5 h-3.5 ${isSelected ? "text-indigo-600" : "text-muted-foreground"}`} />
                          )}
                          <div className="flex-1">
                            <p className={`text-[13px] ${isSelected ? "text-foreground" : "text-muted-foreground"}`} style={{ fontWeight: 500 }}>
                              {t.label}
                            </p>
                            <p className="text-[11px] text-muted-foreground">{t.region}</p>
                          </div>
                          {isSelected && <CheckCircle2 className={`w-4 h-4 ${t.isAll ? "text-violet-600" : "text-indigo-600"}`} />}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    disabled={!selectedEnv || !selectedTarget}
                    onClick={() => {
                      setApprovedEnv(environments.find(e => e.id === selectedEnv)?.label || "");
                      setApprovedTarget(targets.find(t => t.id === selectedTarget)?.label || "");
                      setApproved(true);
                      setDeployOpen(false);
                      setShowAuditTrail(true);
                    }}
                    className="w-full bg-indigo-600 text-white rounded-lg px-4 py-2.5 text-[13px] hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Rocket className="w-3.5 h-3.5" />
                    {selectedEnv && selectedTarget
                      ? `Deploy to ${environments.find(e => e.id === selectedEnv)?.label}`
                      : "Select environment & target"}
                  </button>
                  <Popover.Arrow className="fill-border" />
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>
            <Popover.Root open={calendarOpen} onOpenChange={setCalendarOpen}>
              <Popover.Trigger asChild>
                <button className="bg-muted text-foreground rounded-xl px-6 py-3 text-[14px] hover:bg-accent transition-colors flex items-center gap-2 cursor-pointer">
                  <Calendar className="w-4 h-4" />
                  {scheduled && selectedDate
                    ? `Scheduled: ${format(selectedDate, "MMM d, yyyy")} at ${selectedTime}`
                    : "Schedule Deployment"}
                </button>
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content
                  align="start"
                  sideOffset={8}
                  className="z-50 bg-card border border-border rounded-xl shadow-xl p-4 w-[320px]"
                >
                  <p className="text-[13px] text-foreground mb-3" style={{ fontWeight: 600 }}>
                    Schedule Deployment
                  </p>
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={{ before: new Date() }}
                    showOutsideDays
                    classNames={{
                      months: "flex flex-col",
                      month: "space-y-3",
                      caption: "flex justify-between items-center px-1",
                      caption_label: "text-[13px] text-foreground",
                      nav: "flex items-center gap-1",
                      nav_button:
                        "h-7 w-7 bg-transparent hover:bg-muted rounded-md flex items-center justify-center cursor-pointer text-muted-foreground hover:text-foreground transition-colors",
                      nav_button_previous: "",
                      nav_button_next: "",
                      table: "w-full border-collapse",
                      head_row: "flex",
                      head_cell:
                        "text-muted-foreground rounded-md w-9 text-[11px] text-center",
                      row: "flex w-full mt-1",
                      cell: "text-center text-[13px] p-0 relative",
                      day: "h-8 w-9 rounded-md hover:bg-muted transition-colors cursor-pointer flex items-center justify-center text-foreground",
                      day_selected:
                        "!bg-indigo-600 !text-white hover:!bg-indigo-700",
                      day_today: "bg-muted/60 text-foreground",
                      day_outside: "text-muted-foreground/40",
                      day_disabled: "text-muted-foreground/30 cursor-not-allowed hover:bg-transparent",
                    }}
                    components={{
                      IconLeft: () => <ChevronLeft className="w-4 h-4" />,
                      IconRight: () => <ChevronRight className="w-4 h-4" />,
                    }}
                  />
                  <div className="mt-3 pt-3 border-t border-border">
                    <label className="text-[12px] text-muted-foreground mb-1.5 block">
                      Deployment Time
                    </label>
                    <div className="flex items-center gap-2">
                      <select
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        className="flex-1 bg-muted border border-border rounded-lg px-3 py-2 text-[13px] text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {Array.from({ length: 24 }, (_, h) =>
                          ["00", "30"].map((m) => {
                            const time = `${String(h).padStart(2, "0")}:${m}`;
                            return (
                              <option key={time} value={time}>
                                {time}
                              </option>
                            );
                          })
                        )}
                      </select>
                      <span className="text-[12px] text-muted-foreground">UTC</span>
                    </div>
                  </div>
                  <button
                    disabled={!selectedDate}
                    onClick={() => {
                      setScheduled(true);
                      setCalendarOpen(false);
                    }}
                    className="mt-4 w-full bg-indigo-600 text-white rounded-lg px-4 py-2.5 text-[13px] hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    {selectedDate
                      ? `Schedule for ${format(selectedDate, "MMM d")} at ${selectedTime}`
                      : "Select a date"}
                  </button>
                  <Popover.Arrow className="fill-border" />
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>
          </div>
        ) : (
          <div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-[14px] text-green-800" style={{ fontWeight: 500 }}>
                    Deployment Approved
                  </p>
                  <p className="text-[13px] text-green-700">
                    {approvedEnv && approvedTarget
                      ? `Deploying to ${approvedEnv} → ${approvedTarget}. Monitoring begins now.`
                      : "Canary deployment initiated. Monitoring begins now."}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAuditTrail(!showAuditTrail)}
                className="bg-green-600 text-white rounded-lg px-4 py-2 text-[13px] hover:bg-green-700 transition-colors flex items-center gap-2 cursor-pointer"
              >
                {showAuditTrail ? "Hide" : "View"} Audit Trail
                {showAuditTrail ? (
                  <ChevronDown className="w-3.5 h-3.5 rotate-180 transition-transform" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 transition-transform" />
                )}
              </button>
            </div>

            {/* Expandable inline audit trail */}
            {showAuditTrail && (
              <div className="mt-4 bg-card border border-border rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-border bg-muted/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-600" />
                    <h3 className="text-[14px] text-foreground" style={{ fontWeight: 600 }}>
                      Activity Log
                    </h3>
                    <span className="text-[11px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      {auditEntries.length} events
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground">Mar 4, 2026</span>
                </div>
                {/* Progress bar */}
                {(() => {
                  const completed = auditEntries.filter(e => e.statusColor === "text-green-600").length;
                  const total = auditEntries.length;
                  const pct = Math.round((completed / total) * 100);
                  return (
                    <div className="px-5 py-3 border-b border-border bg-muted/10">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>
                          Pipeline Progress
                        </span>
                        <span className="text-[12px] text-muted-foreground">
                          <span className="text-foreground" style={{ fontWeight: 600 }}>{completed}</span>/{total} steps completed
                        </span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${pct}%`,
                            background: pct === 100
                              ? "linear-gradient(90deg, #16a34a, #22c55e)"
                              : "linear-gradient(90deg, #4f46e5, #818cf8)",
                          }}
                        />
                      </div>
                    </div>
                  );
                })()}
                <div className="p-4">
                  <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-[15px] top-3 bottom-3 w-px bg-border" />
                    <div className="space-y-0">
                      {auditEntries.map((entry, index) => {
                        const Icon = entry.icon;
                        const isLast = index === auditEntries.length - 1;
                        return (
                          <div key={index} className="relative flex gap-3.5 pb-4 last:pb-0">
                            <div className={`relative z-10 w-[31px] h-[31px] rounded-full flex items-center justify-center shrink-0 border-2 border-white ${entry.iconBg}`}>
                              <Icon className={`w-3.5 h-3.5 ${entry.iconColor}`} />
                            </div>
                            <div className="flex-1 min-w-0 pt-0.5">
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-[13px] text-foreground truncate" style={{ fontWeight: 500 }}>
                                  {entry.action}
                                </p>
                                <span className="text-[11px] text-muted-foreground shrink-0">{entry.time}</span>
                              </div>
                              <div className="flex items-center gap-3 mt-0.5">
                                <span className={`text-[11px] px-1.5 py-0.5 rounded ${
                                  entry.category === "Human Decision"
                                    ? "bg-violet-50 text-violet-600 border border-violet-200"
                                    : "bg-muted text-muted-foreground"
                                }`} style={{ fontWeight: 500 }}>
                                  {entry.category}
                                </span>
                                <span className="text-[11px] text-muted-foreground">
                                  {entry.agent}
                                </span>
                                {isLast ? (
                                  <span className="text-[11px] text-amber-600 flex items-center gap-1" style={{ fontWeight: 500 }}>
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                                    In Progress
                                  </span>
                                ) : (
                                  <span className={`text-[11px] ${entry.statusColor}`} style={{ fontWeight: 500 }}>
                                    Completed
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                    <button
                      onClick={() => navigate("/audit-trail")}
                      className="text-[12px] text-indigo-600 hover:text-indigo-700 transition-colors flex items-center gap-1 cursor-pointer"
                      style={{ fontWeight: 500 }}
                    >
                      View Full Audit Trail
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    <span className="text-[11px] text-muted-foreground">
                      {auditEntries.filter(e => e.statusColor === "text-green-600").length}/{auditEntries.length} steps completed
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Stakeholder Summary — appears after deployment approval */}
        {approved && (
          <div className="mt-8">
            <StakeholderSummary />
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
            <h3 className="text-[15px]">Agent Recommendation</h3>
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
            I recommend a{" "}
            <span style={{ fontWeight: 600 }}>canary deployment at 10%</span> with a 48-hour
            monitoring window. This minimizes risk while allowing us to validate the improvement
            in production.
          </p>
        </div>

        <div className="space-y-3 mb-4">
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
              Reversibility
            </p>
            <p className="text-[12px] text-foreground leading-relaxed">
              One-click rollback to Version 3.2 available throughout the deployment process.
            </p>
          </div>
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-[12px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>
              Auditability
            </p>
            <p className="text-[12px] text-foreground leading-relaxed">
              Full deployment log with timestamps, decisions, and approver identity recorded.
            </p>
          </div>
        </div>

        <div className="p-3 bg-muted/40 rounded-lg">
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            <span style={{ fontWeight: 500 }}>Human Control:</span> Deployment requires explicit
            approval. The agent cannot deploy without your authorization.
          </p>
        </div>

        <BackendReasoning
          title="Deployment Pipeline"
          blocks={deploymentBlocks}
        />
      </div>
      )}

      {/* A/B Test Configuration Modal */}
      {showABTestModal && (
        <>
          <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setShowABTestModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl shadow-2xl w-[520px] max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              {/* Header */}
              <div className="px-6 py-4 border-b border-border bg-muted/20 flex items-center justify-between rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <FlaskRound className="w-4.5 h-4.5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-[16px] text-foreground" style={{ fontWeight: 600 }}>Configure A/B Test</h3>
                    <p className="text-[12px] text-muted-foreground">Set parameters before deploying the A/B test</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowABTestModal(false)}
                  className="p-1.5 rounded-lg hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Enterprise Context */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted/30 border border-border rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-3.5 h-3.5 text-indigo-600" />
                      <span className="text-[11px] text-muted-foreground" style={{ fontWeight: 500 }}>Experiment Owner</span>
                    </div>
                    <p className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>Data Science – Churn Team</p>
                  </div>
                  <div className="bg-muted/30 border border-border rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                      <span className="text-[11px] text-muted-foreground" style={{ fontWeight: 500 }}>Environment</span>
                    </div>
                    <p className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>Production Traffic (Controlled Experiment)</p>
                  </div>
                </div>

                {/* Traffic Split */}
                <div>
                  <label className="flex items-center gap-2 text-[13px] text-foreground mb-2" style={{ fontWeight: 500 }}>
                    <Percent className="w-3.5 h-3.5 text-indigo-600" />
                    Traffic Split
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { val: "25", label: "Conservative rollout", recommended: false },
                      { val: "50", label: "Balanced test", recommended: true },
                      { val: "75", label: "Aggressive rollout", recommended: false },
                    ].map(({ val, label, recommended }) => {
                      const isActive = abTestConfig.trafficSplit === val && abCustomSplit === "";
                      return (
                        <button
                          key={val}
                          onClick={() => {
                            setAbTestConfig({ ...abTestConfig, trafficSplit: val });
                            setAbCustomSplit("");
                          }}
                          className={`relative px-3 py-2.5 rounded-lg border text-[13px] transition-all cursor-pointer ${
                            isActive
                              ? "bg-indigo-50 border-indigo-300 text-indigo-700 ring-2 ring-indigo-500"
                              : "bg-muted/30 border-border text-muted-foreground hover:bg-muted"
                          }`}
                          style={{ fontWeight: 500 }}
                        >
                          <span className="block">{val}% / {100 - Number(val)}%</span>
                          <span className={`block text-[9px] mt-0.5 ${isActive ? "text-indigo-500" : "text-muted-foreground/70"}`} style={{ fontWeight: recommended ? 600 : 400 }}>
                            {recommended && <span className="inline-flex items-center gap-0.5"><Sparkles className="w-2 h-2 inline" /> </span>}
                            {label}
                          </span>
                        </button>
                      );
                    })}
                    {/* Custom split */}
                    <div
                      className={`relative rounded-lg border text-[13px] transition-all ${
                        abCustomSplit !== ""
                          ? "bg-indigo-50 border-indigo-300 ring-2 ring-indigo-500"
                          : "bg-muted/30 border-border hover:bg-muted"
                      }`}
                    >
                      <div className="flex items-center h-full px-2 py-2">
                        <input
                          type="number"
                          min="1"
                          max="99"
                          value={abCustomSplit}
                          placeholder="Custom"
                          onChange={(e) => {
                            const v = e.target.value;
                            if (v === "" || (Number(v) >= 1 && Number(v) <= 99)) {
                              setAbCustomSplit(v);
                              if (v !== "") {
                                setAbTestConfig({ ...abTestConfig, trafficSplit: v });
                              }
                            }
                          }}
                          className={`w-full bg-transparent text-center text-[13px] focus:outline-none ${
                            abCustomSplit !== "" ? "text-indigo-700" : "text-muted-foreground placeholder:text-muted-foreground/50"
                          }`}
                          style={{ fontWeight: 500 }}
                        />
                        {abCustomSplit !== "" && (
                          <span className="text-[11px] text-indigo-500 shrink-0" style={{ fontWeight: 500 }}>%</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1.5">
                    {abTestConfig.trafficSplit}% → Candidate Model (Experiment) • {100 - Number(abTestConfig.trafficSplit)}% → Current Production Model
                  </p>
                  {abTestConfig.trafficSplit === "50" && abCustomSplit === "" && (
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <Star className="w-3 h-3 text-amber-500" />
                      <span className="text-[10px] text-amber-700" style={{ fontWeight: 500 }}>Recommended by AI agent based on expected model variance</span>
                    </div>
                  )}
                </div>

                {/* Duration & Sample Size */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-[13px] text-foreground mb-2" style={{ fontWeight: 500 }}>
                      <Clock className="w-3.5 h-3.5 text-indigo-600" />
                      Test Duration
                    </label>
                    <select
                      value={abTestConfig.duration}
                      onChange={(e) => setAbTestConfig({ ...abTestConfig, duration: e.target.value })}
                      className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2.5 text-[13px] text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="3">3 days</option>
                      <option value="7">7 days</option>
                      <option value="14">14 days</option>
                      <option value="21">21 days</option>
                      <option value="30">30 days</option>
                    </select>
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-[13px] text-foreground mb-2" style={{ fontWeight: 500 }}>
                      <Users className="w-3.5 h-3.5 text-indigo-600" />
                      Min. Sample Size
                    </label>
                    <select
                      value={abTestConfig.minSampleSize}
                      onChange={(e) => setAbTestConfig({ ...abTestConfig, minSampleSize: e.target.value })}
                      className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2.5 text-[13px] text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="1000">1,000 predictions</option>
                      <option value="5000">5,000 predictions</option>
                      <option value="10000">10,000 predictions</option>
                      <option value="50000">50,000 predictions</option>
                      <option value="100000">100,000 predictions</option>
                    </select>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-[13px] text-foreground mb-2" style={{ fontWeight: 500 }}>
                      <Target className="w-3.5 h-3.5 text-indigo-600" />
                      Primary Metric
                    </label>
                    <select
                      value={abTestConfig.primaryMetric}
                      onChange={(e) => setAbTestConfig({ ...abTestConfig, primaryMetric: e.target.value })}
                      className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2.5 text-[13px] text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="accuracy">Accuracy</option>
                      <option value="precision">Precision</option>
                      <option value="recall">Recall</option>
                      <option value="f1_score">F1 Score</option>
                      <option value="auc_roc">AUC-ROC</option>
                      <option value="churn_rate">Churn Rate</option>
                    </select>
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-[13px] text-foreground mb-2" style={{ fontWeight: 500 }}>
                      <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
                      Secondary Metric
                    </label>
                    <select
                      value={abTestConfig.secondaryMetric}
                      onChange={(e) => setAbTestConfig({ ...abTestConfig, secondaryMetric: e.target.value })}
                      className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2.5 text-[13px] text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="latency">Latency (p95)</option>
                      <option value="throughput">Throughput</option>
                      <option value="error_rate">Error Rate</option>
                      <option value="revenue_impact">Revenue Impact</option>
                      <option value="false_positive">False Positive Rate</option>
                    </select>
                  </div>
                </div>

                {/* Confidence Level */}
                <div>
                  <label className="flex items-center gap-2 text-[13px] text-foreground mb-2" style={{ fontWeight: 500 }}>
                    <Shield className="w-3.5 h-3.5 text-indigo-600" />
                    Statistical Confidence Level
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["90", "95", "99"].map((val) => (
                      <button
                        key={val}
                        onClick={() => setAbTestConfig({ ...abTestConfig, confidenceLevel: val })}
                        className={`px-3 py-2 rounded-lg border text-[13px] transition-all cursor-pointer ${
                          abTestConfig.confidenceLevel === val
                            ? "bg-indigo-50 border-indigo-300 text-indigo-700 ring-2 ring-indigo-500"
                            : "bg-muted/30 border-border text-muted-foreground hover:bg-muted"
                        }`}
                        style={{ fontWeight: 500 }}
                      >
                        {val}%
                      </button>
                    ))}
                  </div>
                  {abTestConfig.confidenceLevel === "95" && (
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <Star className="w-3 h-3 text-amber-500" />
                      <span className="text-[10px] text-amber-700" style={{ fontWeight: 500 }}>95% confidence recommended to minimize false promotion risk</span>
                    </div>
                  )}
                </div>

                {/* Hypothesis */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="flex items-center gap-2 text-[13px] text-foreground" style={{ fontWeight: 500 }}>
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      Test Hypothesis
                    </label>
                    <span className="inline-flex items-center gap-1 text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200" style={{ fontWeight: 500 }}>
                      <Bot className="w-2.5 h-2.5" />
                      AI-generated · editable
                    </span>
                  </div>
                  <textarea
                    value={abTestConfig.hypothesis}
                    onChange={(e) => setAbTestConfig({ ...abTestConfig, hypothesis: e.target.value })}
                    placeholder="Describe the expected outcome of this experiment..."
                    className="w-full bg-indigo-50/50 border border-indigo-200 rounded-lg px-3 py-2.5 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    rows={4}
                  />
                </div>

                {/* Expected Experiment Impact */}
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg p-3.5">
                  <div className="flex items-center gap-2 mb-2.5">
                    <Zap className="w-3.5 h-3.5 text-emerald-600" />
                    <p className="text-[12px] text-emerald-800" style={{ fontWeight: 600 }}>Expected Experiment Impact</p>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white/70 rounded-md p-2.5 border border-emerald-100">
                      <div className="flex items-center gap-1.5 mb-1">
                        <TrendingUp className="w-3 h-3 text-emerald-600" />
                        <span className="text-[10px] text-emerald-600" style={{ fontWeight: 500 }}>Accuracy</span>
                      </div>
                      <p className="text-[15px] text-emerald-700" style={{ fontWeight: 600 }}>+7–9%</p>
                      <p className="text-[10px] text-muted-foreground">predicted improvement</p>
                    </div>
                    <div className="bg-white/70 rounded-md p-2.5 border border-emerald-100">
                      <div className="flex items-center gap-1.5 mb-1">
                        <DollarSign className="w-3 h-3 text-emerald-600" />
                        <span className="text-[10px] text-emerald-600" style={{ fontWeight: 500 }}>Revenue</span>
                      </div>
                      <p className="text-[15px] text-emerald-700" style={{ fontWeight: 600 }}>$4.8M</p>
                      <p className="text-[10px] text-muted-foreground">annual recovery</p>
                    </div>
                    <div className="bg-white/70 rounded-md p-2.5 border border-emerald-100">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Shield className="w-3 h-3 text-emerald-600" />
                        <span className="text-[10px] text-emerald-600" style={{ fontWeight: 500 }}>Risk Level</span>
                      </div>
                      <p className="text-[15px] text-emerald-700" style={{ fontWeight: 600 }}>Low</p>
                      <p className="text-[10px] text-muted-foreground">controlled rollout</p>
                    </div>
                  </div>
                </div>

                {/* A/B Test Summary */}
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3.5">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[12px] text-indigo-800" style={{ fontWeight: 500 }}>A/B Test Summary</p>
                      <p className="text-[11px] text-indigo-700 mt-1 leading-relaxed">
                        Traffic will be split <span style={{ fontWeight: 600 }}>{abTestConfig.trafficSplit}/{100 - Number(abTestConfig.trafficSplit)}</span> between
                        the candidate experiment model and the current production model for <span style={{ fontWeight: 600 }}>{abTestConfig.duration} days</span>.
                        Results will be evaluated at <span style={{ fontWeight: 600 }}>{abTestConfig.confidenceLevel}% statistical confidence</span> with
                        a minimum of <span style={{ fontWeight: 600 }}>{Number(abTestConfig.minSampleSize).toLocaleString()} predictions</span> per variant.
                        The winning model will be determined based on <span style={{ fontWeight: 600 }}>{abTestConfig.primaryMetric.replace(/_/g, " ")}</span> improvements
                        and <span style={{ fontWeight: 600 }}>{abTestConfig.secondaryMetric.replace(/_/g, " ")}</span> constraints.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-border bg-muted/10 flex items-center justify-between rounded-b-2xl">
                <button
                  onClick={() => setShowABTestModal(false)}
                  className="px-4 py-2.5 rounded-lg text-[13px] text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer border border-border"
                  style={{ fontWeight: 500 }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (pendingABTest) {
                      setStepOverrides({ ...stepOverrides, [pendingABTest.stepIndex]: pendingABTest.altIndex });
                    }
                    setShowABTestModal(false);
                    setPendingABTest(null);
                  }}
                  className="bg-indigo-600 text-white rounded-lg px-5 py-2.5 text-[13px] hover:bg-indigo-700 transition-colors flex items-center gap-2 cursor-pointer"
                  style={{ fontWeight: 500 }}
                >
                  <FlaskRound className="w-3.5 h-3.5" />
                  Confirm A/B Test Configuration
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}