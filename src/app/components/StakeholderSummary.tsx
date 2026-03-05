import { useState } from "react";
import {
  FileText,
  Share2,
  Download,
  Mail,
  ChevronDown,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  AlertTriangle,
  Rocket,
  BarChart3,
  FlaskConical,
  Activity,
  Sparkles,
  Users,
  Briefcase,
  Code2,
  X,
  Plus,
  Send,
  Paperclip,
  ArrowLeft,
} from "lucide-react";
import { SARAH_CHEN_AVATAR } from "./avatars";

type Audience = "executive" | "product" | "technical";

const audienceConfig: Record<Audience, { label: string; icon: typeof Users; description: string }> = {
  executive: { label: "Executive", icon: Briefcase, description: "High-level business impact" },
  product: { label: "Product", icon: Users, description: "Feature & user impact focus" },
  technical: { label: "Technical", icon: Code2, description: "Metrics & model details" },
};

type MetricSentiment = "positive" | "negative" | "warning" | "neutral";

interface ImpactMetric {
  metric: string;
  value: string;
  delta: string;
  sentiment: MetricSentiment;
}

const sentimentStyles: Record<MetricSentiment, { card: string; label: string; value: string; delta: string; Icon: typeof TrendingUp }> = {
  positive: {
    card: "bg-gradient-to-br from-emerald-50 to-green-50/50 border border-emerald-200/60",
    label: "text-emerald-600",
    value: "text-emerald-700",
    delta: "text-emerald-500",
    Icon: TrendingUp,
  },
  negative: {
    card: "bg-gradient-to-br from-red-50 to-rose-50/50 border border-red-200/60",
    label: "text-red-600",
    value: "text-red-700",
    delta: "text-red-500",
    Icon: TrendingDown,
  },
  warning: {
    card: "bg-gradient-to-br from-amber-50 to-orange-50/50 border border-amber-200/60",
    label: "text-amber-600",
    value: "text-amber-700",
    delta: "text-amber-500",
    Icon: AlertTriangle,
  },
  neutral: {
    card: "bg-gradient-to-br from-slate-50 to-gray-50/50 border border-slate-200/60",
    label: "text-slate-600",
    value: "text-slate-700",
    delta: "text-slate-500",
    Icon: Activity,
  },
};

