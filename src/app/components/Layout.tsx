import { Outlet, NavLink, useLocation, useNavigate } from "react-router";
import {
  BarChart3,
  FlaskConical,
  Rocket,
  Activity,
  Bot,
  Search,
  Bell,
  User,
  BrainCircuit,
  AlertTriangle,
  CheckCircle2,
  Eye,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import teradataLogo from "figma:asset/4605e07fa5513f35931115d156411ccc037b0539.png";
import { SARAH_CHEN_AVATAR } from "./avatars";

const allModels = [
  { name: "Churn Prevention Agent", accuracy: "74%", drift: "High", status: "Alert", route: "/regression-alert" },
  { name: "Fraud Detection Agent", accuracy: "92%", drift: "Low", status: "Healthy", route: "/" },
  { name: "Demand Planning Agent", accuracy: "85%", drift: "Medium", status: "Monitor", route: "/monitor/demand-planning-agent" },
  { name: "Credit Risk Agent", accuracy: "89%", drift: "Low", status: "Healthy", route: "/" },
  { name: "Customer Lifetime Agent", accuracy: "81%", drift: "Medium", status: "Monitor", route: "/monitor/customer-lifetime-agent" },
  { name: "Sentiment Analysis Agent", accuracy: "88%", drift: "Low", status: "Healthy", route: "/" },
  { name: "Price Optimization Agent", accuracy: "79%", drift: "Medium", status: "Monitor", route: "/monitor/price-optimization-agent" },
  { name: "Recommendation Agent", accuracy: "91%", drift: "Low", status: "Healthy", route: "/" },
  { name: "Inventory Management Agent", accuracy: "83%", drift: "Medium", status: "Monitor", route: "/monitor/inventory-management-agent" },
  { name: "Lead Qualification Agent", accuracy: "86%", drift: "Low", status: "Healthy", route: "/" },
  { name: "Claims Processing Agent", accuracy: "76%", drift: "Low", status: "Monitor", route: "/monitor/claims-processing-agent" },
  { name: "Revenue Forecasting Agent", accuracy: "90%", drift: "Low", status: "Healthy", route: "/" },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const navItems = [
    { label: "Monitoring", icon: Activity, to: "/" },
    { label: "Portfolio", icon: BarChart3, to: "/models" },
    { label: "Experiments", icon: FlaskConical, to: "/experiments" },
    { label: "Deployments", icon: Rocket, to: "/deployments" },
    { label: "Activity Logs", icon: Bot, to: "/audit-trail" },
  ];

  const filteredModels = searchQuery.trim()
    ? allModels.filter((m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allModels;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectModel = (model: (typeof allModels)[0]) => {
    setIsSearchOpen(false);
    setSearchQuery("");
    navigate(model.route);
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case "Alert":
        return <AlertTriangle className="w-3.5 h-3.5 text-red-500" />;
      case "Monitor":
        return <Eye className="w-3.5 h-3.5 text-amber-500" />;
      default:
        return <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />;
    }
  };

  const driftColor = (drift: string) => {
    switch (drift) {
      case "High":
        return "text-red-600 bg-red-50";
      case "Medium":
        return "text-amber-600 bg-amber-50";
      default:
        return "text-green-600 bg-green-50";
    }
  };

  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 border-r border-border bg-sidebar flex flex-col">
        <div className="px-4 py-5 border-b border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-[15px] tracking-tight text-foreground" style={{ fontWeight: 700 }}>
                ModelOps
              </span>
              <span className="text-[11px] text-muted-foreground -mt-0.5" style={{ fontWeight: 500 }}>
                Agent
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-r from-muted/50 to-muted/30 rounded-lg px-2.5 py-1.5 border border-border/50">
            <img src={teradataLogo} alt="Teradata" className="w-4 h-4" />
            <span className="text-[9px] text-muted-foreground/80">powered by</span>
            <span className="text-[10px] text-muted-foreground" style={{ fontWeight: 600 }}>
              Teradata
            </span>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-[14px] ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <item.icon className="w-[18px] h-[18px]" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
        <div className="px-4 py-4 border-t border-border">
          <div className="flex items-center gap-3">
            <img
              src={SARAH_CHEN_AVATAR}
              alt="Dr. Sarah Chen"
              className="w-8 h-8 rounded-full object-cover"
            />
            <div>
              <p className="text-[13px]" style={{ fontWeight: 500 }}>Dr. Sarah Chen</p>
              <p className="text-[11px] text-muted-foreground">Lead Data Scientist</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Page content */}
        <main className="flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}