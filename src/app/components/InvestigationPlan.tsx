import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  CheckCircle2,
  Loader2,
  Clock,
  ArrowRight,
  Bot,
  AlertTriangle,
  PanelRightOpen,
  PanelRightClose,
} from "lucide-react";

interface Step {
  id: number;
  title: string;
  description: string;
  status: "completed" | "running" | "pending";
  duration?: string;
}

const initialSteps: Step[] = [
  {
    id: 1,
    title: "Compare training dataset vs production dataset",
    description: "Analyzing 1.2M training records against 340K production records",
    status: "completed",
    duration: "12s",
  },
  {
    id: 2,
    title: "Analyze feature drift metrics",
    description: "Evaluating distribution shifts across 47 features",
    status: "completed",
    duration: "8s",
  },
  {
    id: 3,
    title: "Evaluate model accuracy by region",
    description: "Computing segment-level performance for 5 regions",
    status: "running",
  },
  {
    id: 4,
    title: "Detect data distribution anomalies",
    description: "Running statistical tests on feature distributions",
    status: "pending",
  },
  {
    id: 5,
    title: "Generate root cause summary",
    description: "Synthesizing findings into actionable insights",
    status: "pending",
  },
];

const findings = [
  {
    type: "critical",
    title: "Feature drift detected",
    detail: "customer_activity_score (+35%)",
    description:
      "The customer_activity_score feature has shifted significantly from the training distribution, indicating changed user behavior patterns.",
  },
  {
    type: "critical",
    title: "Regional accuracy drop",
    detail: "South region -14%",
    description:
      "The South region shows disproportionate accuracy degradation, suggesting regional data characteristics have changed.",
  },
  {
    type: "warning",
    title: "Feature correlation shift",
    detail: "payment_frequency ↔ churn_risk",
    description:
      "The correlation between payment frequency and churn risk has weakened from 0.72 to 0.48.",
  },
];

function StepIcon({ status }: { status: string }) {
  if (status === "completed") return <CheckCircle2 className="w-5 h-5 text-green-500" />;
  if (status === "running") return <Loader2 className="w-5 h-5 text-[#4f46e5] animate-spin" />;
  return <Clock className="w-5 h-5 text-gray-300" />;
}

