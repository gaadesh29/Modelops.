import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import ModelMonitoring from "./components/ModelMonitoring";
import RegressionAlert from "./components/RegressionAlert";
import AgentInvestigation from "./components/AgentInvestigation";
import ExperimentSuggestions from "./components/ExperimentSuggestions";
import ExperimentsDashboard from "./components/ExperimentsDashboard";
import ModelConfiguration from "./components/ModelConfiguration";
import DeploymentRecommendation from "./components/DeploymentRecommendation";
import Deployments from "./components/Deployments";
import AuditTrail from "./components/AuditTrail";
import MonitorDetail from "./components/MonitorDetail";
import Models from "./components/Models";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: ModelMonitoring },
      { path: "models", Component: Models },
      { path: "experiments", Component: ExperimentsDashboard },
      { path: "regression-alert", Component: RegressionAlert },
      { path: "agent-investigation", Component: AgentInvestigation },
      { path: "experiment-suggestions", Component: ExperimentSuggestions },
      { path: "model-configuration", Component: ModelConfiguration },
      { path: "deployments", Component: Deployments },
      { path: "deployment-recommendation", Component: DeploymentRecommendation },
      { path: "audit-trail", Component: AuditTrail },
      { path: "monitor/:modelSlug", Component: MonitorDetail },
    ],
  },
]);