import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Box,
  Cpu,
  Database,
  Clock,
  ArrowUpRight,
  CircleDot,
  CheckCircle2,
  AlertCircle,
  Play,
} from "lucide-react";

const kpiData = [
  { label: "Active Models", value: "24", change: "+3", trend: "up", icon: Box, color: "indigo" },
  { label: "GPU Utilization", value: "78%", change: "+12%", trend: "up", icon: Cpu, color: "emerald" },
  { label: "Datasets", value: "156", change: "+8", trend: "up", icon: Database, color: "violet" },
  { label: "Avg. Training Time", value: "2.4h", change: "-18%", trend: "down", icon: Clock, color: "amber" },
];

const modelPerformanceData = [
  { epoch: "1", accuracy: 0.72, loss: 0.68, val_accuracy: 0.69, val_loss: 0.71 },
  { epoch: "5", accuracy: 0.81, loss: 0.48, val_accuracy: 0.78, val_loss: 0.52 },
  { epoch: "10", accuracy: 0.87, loss: 0.32, val_accuracy: 0.84, val_loss: 0.38 },
  { epoch: "15", accuracy: 0.91, loss: 0.22, val_accuracy: 0.88, val_loss: 0.28 },
  { epoch: "20", accuracy: 0.93, loss: 0.16, val_accuracy: 0.90, val_loss: 0.24 },
  { epoch: "25", accuracy: 0.94, loss: 0.13, val_accuracy: 0.91, val_loss: 0.21 },
  { epoch: "30", accuracy: 0.95, loss: 0.11, val_accuracy: 0.92, val_loss: 0.19 },
];

const resourceUsageData = [
  { time: "00:00", gpu: 45, cpu: 32, memory: 56 },
  { time: "04:00", gpu: 62, cpu: 48, memory: 61 },
  { time: "08:00", gpu: 78, cpu: 65, memory: 72 },
  { time: "12:00", gpu: 85, cpu: 71, memory: 78 },
  { time: "16:00", gpu: 92, cpu: 82, memory: 85 },
  { time: "20:00", gpu: 73, cpu: 58, memory: 68 },
  { time: "Now", gpu: 78, cpu: 61, memory: 71 },
];

const modelTypeData = [
  { name: "NLP", value: 35, color: "#6366f1" },
  { name: "Vision", value: 28, color: "#8b5cf6" },
  { name: "Tabular", value: 22, color: "#a78bfa" },
  { name: "Time Series", value: 15, color: "#c4b5fd" },
];

const recentExperiments = [
  { name: "BERT Fine-tuning v3.2", status: "completed", accuracy: "94.2%", duration: "1h 23m", user: "SC" },
  { name: "ResNet-50 Transfer", status: "running", accuracy: "—", duration: "45m", user: "AK" },
  { name: "XGBoost Churn Model", status: "completed", accuracy: "91.8%", duration: "12m", user: "MJ" },
  { name: "GPT Summarizer v2", status: "failed", accuracy: "—", duration: "2h 10m", user: "SC" },
  { name: "LightGBM Fraud Det.", status: "completed", accuracy: "96.1%", duration: "8m", user: "RP" },
];

const statusIcons: Record<string, typeof CheckCircle2> = {
  completed: CheckCircle2,
  running: Play,
  failed: AlertCircle,
};

const statusColors: Record<string, string> = {
  completed: "text-emerald-500",
  running: "text-blue-500",
  failed: "text-red-500",
};

const colorMap: Record<string, { bg: string; icon: string; badge: string }> = {
  indigo: { bg: "bg-indigo-50", icon: "text-indigo-600", badge: "bg-indigo-100 text-indigo-700" },
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-600", badge: "bg-emerald-100 text-emerald-700" },
  violet: { bg: "bg-violet-50", icon: "text-violet-600", badge: "bg-violet-100 text-violet-700" },
  amber: { bg: "bg-amber-50", icon: "text-amber-600", badge: "bg-amber-100 text-amber-700" },
};