export function InvestigationPlan() {
  const navigate = useNavigate();
  const [steps, setSteps] = useState<Step[]>(initialSteps);
  const [showFindings, setShowFindings] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setSteps((prev) =>
        prev.map((s) =>
          s.id === 3 ? { ...s, status: "completed", duration: "15s" } :
          s.id === 4 ? { ...s, status: "running" } : s
        )
      );
    }, 2000);

    const timer2 = setTimeout(() => {
      setSteps((prev) =>
        prev.map((s) =>
          s.id === 4 ? { ...s, status: "completed", duration: "6s" } :
          s.id === 5 ? { ...s, status: "running" } : s
        )
      );
    }, 4000);

    const timer3 = setTimeout(() => {
      setSteps((prev) =>
        prev.map((s) =>
          s.id === 5 ? { ...s, status: "completed", duration: "3s" } : s
        )
      );
      setShowFindings(true);
    }, 5500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const completedCount = steps.filter((s) => s.status === "completed").length;

  return (
    <div className="flex h-full relative">
      <div className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground mb-2">
            <span className="hover:text-foreground cursor-pointer" onClick={() => navigate("/")}>
              Models
            </span>
            <span>/</span>
            <span className="hover:text-foreground cursor-pointer" onClick={() => navigate("/regression")}>
              Regression
            </span>
            <span>/</span>
            <span className="text-foreground">Investigation</span>
          </div>
          <h1 className="text-foreground">Agent Investigation Plan</h1>
          <p className="text-[13px] text-muted-foreground mt-1">
            The AI agent is executing its diagnostic plan step by step
          </p>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-xl border border-border p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>
              Progress
            </span>
            <span className="text-[12px] text-muted-foreground">
              {completedCount}/5 steps completed
            </span>
          </div>
          <div className="w-full h-2 bg-[#f3f3f5] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4f46e5] rounded-full transition-all duration-700"
              style={{ width: `${(completedCount / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Timeline Steps */}
        <div className="space-y-0 mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex gap-4">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <StepIcon status={step.status} />
                {index < steps.length - 1 && (
                  <div
                    className={`w-0.5 flex-1 my-1 ${
                      step.status === "completed" ? "bg-green-200" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>

              {/* Step content */}
              <div
                className={`flex-1 pb-6 ${
                  step.status === "pending" ? "opacity-50" : ""
                }`}
              >
                <div className="bg-white rounded-xl border border-border p-4">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-[14px] text-foreground">
                      Step {step.id}: {step.title}
                    </h4>
                    {step.duration && (
                      <span className="text-[11px] text-muted-foreground bg-[#f3f3f5] px-2 py-0.5 rounded-full">
                        {step.duration}
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-muted-foreground">{step.description}</p>
                  {step.status === "running" && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1 bg-[#f3f3f5] rounded-full overflow-hidden">
                        <div className="h-full bg-[#4f46e5] rounded-full animate-pulse w-2/3" />
                      </div>
                      <span className="text-[11px] text-[#4f46e5]" style={{ fontWeight: 500 }}>Running...</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Findings */}
        {showFindings && (
          <div>
            <h3 className="text-foreground mb-3">Findings</h3>
            <div className="space-y-3 mb-6">
              {findings.map((finding) => (
                <div
                  key={finding.title}
                  className={`bg-white rounded-xl border p-4 ${
                    finding.type === "critical"
                      ? "border-red-200"
                      : "border-amber-200"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle
                      className={`w-4 h-4 ${
                        finding.type === "critical"
                          ? "text-red-500"
                          : "text-amber-500"
                      }`}
                    />
                    <span className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>
                      {finding.title}
                    </span>
                    <code
                      className={`text-[11px] px-2 py-0.5 rounded ${
                        finding.type === "critical"
                          ? "bg-red-50 text-red-600"
                          : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {finding.detail}
                    </code>
                  </div>
                  <p className="text-[12px] text-muted-foreground ml-6">
                    {finding.description}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate("/experiments")}
              className="bg-[#4f46e5] text-white rounded-lg px-6 py-2.5 text-[13px] flex items-center gap-2 hover:bg-[#4338ca] transition-colors cursor-pointer"
              style={{ fontWeight: 500 }}
            >
              View Experiment Suggestions
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Right Panel - collapsible */}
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
      <div className="w-80 border-l border-border bg-white p-5 shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#4f46e5]/10 flex items-center justify-center">
              <Bot className="w-4 h-4 text-[#4f46e5]" />
            </div>
            <h3 className="text-[14px] text-foreground">Agent Status</h3>
          </div>
          <button
            onClick={() => setShowRightPanel(false)}
            className="p-1.5 rounded-md hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
            title="Hide panel"
          >
            <PanelRightClose className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#4f46e5]/5 rounded-lg p-4 mb-4">
          <p className="text-[13px] text-foreground leading-relaxed">
            {showFindings
              ? "Investigation complete. Root causes identified with high confidence. Ready to suggest remediation experiments."
              : "The agent is systematically analyzing each potential cause. All steps are logged for audit purposes."}
          </p>
        </div>

        <div className="border-t border-border pt-4 mt-4">
          <h4 className="text-[12px] text-muted-foreground uppercase tracking-wider mb-3" style={{ fontWeight: 500 }}>
            Explainability
          </h4>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Each investigation step uses interpretable statistical methods. Feature importance 
            is calculated using SHAP values. All analysis code is reproducible and logged.
          </p>
        </div>

        <div className="border-t border-border pt-4 mt-4">
          <h4 className="text-[12px] text-muted-foreground uppercase tracking-wider mb-3" style={{ fontWeight: 500 }}>
            Data Sources
          </h4>
          <div className="space-y-2">
            {["Teradata Vantage DW", "Feature Store v2.1", "Model Registry"].map((src) => (
              <div key={src} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                <span className="text-[12px] text-muted-foreground">{src}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}
    </div>
  );
}