const summaryContent: Record<Audience, {
  executive: string;
  impact: ImpactMetric[];
  changes: string[];
  action: string;
}> = {
  executive: {
    executive:
      "Our churn prediction system flagged a performance gap that was causing us to miss at-risk customers — putting an estimated $3.1M in annual recurring revenue at risk. The AI operations platform automatically detected the issue, ran controlled experiments, and delivered an upgraded model that significantly improves our ability to retain customers before they leave. No service disruptions occurred during the process.",
    impact: [
      { metric: "Revenue Protected", value: "$3.1M", delta: "ARR saved annually", sentiment: "positive" },
      { metric: "Customer Retention", value: "+2.3%", delta: "net improvement", sentiment: "positive" },
      { metric: "Saves per Quarter", value: "+1,240", delta: "additional customers", sentiment: "positive" },
      { metric: "Revenue at Risk (Was)", value: "$3.1M", delta: "before intervention", sentiment: "negative" },
      { metric: "Missed Customers (Was)", value: "847", delta: "per month undetected", sentiment: "negative" },
      { metric: "Time to Resolution", value: "6.2 hrs", delta: "fully automated", sentiment: "warning" },
    ],
    changes: [
      "Upgraded the prediction system using the latest customer behavior data from Q4",
      "Added early warning signals from payment activity — catching disengagement sooner",
      "Lowered the intervention threshold so more at-risk accounts receive proactive outreach",
    ],
    action: "Approve go-live for the upgraded model via a controlled phased rollout. Expected to protect $780K in Q2 retention revenue with zero customer-facing disruption. Rollback safeguards are in place if any issues arise.",
  },
  product: {
    executive:
      "The churn prediction model was underperforming, leading to missed at-risk customers. The AI agent identified the issue, ran experiments, and improved predictions — meaning more customers will now receive timely retention offers before they churn.",
    impact: [
      { metric: "At-Risk Detection", value: "+18%", delta: "more customers caught", sentiment: "positive" },
      { metric: "False Positive Rate", value: "-6%", delta: "fewer wrong alerts", sentiment: "positive" },
      { metric: "Intervention Window", value: "+3 days", delta: "earlier detection", sentiment: "positive" },
      { metric: "Missed Churns (Before)", value: "847", delta: "customers lost", sentiment: "negative" },
      { metric: "Alert Fatigue (Before)", value: "38%", delta: "false alarm rate", sentiment: "negative" },
      { metric: "Rollout Risk", value: "Low", delta: "canary strategy", sentiment: "warning" },
    ],
    changes: [
      "Better detection of customers showing gradual disengagement",
      "New payment behavior signal improves early warning accuracy",
      "Lower threshold catches more true at-risk users",
    ],
    action: "Coordinate with CX team for updated intervention playbooks before deployment.",
  },
  technical: {
    executive:
      "Feature drift detected in `customer_activity_score` (PSI: 0.31, threshold: 0.15). Root cause: upstream ETL pipeline schema change on Feb 15. XGBoost v3.1 retrained on 847K samples with 3 feature additions. F1 improved from 0.71 → 0.79. AUC-ROC: 0.84 → 0.91.",
    impact: [
      { metric: "F1 Score", value: "0.79", delta: "+0.08 from 0.71", sentiment: "positive" },
      { metric: "AUC-ROC", value: "0.91", delta: "+0.07 from 0.84", sentiment: "positive" },
      { metric: "P95 Latency", value: "189ms", delta: "no regression", sentiment: "neutral" },
      { metric: "Feature Drift (PSI)", value: "0.31", delta: "above 0.15 threshold", sentiment: "negative" },
      { metric: "Data Staleness", value: "14 days", delta: "was undetected", sentiment: "negative" },
      { metric: "Compute Cost", value: "$310", delta: "within budget", sentiment: "warning" },
    ],
    changes: [
      "Retrained XGBoost with updated training set (847K → 912K samples)",
      "Added features: `payment_delay_history`, `session_recency_7d`, `support_escalation_flag`",
      "Threshold optimized via precision-recall curve analysis (0.72 → 0.62)",
    ],
    action: "Deploy v3.4 via canary rollout (5% → 25% → 100%). Shadow mode for 6h before traffic shift.",
  },
};

function generateEmailBody(audience: Audience): string {
  const content = summaryContent[audience];
  const isExec = audience === "executive";
  const lines = [
    isExec ? "Dear Leadership Team," : "Hi Team,",
    "",
    isExec
      ? "Please find the Business Impact Summary for our Churn Prediction system upgrade below. A detailed PDF report is attached."
      : "Please find the Stakeholder Summary for the Churn Predictor model update below.",
    "",
    isExec ? "BUSINESS OVERVIEW" : "EXECUTIVE SUMMARY",
    content.executive,
    "",
    isExec ? "KEY BUSINESS METRICS" : "BUSINESS IMPACT",
    ...content.impact.map(m => `• ${m.metric}: ${m.value} (${m.delta})`),
    "",
    isExec ? "WHAT CHANGED" : "KEY CHANGES",
    ...content.changes.map(c => `• ${c}`),
    "",
    isExec ? "DECISION REQUIRED" : "RECOMMENDED ACTION",
    content.action,
    "",
    "A detailed PDF report is attached for your reference.",
    "",
    "Best regards,",
    "Dr. Sarah Chen",
    "Lead Data Scientist — ModelOps Platform",
  ];
  return lines.join("\n");
}

type EmailStep = "compose" | "confirm" | "sent";