export default function Dashboard() {
  return (
    <div className="p-8 space-y-6 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#0f0f1a]">Dashboard</h1>
          <p className="text-[14px] text-muted-foreground mt-1">
            Overview of your ML operations and model performance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select className="px-3 py-2 rounded-lg border border-border bg-white text-[13px] text-foreground">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
          <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-[13px] hover:bg-indigo-700 transition-colors flex items-center gap-2">
            <Play className="w-3.5 h-3.5" />
            New Experiment
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {kpiData.map((kpi) => {
          const colors = colorMap[kpi.color];
          return (
            <div key={kpi.label} className="bg-white rounded-xl border border-border p-5">
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
                  <kpi.icon className={`w-5 h-5 ${colors.icon}`} />
                </div>
                <span className={`text-[12px] px-2 py-0.5 rounded-full ${colors.badge} flex items-center gap-1`}>
                  {kpi.trend === "up" ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {kpi.change}
                </span>
              </div>
              <p className="text-[28px] text-[#0f0f1a] mt-3 tracking-tight">{kpi.value}</p>
              <p className="text-[13px] text-muted-foreground mt-0.5">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Model Performance */}
        <div className="col-span-2 bg-white rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[#0f0f1a]">Model Performance</h3>
              <p className="text-[13px] text-muted-foreground mt-0.5">Training vs Validation Accuracy</p>
            </div>
            <div className="flex items-center gap-4 text-[12px]">
              <span className="flex items-center gap-1.5">
                <CircleDot className="w-3 h-3 text-indigo-500" /> Train Acc
              </span>
              <span className="flex items-center gap-1.5">
                <CircleDot className="w-3 h-3 text-violet-400" /> Val Acc
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={modelPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="epoch" tick={{ fontSize: 12 }} stroke="#999" />
              <YAxis tick={{ fontSize: 12 }} stroke="#999" domain={[0.6, 1]} />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                  fontSize: "12px",
                }}
              />
              <Line type="monotone" dataKey="accuracy" stroke="#6366f1" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="val_accuracy" stroke="#a78bfa" strokeWidth={2} dot={false} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Model Distribution */}
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-[#0f0f1a]">Model Distribution</h3>
          <p className="text-[13px] text-muted-foreground mt-0.5">By model type</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={modelTypeData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {modelTypeData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {modelTypeData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-[13px]">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="text-muted-foreground">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resource Usage & Recent Experiments */}
      <div className="grid grid-cols-3 gap-4">
        {/* Resource Usage */}
        <div className="bg-white rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[#0f0f1a]">Resource Usage</h3>
              <p className="text-[13px] text-muted-foreground mt-0.5">24h compute overview</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={resourceUsageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#999" />
              <YAxis tick={{ fontSize: 11 }} stroke="#999" />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
              <Area type="monotone" dataKey="gpu" stroke="#6366f1" fill="#6366f1" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="cpu" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.08} strokeWidth={1.5} />
              <Area type="monotone" dataKey="memory" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.05} strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-3 text-[12px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-500" /> GPU
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-violet-500" /> CPU
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-violet-300" /> Memory
            </span>
          </div>
        </div>

        {/* Recent Experiments */}
        <div className="col-span-2 bg-white rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[#0f0f1a]">Recent Experiments</h3>
              <p className="text-[13px] text-muted-foreground mt-0.5">Latest training runs</p>
            </div>
            <button className="text-[13px] text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left pb-3 text-[12px] text-muted-foreground uppercase tracking-wider">Experiment</th>
                  <th className="text-left pb-3 text-[12px] text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="text-left pb-3 text-[12px] text-muted-foreground uppercase tracking-wider">Accuracy</th>
                  <th className="text-left pb-3 text-[12px] text-muted-foreground uppercase tracking-wider">Duration</th>
                  <th className="text-left pb-3 text-[12px] text-muted-foreground uppercase tracking-wider">Owner</th>
                </tr>
              </thead>
              <tbody>
                {recentExperiments.map((exp) => {
                  const StatusIcon = statusIcons[exp.status];
                  return (
                    <tr key={exp.name} className="border-b border-border/50 last:border-0 hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 text-[13px] text-[#0f0f1a]">{exp.name}</td>
                      <td className="py-3">
                        <span className={`flex items-center gap-1.5 text-[13px] ${statusColors[exp.status]}`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {exp.status}
                        </span>
                      </td>
                      <td className="py-3 text-[13px] text-[#0f0f1a]">{exp.accuracy}</td>
                      <td className="py-3 text-[13px] text-muted-foreground">{exp.duration}</td>
                      <td className="py-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-[10px] text-white">
                          {exp.user}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
