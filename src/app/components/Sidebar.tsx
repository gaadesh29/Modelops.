import { NavLink } from "react-router";
import {
  LayoutDashboard,
  Box,
  FlaskConical,
  Database,
  GitBranch,
  BookOpen,
  Settings,
  Bell,
  ChevronDown,
  BrainCircuit,
} from "lucide-react";

import { SARAH_CHEN_AVATAR } from "./avatars";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/models", icon: Box, label: "Models" },
  { to: "/experiments", icon: FlaskConical, label: "Experiments" },
  { to: "/datasets", icon: Database, label: "Datasets" },
  { to: "/pipelines", icon: GitBranch, label: "Pipelines" },
  { to: "/notebooks", icon: BookOpen, label: "Notebooks" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#0f0f1a] text-white flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-5 flex items-center gap-3 border-b border-white/10">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <BrainCircuit className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-white tracking-tight">DataForge</h2>
          <p className="text-[11px] text-white/40 tracking-wide uppercase">Enterprise ML</p>
        </div>
      </div>

      {/* Workspace Selector */}
      <div className="px-4 py-3">
        <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-emerald-500/20 flex items-center justify-center text-[11px] text-emerald-400">
              P
            </div>
            <span className="text-[13px] text-white/80">Production</span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-white/40" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-0.5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-[14px] ${
                isActive
                  ? "bg-indigo-500/15 text-indigo-300"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5"
              }`
            }
          >
            <item.icon className="w-[18px] h-[18px]" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="px-3 pb-4 space-y-0.5">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/50 hover:text-white/80 hover:bg-white/5 transition-all text-[14px]">
          <Bell className="w-[18px] h-[18px]" />
          Notifications
          <span className="ml-auto w-5 h-5 rounded-full bg-red-500 text-[11px] flex items-center justify-center text-white">
            3
          </span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/50 hover:text-white/80 hover:bg-white/5 transition-all text-[14px]">
          <Settings className="w-[18px] h-[18px]" />
          Settings
        </button>
      </div>

      {/* User */}
      <div className="p-4 border-t border-white/10 flex items-center gap-3">
        <img
          src={SARAH_CHEN_AVATAR}
          alt="Dr. Sarah Chen"
          className="w-8 h-8 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <p className="text-[13px] text-white/90 truncate">Dr. Sarah Chen</p>
          <p className="text-[11px] text-white/40 truncate">Lead Data Scientist</p>
        </div>
      </div>
    </aside>
  );
}