export function StakeholderSummary() {
  const [audience, setAudience] = useState<Audience>("executive");
  const [showTechnical, setShowTechnical] = useState(false);
  const [exported, setExported] = useState(false);

  // Email flow state
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailStep, setEmailStep] = useState<EmailStep>("compose");
  const [recipients, setRecipients] = useState<string[]>([]);
  const [newRecipient, setNewRecipient] = useState("");
  const [emailSubject, setEmailSubject] = useState(
    "[ModelOps] Stakeholder Summary — Churn Predictor v3.1 → v3.4"
  );
  const [emailBody, setEmailBody] = useState("");

  const content = summaryContent[audience];

  const handleExport = () => {
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  const openEmailModal = () => {
    setEmailBody(generateEmailBody(audience));
    setRecipients(["vp-product@company.com"]);
    setEmailSubject("[ModelOps] Stakeholder Summary — Churn Predictor v3.1 → v3.4");
    setEmailStep("compose");
    setEmailOpen(true);
  };

  const addRecipient = () => {
    const email = newRecipient.trim();
    if (email && email.includes("@") && !recipients.includes(email)) {
      setRecipients([...recipients, email]);
      setNewRecipient("");
    }
  };

  const removeRecipient = (email: string) => {
    setRecipients(recipients.filter(r => r !== email));
  };

  const handleSend = () => {
    setEmailStep("sent");
    setTimeout(() => {
      setEmailOpen(false);
      setEmailStep("compose");
    }, 2500);
  };

  return (
    <>
      <div className="bg-card border border-border rounded-2xl overflow-hidden mb-8 shadow-sm">
        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-border bg-gradient-to-r from-indigo-50/50 via-violet-50/30 to-transparent">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[15px] text-foreground" style={{ fontWeight: 600 }}>
                    Stakeholder Summary
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-100 text-indigo-600 border border-indigo-200 flex items-center gap-1" style={{ fontWeight: 600 }}>
                    <Sparkles className="w-3 h-3" />
                    AI Generated
                  </span>
                </div>
                <p className="text-[12px] text-muted-foreground mt-0.5">
                  Model Performance Update — Churn Predictor v3.1 → v3.4
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleExport}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-[12px] text-foreground hover:bg-muted transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                <Download className="w-3.5 h-3.5" />
                {exported ? "Exported!" : "Export PDF"}
              </button>
              <button
                onClick={() => navigator.clipboard?.writeText(generateEmailBody(audience))}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-[12px] text-foreground hover:bg-muted transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                <Share2 className="w-3.5 h-3.5" />
                Copy
              </button>
              <button
                onClick={openEmailModal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-[12px] hover:bg-indigo-700 transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                <Mail className="w-3.5 h-3.5" />
                Send via Email
              </button>
            </div>
          </div>

          {/* Audience toggle */}
          <div className="flex items-center gap-2 mt-4">
            <div className="flex items-center bg-muted/60 rounded-lg p-1">
              {(Object.keys(audienceConfig) as Audience[]).map((key) => {
                const cfg = audienceConfig[key];
                const Icon = cfg.icon;
                const isActive = audience === key;
                return (
                  <button
                    key={key}
                    onClick={() => setAudience(key)}
                    className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-md text-[12px] transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-white text-indigo-700 shadow-sm border border-indigo-200 ring-1 ring-indigo-100"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                    }`}
                    style={{ fontWeight: isActive ? 600 : 400 }}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? "text-indigo-600" : ""}`} />
                    {cfg.label}
                    {isActive && (
                      <span className="ml-1 w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-1.5 ml-1 px-2.5 py-1 rounded-md bg-indigo-50/60 border border-indigo-100">
              <span className="text-[11px] text-indigo-600" style={{ fontWeight: 500 }}>
                {audienceConfig[audience].description}
              </span>
            </div>
          </div>
        </div>

        {/* Summary content */}
        <div className="p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Left column */}
            <div className="space-y-5">
              {/* Executive Summary / Overview */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-indigo-500" />
                  <h4 className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>
                    {audience === "executive"
                      ? "Business Overview"
                      : audience === "product"
                        ? "Product Impact Summary"
                        : "Technical Summary"}
                  </h4>
                </div>
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {content.executive}
                </p>
              </div>

              {/* Key Changes */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <FlaskConical className="w-4 h-4 text-violet-500" />
                  <h4 className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>
                    {audience === "executive"
                      ? "What Changed"
                      : audience === "product"
                        ? "User-Facing Changes"
                        : "Technical Changes"}
                  </h4>
                </div>
                <div className="space-y-2">
                  {content.changes.map((change, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
                      <p className="text-[12px] text-foreground leading-relaxed">{change}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Action */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Rocket className="w-4 h-4 text-amber-500" />
                  <h4 className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>
                    {audience === "executive"
                      ? "Decision Required"
                      : audience === "product"
                        ? "Next Steps"
                        : "Recommended Action"}
                  </h4>
                </div>
                <div className={`rounded-xl p-3.5 ${
                  audience === "executive"
                    ? "bg-indigo-50 border border-indigo-200"
                    : "bg-amber-50 border border-amber-200"
                }`}>
                  <div className="flex items-start gap-2">
                    {audience === "executive" ? (
                      <Rocket className={`w-4 h-4 text-indigo-600 mt-0.5 shrink-0`} />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                    )}
                    <p className={`text-[12px] leading-relaxed ${
                      audience === "executive" ? "text-indigo-800" : "text-amber-800"
                    }`} style={{ fontWeight: 500 }}>
                      {content.action}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-5">
              {/* Business Impact - color-coded */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <BarChart3 className="w-4 h-4 text-emerald-500" />
                  <h4 className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>
                    {audience === "executive"
                      ? "Key Business Metrics"
                      : audience === "product"
                        ? "Product Impact"
                        : "Performance Metrics"}
                  </h4>
                  <div className="flex items-center gap-2 ml-auto">
                    <span className="flex items-center gap-1 text-[10px] text-emerald-600">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" /> On Track
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-red-600">
                      <span className="w-2 h-2 rounded-full bg-red-400" /> At Risk
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-amber-600">
                      <span className="w-2 h-2 rounded-full bg-amber-400" /> Monitor
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {content.impact.map((item) => {
                    const style = sentimentStyles[item.sentiment];
                    const DeltaIcon = style.Icon;
                    return (
                      <div
                        key={item.metric}
                        className={`rounded-xl p-3 ${style.card}`}
                      >
                        <p className={`text-[10px] mb-1 ${style.label}`} style={{ fontWeight: 500 }}>
                          {item.metric}
                        </p>
                        <p className={`text-[18px] tabular-nums ${style.value}`} style={{ fontWeight: 700 }}>
                          {item.value}
                        </p>
                        <p className={`text-[10px] mt-0.5 flex items-center gap-0.5 ${style.delta}`}>
                          <DeltaIcon className="w-3 h-3" />
                          {item.delta}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Author attribution */}
              <div className="flex items-center gap-2 pt-1">
                <img
                  src={SARAH_CHEN_AVATAR}
                  alt="Dr. Sarah Chen"
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="text-[11px] text-muted-foreground">
                  Prepared by <span style={{ fontWeight: 500 }} className="text-foreground">Dr. Sarah Chen</span> · Lead Data Scientist
                </span>
                <span className="text-muted-foreground/30 mx-1">·</span>
                <span className="text-[11px] text-muted-foreground">Mar 4, 2026 · 10:32 AM</span>
              </div>
            </div>
          </div>

          {/* Expandable technical details */}
          <div className="mt-5 pt-4 border-t border-border">
            <button
              onClick={() => setShowTechnical(!showTechnical)}
              className="flex items-center gap-1.5 text-[12px] text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer"
              style={{ fontWeight: 500 }}
            >
              {showTechnical ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              View Technical Details
            </button>
            {showTechnical && (
              <div className="mt-3 bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Model Type", value: "XGBoost (Binary Classification)" },
                    { label: "Training Samples", value: "912,431" },
                    { label: "Training Duration", value: "3h 42m" },
                    { label: "Feature Drift (PSI)", value: "0.31 → 0.04" },
                    { label: "Compute Cost", value: "$310" },
                    { label: "Version", value: "v3.1 → v3.4" },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="text-[10px] text-muted-foreground mb-0.5">{item.label}</p>
                      <p className="text-[12px] text-foreground" style={{ fontWeight: 500 }}>
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-slate-200 pt-3">
                  <p className="text-[10px] text-muted-foreground mb-1.5" style={{ fontWeight: 500 }}>
                    Agent Reasoning Chain
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground flex-wrap">
                    {["Drift Detection", "Root Cause Analysis", "Experiment Design", "Retraining", "Validation", "Deployment Plan"].map((step, i) => (
                      <span key={step} className="flex items-center gap-1.5">
                        <span className="flex items-center gap-1 bg-white border border-slate-200 rounded px-2 py-0.5">
                          <CheckCircle2 className="w-3 h-3 text-green-500" />
                          {step}
                        </span>
                        {i < 5 && <ChevronRight className="w-3 h-3 text-slate-300" />}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Email Modal */}
      {emailOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-[640px] max-h-[90vh] flex flex-col overflow-hidden">
            {emailStep === "sent" ? (
              /* Sent confirmation */
              <div className="flex flex-col items-center justify-center py-16 px-8">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-[18px] text-foreground mb-2" style={{ fontWeight: 600 }}>
                  Email Sent Successfully!
                </h3>
                <p className="text-[13px] text-muted-foreground text-center max-w-[360px]">
                  Stakeholder summary has been sent to {recipients.length} recipient{recipients.length > 1 ? "s" : ""} with the PDF report attached.
                </p>
                <div className="flex items-center gap-2 mt-4">
                  {recipients.map(r => (
                    <span key={r} className="text-[11px] bg-muted px-2 py-1 rounded-full text-muted-foreground">{r}</span>
                  ))}
                </div>
              </div>
            ) : emailStep === "confirm" ? (
              /* Confirmation step */
              <>
                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setEmailStep("compose")}
                      className="p-1 hover:bg-muted rounded-md cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <h3 className="text-[15px] text-foreground" style={{ fontWeight: 600 }}>
                      Confirm & Send
                    </h3>
                  </div>
                  <button
                    onClick={() => setEmailOpen(false)}
                    className="p-1 hover:bg-muted rounded-md cursor-pointer"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
                <div className="p-6 overflow-y-auto flex-1 space-y-4">
                  <div className="bg-muted/40 border border-border rounded-xl p-4 space-y-3">
                    <div>
                      <p className="text-[11px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>TO</p>
                      <div className="flex flex-wrap gap-1.5">
                        {recipients.map(r => (
                          <span key={r} className="text-[12px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-1 rounded-full" style={{ fontWeight: 500 }}>
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>SUBJECT</p>
                      <p className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>{emailSubject}</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>ATTACHMENTS</p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 text-[12px] bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-lg">
                          <Paperclip className="w-3 h-3" />
                          Stakeholder_Summary_Churn_Predictor_v3.4.pdf
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-border rounded-xl p-4">
                    <p className="text-[11px] text-muted-foreground mb-2" style={{ fontWeight: 500 }}>PREVIEW</p>
                    <pre className="text-[12px] text-foreground whitespace-pre-wrap leading-relaxed max-h-[200px] overflow-y-auto">
                      {emailBody}
                    </pre>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-border flex items-center justify-between">
                  <button
                    onClick={() => setEmailStep("compose")}
                    className="text-[13px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Edit Email
                  </button>
                  <button
                    onClick={handleSend}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-[13px] hover:bg-indigo-700 transition-colors cursor-pointer"
                    style={{ fontWeight: 500 }}
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Email
                  </button>
                </div>
              </>
            ) : (
              /* Compose step */
              <>
                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4.5 h-4.5 text-indigo-600" />
                    <h3 className="text-[15px] text-foreground" style={{ fontWeight: 600 }}>
                      Email Stakeholder Summary
                    </h3>
                  </div>
                  <button
                    onClick={() => setEmailOpen(false)}
                    className="p-1 hover:bg-muted rounded-md cursor-pointer"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
                <div className="p-6 overflow-y-auto flex-1 space-y-4">
                  {/* Recipients */}
                  <div>
                    <label className="text-[12px] text-muted-foreground mb-2 block" style={{ fontWeight: 500 }}>
                      Recipients
                    </label>
                    <div className="flex flex-wrap items-center gap-1.5 p-2 bg-muted/30 border border-border rounded-lg min-h-[40px]">
                      {recipients.map(r => (
                        <span key={r} className="inline-flex items-center gap-1 text-[12px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-1 rounded-full" style={{ fontWeight: 500 }}>
                          {r}
                          <button
                            onClick={() => removeRecipient(r)}
                            className="hover:bg-indigo-100 rounded-full p-0.5 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                      <div className="flex items-center gap-1 flex-1 min-w-[180px]">
                        <input
                          type="email"
                          placeholder="Add email address..."
                          value={newRecipient}
                          onChange={(e) => setNewRecipient(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addRecipient();
                            }
                          }}
                          className="flex-1 text-[12px] bg-transparent outline-none text-foreground placeholder:text-muted-foreground/60 py-1"
                        />
                        <button
                          onClick={addRecipient}
                          className="p-1 hover:bg-muted rounded cursor-pointer"
                          title="Add recipient"
                        >
                          <Plus className="w-3.5 h-3.5 text-muted-foreground" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <p className="text-[11px] text-muted-foreground">Quick add:</p>
                      {[
                        { label: "CTO", email: "cto@company.com" },
                        { label: "VP Product", email: "vp-product@company.com" },
                        { label: "Eng Lead", email: "eng-lead@company.com" },
                        { label: "DS Team", email: "ds-team@company.com" },
                      ].map((q) => (
                        <button
                          key={q.email}
                          onClick={() => {
                            if (!recipients.includes(q.email)) {
                              setRecipients([...recipients, q.email]);
                            }
                          }}
                          disabled={recipients.includes(q.email)}
                          className="text-[11px] text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 px-2 py-0.5 rounded cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                          style={{ fontWeight: 500 }}
                        >
                          + {q.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="text-[12px] text-muted-foreground mb-2 block" style={{ fontWeight: 500 }}>
                      Subject
                    </label>
                    <input
                      type="text"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      className="w-full text-[13px] bg-muted/30 border border-border rounded-lg px-3 py-2.5 text-foreground outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>

                  {/* Attachment preview */}
                  <div>
                    <label className="text-[12px] text-muted-foreground mb-2 block" style={{ fontWeight: 500 }}>
                      Attachments
                    </label>
                    <div className="flex items-center gap-2 p-2.5 bg-muted/30 border border-border rounded-lg">
                      <Paperclip className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-[12px] text-foreground flex-1">
                        Stakeholder_Summary_Churn_Predictor_v3.4.pdf
                      </span>
                      <span className="text-[11px] text-muted-foreground">~240 KB</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                    </div>
                  </div>

                  {/* Email body */}
                  <div>
                    <label className="text-[12px] text-muted-foreground mb-2 block" style={{ fontWeight: 500 }}>
                      Email Body
                    </label>
                    <textarea
                      value={emailBody}
                      onChange={(e) => setEmailBody(e.target.value)}
                      rows={14}
                      className="w-full text-[12px] bg-white border border-border rounded-lg px-3 py-2.5 text-foreground outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none leading-relaxed"
                    />
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-border flex items-center justify-between">
                  <button
                    onClick={() => setEmailOpen(false)}
                    className="text-[13px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setEmailStep("confirm")}
                    disabled={recipients.length === 0}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-[13px] hover:bg-indigo-700 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ fontWeight: 500 }}
                  >
                    Review & Send
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}