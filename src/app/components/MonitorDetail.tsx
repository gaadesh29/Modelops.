import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  Bot,
  TrendingDown,
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Settings2,
  RefreshCw,
  Eye,
  Lightbulb,
  ArrowRight,
  BarChart3,
  Clock,
  Layers,
  PanelRightOpen,
  PanelRightClose,
} from "lucide-react";
import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  ComposedChart,
} from "recharts";
import { BackendReasoning, monitorDetailBlocks } from "./BackendReasoning";

const modelDetails: Record<
  string,
  {
    name: string;
    accuracy: string;
    drift: string;
    lastDeployed: string;
    status: string;
    latency: string;
    requests: string;
    errorRate: string;
    features: { name: string; importance: number; driftStatus: string }[];
    recentMetrics: { date: string; accuracy: number; latency: number }[];
    agentSuggestions: {
      id: number;
      title: string;
      description: string;
      impact: string;
      type: "optimization" | "retrain" | "config" | "alert";
      applied?: boolean;
    }[];
  }
> = {
  "churn-predictor": {
    name: "Churn Predictor",
    accuracy: "74%",
    drift: "High",
    lastDeployed: "Feb 28, 2026",
    status: "Alert",
    latency: "189ms",
    requests: "42.3K/day",
    errorRate: "1.2%",
    features: [
      { name: "customer_activity_score", importance: 0.32, driftStatus: "Drifting" },
      { name: "payment_delay_history", importance: 0.24, driftStatus: "Drifting" },
      { name: "customer_tenure", importance: 0.18, driftStatus: "Stable" },
      { name: "recent_purchase_activity", importance: 0.15, driftStatus: "Minor Shift" },
      { name: "support_ticket_frequency", importance: 0.11, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 18", accuracy: 87, latency: 155 },
      { date: "Feb 20", accuracy: 84, latency: 162 },
      { date: "Feb 22", accuracy: 81, latency: 170 },
      { date: "Feb 24", accuracy: 78, latency: 178 },
      { date: "Feb 26", accuracy: 76, latency: 184 },
      { date: "Feb 28", accuracy: 74, latency: 189 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Retrain with updated activity data",
        description:
          "The customer_activity_score feature shows significant drift due to recent app UX changes. Retraining with last 30 days of data could recover ~8% accuracy.",
        impact: "High",
        type: "retrain",
      },
      {
        id: 2,
        title: "Lower prediction threshold to 0.62",
        description:
          "Current threshold of 0.70 is too aggressive given the drift. Lowering to 0.62 would improve recall by 22% with minimal precision loss.",
        impact: "High",
        type: "config",
      },
      {
        id: 3,
        title: "Enable recent purchase activity feature",
        description:
          "Adding recent_purchase_activity as a feature shows strong signal correlation with churn in simulations, potentially improving F1 by 6%.",
        impact: "Medium",
        type: "optimization",
      },
      {
        id: 4,
        title: "Set up hourly drift monitoring",
        description:
          "Given the rapid accuracy decline, switching from daily to hourly drift checks would catch future regressions 12x faster.",
        impact: "Medium",
        type: "alert",
      },
    ],
  },
  "demand-planner": {
    name: "Demand Planner",
    accuracy: "85%",
    drift: "Medium",
    lastDeployed: "Feb 25, 2026",
    status: "Monitor",
    latency: "142ms",
    requests: "24.5K/day",
    errorRate: "0.3%",
    features: [
      { name: "seasonal_index", importance: 0.34, driftStatus: "Stable" },
      { name: "promo_flag", importance: 0.22, driftStatus: "Drifting" },
      { name: "historical_demand", importance: 0.19, driftStatus: "Stable" },
      { name: "price_elasticity", importance: 0.15, driftStatus: "Minor Shift" },
      { name: "competitor_pricing", importance: 0.1, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 20", accuracy: 88, latency: 135 },
      { date: "Feb 22", accuracy: 87, latency: 138 },
      { date: "Feb 24", accuracy: 86, latency: 140 },
      { date: "Feb 26", accuracy: 85, latency: 142 },
      { date: "Feb 28", accuracy: 85, latency: 141 },
      { date: "Mar 2", accuracy: 84, latency: 145 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Retrain with updated promo data",
        description:
          "The promo_flag feature shows drift. Incorporating last quarter's promotional campaign data could improve accuracy by ~2%.",
        impact: "Medium",
        type: "retrain",
      },
      {
        id: 2,
        title: "Adjust prediction confidence threshold",
        description:
          "Current threshold is 0.65. Raising to 0.72 would reduce false positives by 18% with minimal impact on recall.",
        impact: "Low",
        type: "config",
      },
      {
        id: 3,
        title: "Add competitor pricing refresh",
        description:
          "Competitor pricing data is refreshed weekly. Switching to daily refresh could capture market shifts faster.",
        impact: "Medium",
        type: "optimization",
      },
    ],
  },
  "customer-lifetime-value": {
    name: "Customer Lifetime Value",
    accuracy: "81%",
    drift: "Medium",
    lastDeployed: "Feb 20, 2026",
    status: "Monitor",
    latency: "98ms",
    requests: "18.2K/day",
    errorRate: "0.5%",
    features: [
      { name: "purchase_frequency", importance: 0.31, driftStatus: "Stable" },
      { name: "avg_order_value", importance: 0.25, driftStatus: "Minor Shift" },
      { name: "customer_tenure", importance: 0.2, driftStatus: "Stable" },
      { name: "engagement_score", importance: 0.14, driftStatus: "Drifting" },
      { name: "support_tickets", importance: 0.1, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 14", accuracy: 84, latency: 92 },
      { date: "Feb 17", accuracy: 83, latency: 94 },
      { date: "Feb 20", accuracy: 82, latency: 96 },
      { date: "Feb 23", accuracy: 82, latency: 97 },
      { date: "Feb 26", accuracy: 81, latency: 98 },
      { date: "Mar 1", accuracy: 80, latency: 100 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Update engagement scoring pipeline",
        description:
          "Engagement score feature is drifting due to new app features. Re-calibrating the engagement pipeline would stabilize predictions.",
        impact: "High",
        type: "retrain",
      },
      {
        id: 2,
        title: "Enable shadow mode for v2 agent",
        description:
          "A retrained v2 candidate is available. Running in shadow mode alongside production would validate improvements safely.",
        impact: "Medium",
        type: "optimization",
      },
      {
        id: 3,
        title: "Set up automated drift alerts",
        description:
          "Configure automated alerts when engagement_score drift exceeds threshold to catch issues earlier.",
        impact: "Low",
        type: "alert",
      },
    ],
  },
  "price-optimizer": {
    name: "Price Optimizer",
    accuracy: "79%",
    drift: "Medium",
    lastDeployed: "Feb 18, 2026",
    status: "Monitor",
    latency: "210ms",
    requests: "12.8K/day",
    errorRate: "0.7%",
    features: [
      { name: "demand_elasticity", importance: 0.28, driftStatus: "Minor Shift" },
      { name: "competitor_price", importance: 0.24, driftStatus: "Drifting" },
      { name: "inventory_level", importance: 0.2, driftStatus: "Stable" },
      { name: "margin_target", importance: 0.16, driftStatus: "Stable" },
      { name: "seasonality", importance: 0.12, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 12", accuracy: 83, latency: 195 },
      { date: "Feb 15", accuracy: 82, latency: 200 },
      { date: "Feb 18", accuracy: 81, latency: 205 },
      { date: "Feb 21", accuracy: 80, latency: 208 },
      { date: "Feb 24", accuracy: 79, latency: 210 },
      { date: "Feb 27", accuracy: 79, latency: 212 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Integrate real-time competitor feeds",
        description:
          "Competitor price data lag is causing drift. Switching to real-time API feeds from batch processing would reduce staleness by 85%.",
        impact: "High",
        type: "optimization",
      },
      {
        id: 2,
        title: "Reduce inference latency",
        description:
          "Current 210ms latency is above the 150ms SLA. Model pruning and quantization could reduce latency to ~130ms.",
        impact: "Medium",
        type: "config",
      },
      {
        id: 3,
        title: "Schedule weekly retraining",
        description:
          "Setting up automated weekly retraining with fresh competitor data would keep the agent current.",
        impact: "Medium",
        type: "retrain",
      },
    ],
  },
  "inventory-forecaster": {
    name: "Inventory Forecaster",
    accuracy: "83%",
    drift: "Medium",
    lastDeployed: "Feb 22, 2026",
    status: "Monitor",
    latency: "125ms",
    requests: "31.1K/day",
    errorRate: "0.4%",
    features: [
      { name: "sales_velocity", importance: 0.3, driftStatus: "Stable" },
      { name: "lead_time", importance: 0.22, driftStatus: "Stable" },
      { name: "supplier_reliability", importance: 0.18, driftStatus: "Minor Shift" },
      { name: "warehouse_capacity", importance: 0.17, driftStatus: "Stable" },
      { name: "return_rate", importance: 0.13, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 16", accuracy: 86, latency: 118 },
      { date: "Feb 19", accuracy: 85, latency: 120 },
      { date: "Feb 22", accuracy: 84, latency: 122 },
      { date: "Feb 25", accuracy: 84, latency: 124 },
      { date: "Feb 28", accuracy: 83, latency: 125 },
      { date: "Mar 2", accuracy: 83, latency: 126 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Update supplier reliability scores",
        description:
          "Recent supply chain changes have shifted supplier reliability patterns. Refreshing this feature data would improve accuracy.",
        impact: "Medium",
        type: "retrain",
      },
      {
        id: 2,
        title: "Add safety stock buffer logic",
        description:
          "Incorporating dynamic safety stock calculations based on prediction confidence would reduce stockout risk by 22%.",
        impact: "High",
        type: "optimization",
      },
    ],
  },
  "claims-processor": {
    name: "Claims Processor",
    accuracy: "76%",
    drift: "Low",
    lastDeployed: "Feb 15, 2026",
    status: "Monitor",
    latency: "165ms",
    requests: "8.6K/day",
    errorRate: "0.9%",
    features: [
      { name: "claim_amount", importance: 0.27, driftStatus: "Stable" },
      { name: "policy_type", importance: 0.23, driftStatus: "Stable" },
      { name: "claim_history", importance: 0.2, driftStatus: "Stable" },
      { name: "location_risk", importance: 0.17, driftStatus: "Stable" },
      { name: "fraud_indicators", importance: 0.13, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 9", accuracy: 78, latency: 158 },
      { date: "Feb 12", accuracy: 77, latency: 160 },
      { date: "Feb 15", accuracy: 77, latency: 162 },
      { date: "Feb 18", accuracy: 76, latency: 164 },
      { date: "Feb 21", accuracy: 76, latency: 165 },
      { date: "Feb 24", accuracy: 76, latency: 166 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Increase training data diversity",
        description:
          "Model accuracy is plateauing at 76%. Adding more edge case samples from Q4 claims could push accuracy above 80%.",
        impact: "High",
        type: "retrain",
      },
      {
        id: 2,
        title: "Optimize error rate threshold",
        description:
          "Current 0.9% error rate is near the 1% SLA limit. Adjusting the classification boundary would provide more headroom.",
        impact: "Medium",
        type: "config",
      },
    ],
  },
  "fraud-detector": {
    name: "Fraud Detector",
    accuracy: "92%",
    drift: "Low",
    lastDeployed: "Mar 1, 2026",
    status: "Healthy",
    latency: "8ms",
    requests: "156K/day",
    errorRate: "0.1%",
    features: [
      { name: "transaction_amount", importance: 0.28, driftStatus: "Stable" },
      { name: "merchant_category", importance: 0.22, driftStatus: "Stable" },
      { name: "velocity_score", importance: 0.2, driftStatus: "Stable" },
      { name: "geo_deviation", importance: 0.18, driftStatus: "Stable" },
      { name: "device_fingerprint", importance: 0.12, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 20", accuracy: 92, latency: 7 },
      { date: "Feb 22", accuracy: 92, latency: 8 },
      { date: "Feb 24", accuracy: 92, latency: 8 },
      { date: "Feb 26", accuracy: 92, latency: 8 },
      { date: "Feb 28", accuracy: 92, latency: 8 },
      { date: "Mar 2", accuracy: 92, latency: 8 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Add real-time IP reputation scoring",
        description: "Integrating IP reputation data could catch 12% more sophisticated fraud attempts with minimal latency impact.",
        impact: "High",
        type: "optimization",
      },
      {
        id: 2,
        title: "Expand training data with Q1 fraud patterns",
        description: "New fraud vectors from Q1 2026 are not yet reflected in training data. Retraining would future-proof detection.",
        impact: "Medium",
        type: "retrain",
      },
    ],
  },
  "credit-risk-scorer": {
    name: "Credit Risk Scorer",
    accuracy: "89%",
    drift: "Low",
    lastDeployed: "Mar 2, 2026",
    status: "Healthy",
    latency: "15ms",
    requests: "31.2K/day",
    errorRate: "0.2%",
    features: [
      { name: "credit_history_length", importance: 0.3, driftStatus: "Stable" },
      { name: "debt_to_income", importance: 0.25, driftStatus: "Stable" },
      { name: "payment_behavior", importance: 0.2, driftStatus: "Stable" },
      { name: "employment_stability", importance: 0.15, driftStatus: "Minor Shift" },
      { name: "credit_utilization", importance: 0.1, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 20", accuracy: 89, latency: 14 },
      { date: "Feb 22", accuracy: 89, latency: 15 },
      { date: "Feb 24", accuracy: 89, latency: 15 },
      { date: "Feb 26", accuracy: 89, latency: 15 },
      { date: "Feb 28", accuracy: 89, latency: 15 },
      { date: "Mar 2", accuracy: 89, latency: 15 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Monitor employment stability drift",
        description: "Employment stability feature shows minor shift, likely due to labor market changes. Set up drift alerts at PSI > 0.15.",
        impact: "Low",
        type: "alert",
      },
      {
        id: 2,
        title: "Add macro-economic indicators",
        description: "Incorporating interest rate and inflation features could improve prediction accuracy by ~1.5% during economic shifts.",
        impact: "Medium",
        type: "optimization",
      },
    ],
  },
  "sentiment-analyzer": {
    name: "Sentiment Analyzer",
    accuracy: "88%",
    drift: "Low",
    lastDeployed: "Mar 3, 2026",
    status: "Healthy",
    latency: "89ms",
    requests: "52.1K/day",
    errorRate: "0.3%",
    features: [
      { name: "text_embedding", importance: 0.35, driftStatus: "Stable" },
      { name: "review_length", importance: 0.2, driftStatus: "Stable" },
      { name: "product_category", importance: 0.18, driftStatus: "Stable" },
      { name: "user_history", importance: 0.15, driftStatus: "Stable" },
      { name: "language_detected", importance: 0.12, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 20", accuracy: 88, latency: 85 },
      { date: "Feb 22", accuracy: 88, latency: 87 },
      { date: "Feb 24", accuracy: 88, latency: 88 },
      { date: "Feb 26", accuracy: 88, latency: 89 },
      { date: "Feb 28", accuracy: 88, latency: 89 },
      { date: "Mar 2", accuracy: 88, latency: 90 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Fine-tune on domain-specific corpus",
        description: "Fine-tuning the transformer on your product review corpus could improve accuracy by 2-3% for industry-specific jargon.",
        impact: "Medium",
        type: "retrain",
      },
      {
        id: 2,
        title: "Optimize inference batch size",
        description: "Current latency at 89ms can be reduced to ~60ms by optimizing batch inference and enabling model quantization.",
        impact: "Low",
        type: "config",
      },
    ],
  },
  "recommendation-engine": {
    name: "Recommendation Engine",
    accuracy: "91%",
    drift: "Low",
    lastDeployed: "Mar 1, 2026",
    status: "Healthy",
    latency: "45ms",
    requests: "89.1K/day",
    errorRate: "0.2%",
    features: [
      { name: "user_behavior_vector", importance: 0.32, driftStatus: "Stable" },
      { name: "item_embedding", importance: 0.25, driftStatus: "Stable" },
      { name: "co_occurrence_score", importance: 0.18, driftStatus: "Stable" },
      { name: "recency_weight", importance: 0.14, driftStatus: "Stable" },
      { name: "popularity_bias", importance: 0.11, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 20", accuracy: 89, latency: 43 },
      { date: "Feb 22", accuracy: 90, latency: 44 },
      { date: "Feb 24", accuracy: 90, latency: 44 },
      { date: "Feb 26", accuracy: 91, latency: 45 },
      { date: "Feb 28", accuracy: 91, latency: 45 },
      { date: "Mar 2", accuracy: 91, latency: 45 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Implement diversity-aware ranking",
        description: "Adding a diversity penalty to the ranking algorithm would reduce filter bubble effects and improve long-term engagement by ~8%.",
        impact: "Medium",
        type: "optimization",
      },
      {
        id: 2,
        title: "Enable cold-start fallback model",
        description: "New users currently get generic recommendations. A content-based fallback for cold-start users could lift conversion by 5%.",
        impact: "High",
        type: "config",
      },
    ],
  },
  "lead-qualifier": {
    name: "Lead Qualifier",
    accuracy: "86%",
    drift: "Low",
    lastDeployed: "Feb 27, 2026",
    status: "Healthy",
    latency: "12ms",
    requests: "15.6K/day",
    errorRate: "0.3%",
    features: [
      { name: "company_size", importance: 0.28, driftStatus: "Stable" },
      { name: "engagement_score", importance: 0.24, driftStatus: "Stable" },
      { name: "industry_fit", importance: 0.2, driftStatus: "Stable" },
      { name: "budget_signal", importance: 0.16, driftStatus: "Stable" },
      { name: "intent_keywords", importance: 0.12, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 17", accuracy: 86, latency: 11 },
      { date: "Feb 19", accuracy: 86, latency: 12 },
      { date: "Feb 21", accuracy: 86, latency: 12 },
      { date: "Feb 23", accuracy: 86, latency: 12 },
      { date: "Feb 25", accuracy: 86, latency: 12 },
      { date: "Feb 27", accuracy: 86, latency: 12 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Add website visit recency feature",
        description: "Incorporating recency-weighted website visit data could improve qualification accuracy by ~2% for warm leads.",
        impact: "Medium",
        type: "optimization",
      },
      {
        id: 2,
        title: "Calibrate score thresholds per segment",
        description: "Enterprise vs SMB leads have different conversion patterns. Segment-specific thresholds would reduce false positives by 15%.",
        impact: "High",
        type: "config",
      },
    ],
  },
  "revenue-forecaster": {
    name: "Revenue Forecaster",
    accuracy: "90%",
    drift: "Low",
    lastDeployed: "Mar 2, 2026",
    status: "Healthy",
    latency: "95ms",
    requests: "4.8K/day",
    errorRate: "0.2%",
    features: [
      { name: "pipeline_value", importance: 0.3, driftStatus: "Stable" },
      { name: "seasonal_index", importance: 0.22, driftStatus: "Stable" },
      { name: "win_rate_trend", importance: 0.2, driftStatus: "Stable" },
      { name: "macro_indicator", importance: 0.16, driftStatus: "Stable" },
      { name: "sales_velocity", importance: 0.12, driftStatus: "Stable" },
    ],
    recentMetrics: [
      { date: "Feb 20", accuracy: 89, latency: 92 },
      { date: "Feb 22", accuracy: 90, latency: 93 },
      { date: "Feb 24", accuracy: 90, latency: 94 },
      { date: "Feb 26", accuracy: 90, latency: 95 },
      { date: "Feb 28", accuracy: 90, latency: 95 },
      { date: "Mar 2", accuracy: 90, latency: 95 },
    ],
    agentSuggestions: [
      {
        id: 1,
        title: "Incorporate deal stage velocity",
        description: "Adding deal stage transition speed as a feature could improve forecast accuracy by ~1.5% for mid-quarter predictions.",
        impact: "Medium",
        type: "optimization",
      },
      {
        id: 2,
        title: "Enable ensemble with ARIMA fallback",
        description: "Blending Prophet with ARIMA for short-term forecasts could reduce MAPE by 8% in volatile quarters.",
        impact: "Medium",
        type: "retrain",
      },
    ],
  },
};

// Fallback for any model not specifically defined
function getModelDetail(slug: string) {
  return modelDetails[slug] || modelDetails["demand-planner"];
}

function toSlug(name: string) {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export default function MonitorDetail() {
  const { modelSlug } = useParams();
  const navigate = useNavigate();
  const model = getModelDetail(modelSlug || "");
  const [appliedSuggestions, setAppliedSuggestions] = useState<Set<number>>(new Set());
  const [showRightPanel, setShowRightPanel] = useState(false);

  const handleApply = (id: number) => {
    setAppliedSuggestions((prev) => new Set(prev).add(id));
  };

  const typeIcon = (type: string) => {
    switch (type) {
      case "retrain":
        return <RefreshCw className="w-4 h-4" />;
      case "config":
        return <Settings2 className="w-4 h-4" />;
      case "optimization":
        return <Lightbulb className="w-4 h-4" />;
      case "alert":
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Settings2 className="w-4 h-4" />;
    }
  };

  const typeColor = (type: string) => {
    switch (type) {
      case "retrain":
        return "text-blue-600 bg-blue-50";
      case "config":
        return "text-purple-600 bg-purple-50";
      case "optimization":
        return "text-amber-600 bg-amber-50";
      case "alert":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const impactColor = (impact: string) => {
    switch (impact) {
      case "High":
        return "text-red-600 bg-red-50 border-red-200";
      case "Medium":
        return "text-amber-600 bg-amber-50 border-amber-200";
      case "Low":
        return "text-green-600 bg-green-50 border-green-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const driftColor = (status: string) => {
    switch (status) {
      case "Drifting":
        return "text-red-600";
      case "Minor Shift":
        return "text-amber-600";
      default:
        return "text-green-600";
    }
  };

  // Simple sparkline-like bar chart
  const maxAccuracy = Math.max(...model.recentMetrics.map((m) => m.accuracy));
  const minAccuracy = Math.min(...model.recentMetrics.map((m) => m.accuracy));
  const range = maxAccuracy - minAccuracy || 1;

  return (
    <div className="flex h-full relative">
      {/* Main content */}
      <div className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                model.status === "Alert" ? "bg-red-100" : model.status === "Healthy" ? "bg-green-100" : "bg-amber-100"
              }`}
            >
              {model.status === "Alert" ? (
                <AlertTriangle className="w-5 h-5 text-red-600" />
              ) : model.status === "Healthy" ? (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              ) : (
                <Eye className="w-5 h-5 text-amber-600" />
              )}
            </div>
            <div>
              <h1 className="text-foreground">{model.name}</h1>
              <p className="text-[13px] text-muted-foreground mt-0.5">
                Monitoring overview &middot; Last deployed {model.lastDeployed}
              </p>
            </div>
            <span
              className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] border ${
                model.status === "Alert"
                  ? "bg-red-50 border-red-200 text-red-700"
                  : model.status === "Healthy"
                  ? "bg-green-50 border-green-200 text-green-700"
                  : "bg-amber-50 border-amber-200 text-amber-700"
              }`}
              style={{ fontWeight: 500 }}
            >
              {model.status === "Alert" ? (
                <AlertTriangle className="w-3.5 h-3.5" />
              ) : model.status === "Healthy" ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
              {model.status}
            </span>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            {
              label: "Accuracy",
              value: model.accuracy,
              icon: <BarChart3 className="w-4 h-4 text-indigo-500" />,
              trend: model.status === "Alert" ? "-13%" : "-3.2%",
              trendDown: true,
            },
            {
              label: "Drift Score",
              value: model.drift,
              icon: <Activity
                className={`w-4 h-4 ${
                  model.drift === "High" ? "text-red-500" : "text-amber-500"
                }`}
              />,
              trend: model.drift === "High" ? "Critical risk" : "Medium risk",
              trendDown: model.drift === "High",
            },
            {
              label: "Avg Latency",
              value: model.latency,
              icon: <Clock className="w-4 h-4 text-blue-500" />,
              trend: model.status === "Alert" ? "+34ms" : "+7ms",
              trendDown: true,
            },
            {
              label: "Daily Requests",
              value: model.requests,
              icon: <Layers className="w-4 h-4 text-green-500" />,
              trend: model.errorRate + " error rate",
              trendDown: parseFloat(model.errorRate) >= 1.0,
            },
          ].map((m) => (
            <div key={m.label} className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                {m.icon}
                <p className="text-[12px] text-muted-foreground">{m.label}</p>
              </div>
              <p className="text-[22px]" style={{ fontWeight: 600 }}>
                {m.value}
              </p>
              <p
                className={`text-[12px] mt-1 flex items-center gap-1 ${
                  m.trendDown ? "text-red-600" : "text-muted-foreground"
                }`}
              >
                {m.trendDown && <TrendingDown className="w-3 h-3" />}
                {m.trend}
              </p>
            </div>
          ))}
        </div>

        {/* Accuracy Trend */}
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px]" style={{ fontWeight: 600 }}>
              Accuracy & Latency Trend
            </h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-[2px] bg-indigo-500 rounded" />
                <span className="text-[11px] text-muted-foreground">Accuracy (%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-[2px] bg-amber-400 rounded" />
                <span className="text-[11px] text-muted-foreground">Latency (ms)</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={model.recentMetrics} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="accuracyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                domain={[minAccuracy - 2, maxAccuracy + 2]}
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${v}%`}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${v}ms`}
              />
              <Tooltip
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 10,
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                }}
                formatter={(value: number, name: string) =>
                  name === "accuracy" ? [`${value}%`, "Accuracy"] : [`${value}ms`, "Latency"]
                }
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="accuracy"
                stroke="#6366f1"
                strokeWidth={2.5}
                fill="url(#accuracyGrad)"
                dot={{ r: 4, fill: "#6366f1", strokeWidth: 2, stroke: "#fff" }}
                activeDot={{ r: 6, fill: "#6366f1", strokeWidth: 2, stroke: "#fff" }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="latency"
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="5 3"
                dot={{ r: 3, fill: "#f59e0b", strokeWidth: 2, stroke: "#fff" }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Feature Importance & Drift */}
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <h3 className="text-[14px] mb-4" style={{ fontWeight: 600 }}>
            Feature Importance & Drift Status
          </h3>
          <div className="space-y-3">
            {model.features.map((f) => (
              <div key={f.name} className="flex items-center gap-4">
                <code className="text-[12px] bg-muted/60 px-2 py-1 rounded w-48 shrink-0">
                  {f.name}
                </code>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${f.importance * 100}%` }}
                  />
                </div>
                <span className="text-[12px] text-muted-foreground w-12 text-right tabular-nums">
                  {(f.importance * 100).toFixed(0)}%
                </span>
                <span
                  className={`text-[11px] w-24 text-right ${driftColor(f.driftStatus)}`}
                  style={{ fontWeight: 500 }}
                >
                  {f.driftStatus === "Drifting" && <AlertTriangle className="w-3 h-3 inline mr-1" />}
                  {f.driftStatus}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Agent Suggestions - Actions */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Bot className="w-4 h-4 text-indigo-600" />
            </div>
            <h3 className="text-[14px]" style={{ fontWeight: 600 }}>
              AI Agent Suggestions
            </h3>
            <span className="text-[11px] text-muted-foreground ml-1">
              {model.agentSuggestions.length} recommendations
            </span>
          </div>
          <div className="space-y-3">
            {model.agentSuggestions.map((s) => {
              const isApplied = appliedSuggestions.has(s.id);
              return (
                <div
                  key={s.id}
                  className={`border rounded-xl p-4 transition-all ${
                    isApplied
                      ? "border-green-200 bg-green-50/50"
                      : "border-border hover:border-indigo-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${typeColor(
                        s.type
                      )}`}
                    >
                      {typeIcon(s.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[13px]" style={{ fontWeight: 600 }}>
                          {s.title}
                        </span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full border ${impactColor(
                            s.impact
                          )}`}
                          style={{ fontWeight: 500 }}
                        >
                          {s.impact} Impact
                        </span>
                      </div>
                      <p className="text-[13px] text-muted-foreground leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                    <div className="shrink-0 ml-2">
                      {isApplied ? (
                        <span className="inline-flex items-center gap-1.5 text-[12px] text-green-700 bg-green-100 px-3 py-1.5 rounded-lg" style={{ fontWeight: 500 }}>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Applied
                        </span>
                      ) : (
                        <button
                          onClick={() => handleApply(s.id)}
                          className="inline-flex items-center gap-1.5 text-[12px] text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                          style={{ fontWeight: 500 }}
                        >
                          Apply
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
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
      <div className="w-80 shrink-0 border-l border-border bg-card p-6 flex flex-col">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Bot className="w-4.5 h-4.5 text-indigo-600" />
            </div>
            <h3 className="text-[15px]">Agent Analysis</h3>
          </div>
          <button
            onClick={() => setShowRightPanel(false)}
            className="p-1.5 rounded-md hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
            title="Hide panel"
          >
            <PanelRightClose className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 flex-1">
          {/* Principle: Transparency */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-4 h-4 text-indigo-600" />
              <span className="text-[12px] text-indigo-700" style={{ fontWeight: 600 }}>
                Transparency
              </span>
            </div>
            <p className="text-[12px] text-indigo-800 leading-relaxed">
              All monitoring metrics are computed from production inference logs. Drift scores use
              PSI (Population Stability Index) against the training distribution.
            </p>
          </div>

          {/* Principle: Human-in-the-loop */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Settings2 className="w-4 h-4 text-amber-600" />
              <span className="text-[12px] text-amber-700" style={{ fontWeight: 600 }}>
                Human-in-the-Loop
              </span>
            </div>
            <p className="text-[12px] text-amber-800 leading-relaxed">
              Each suggestion requires explicit approval before any changes are applied.
              You control which optimizations to accept.
            </p>
          </div>

          {/* Principle: Explainability */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4 text-green-600" />
              <span className="text-[12px] text-green-700" style={{ fontWeight: 600 }}>
                Explainability
              </span>
            </div>
            <p className="text-[12px] text-green-800 leading-relaxed">
              Suggestions include expected impact estimates and reasoning based on feature
              drift analysis and historical performance patterns.
            </p>
          </div>

          {/* Model Context */}
          <div className={`border rounded-xl p-4 ${
            model.status === "Alert"
              ? "bg-red-50 border-red-200"
              : model.status === "Healthy"
              ? "bg-green-50 border-green-200"
              : "bg-muted/40 border-border"
          }`}>
            <p className={`text-[12px] mb-1 ${
              model.status === "Alert" ? "text-red-700" : model.status === "Healthy" ? "text-green-700" : "text-muted-foreground"
            }`} style={{ fontWeight: 500 }}>
              Agent Reasoning
            </p>
            <p className={`text-[12px] leading-relaxed ${
              model.status === "Alert" ? "text-red-800" : model.status === "Healthy" ? "text-green-800" : "text-foreground"
            }`}>
              {model.status === "Alert"
                ? "This model has crossed the alert threshold with a sharp accuracy decline of 13% in 10 days. Two key features are actively drifting. Immediate retraining and threshold adjustment are strongly recommended."
                : model.status === "Healthy"
                ? "This model is performing within expected parameters. All features are stable with no significant drift detected. Optional optimizations are available to further improve performance."
                : "This model shows gradual accuracy decline correlated with feature drift in production data. Proactive adjustments are recommended before the model reaches alert threshold."}
            </p>
          </div>

          {/* Backend Activity */}
          <BackendReasoning
            title="Backend Activity"
            blocks={monitorDetailBlocks}
          />
        </div>

        <div className="mt-auto pt-6 border-t border-border">
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            All applied changes are logged in the Audit Trail. Changes can be
            reverted at any time.
          </p>
        </div>
      </div>
      )}
    </div>
  );
}