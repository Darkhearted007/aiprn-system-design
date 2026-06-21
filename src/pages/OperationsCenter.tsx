import { motion } from 'framer-motion';
import { Monitor, LayoutDashboard, Activity, Shield, Leaf, Cpu, Users, AlertTriangle } from 'lucide-react';
import { dashboardSpecs } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function OperationsCenter() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Operations Center Design</h1>
        <p className="text-slate-400">Command center dashboards for every role and function</p>
      </motion.div>

      {/* Dashboard Overview */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <LayoutDashboard className="w-6 h-6 text-emerald-400" />
          Dashboard Specifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dashboardSpecs.map((dash, index) => {
            const icons = [Shield, Activity, Cpu, Leaf];
            const Icon = icons[index];
            const colors = ['emerald', 'blue', 'violet', 'amber'];
            const color = colors[index];
            return (
              <motion.div key={dash.name} variants={fadeIn} className={`glass-panel p-6 border-t-4 border-${color}-500`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg bg-${color}-500/10`}>
                    <Icon className={`w-6 h-6 text-${color}-400`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{dash.name}</h3>
                    <p className="text-xs text-slate-400">{dash.audience}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Key Metrics</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {dash.kpis.map((kpi) => (
                        <span key={kpi} className="px-2 py-1 rounded-md bg-slate-700/50 text-xs text-slate-300">
                          {kpi}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Refresh Rate</span>
                    <span className="text-white">{dash.refresh}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Devices</span>
                    <span className="text-white">{dash.devices}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Command Center Layout */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Monitor className="w-6 h-6 text-emerald-400" />
          Command Center Physical Design
        </h2>
        <div className="glass-panel p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-slate-900 rounded-lg p-6 border border-slate-700">
                <div className="text-center mb-4">
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Front Wall - Video Wall</span>
                </div>
                <div className="grid grid-cols-4 gap-2 mb-6">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="aspect-video bg-slate-800 rounded border border-slate-700 flex items-center justify-center">
                      <span className="text-xs text-slate-600">Screen {i + 1}</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="h-24 bg-slate-800 rounded border border-slate-700 flex items-center justify-center mb-2">
                      <span className="text-xs text-slate-600">Operator 1</span>
                    </div>
                    <span className="text-xs text-slate-500">L1 Analyst</span>
                  </div>
                  <div className="text-center">
                    <div className="h-24 bg-slate-800 rounded border border-slate-700 flex items-center justify-center mb-2">
                      <span className="text-xs text-slate-600">Operator 2</span>
                    </div>
                    <span className="text-xs text-slate-500">L1 Analyst</span>
                  </div>
                  <div className="text-center">
                    <div className="h-24 bg-slate-800 rounded border border-slate-700 flex items-center justify-center mb-2">
                      <span className="text-xs text-slate-600">Operator 3</span>
                    </div>
                    <span className="text-xs text-slate-500">L2 Investigator</span>
                  </div>
                </div>
                <div className="mt-4 flex justify-center">
                  <div className="w-1/2 h-16 bg-slate-800 rounded border border-slate-700 flex items-center justify-center">
                    <span className="text-xs text-slate-600">Supervisor Station</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="glass-panel p-4">
                <h3 className="font-semibold text-white mb-2">Room Specifications</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Dimensions</span>
                    <span className="text-white">8m x 6m x 3m</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Video Wall</span>
                    <span className="text-white">12x 55" FHD, 4x3 grid</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Operator Stations</span>
                    <span className="text-white">6 dual-monitor workstations</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Acoustics</span>
                    <span className="text-white">Sound-treated, NC-35</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">HVAC</span>
                    <span className="text-white">Dedicated, 22°C ±1°C</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Power</span>
                    <span className="text-white">Dual UPS + generator</span>
                  </div>
                </div>
              </div>
              <div className="glass-panel p-4">
                <h3 className="font-semibold text-white mb-2">Shift Structure</h3>
                <div className="space-y-2">
                  {[
                    { shift: 'Day Shift', time: '06:00 - 18:00', staff: '4 operators + 1 supervisor' },
                    { shift: 'Night Shift', time: '18:00 - 06:00', staff: '3 operators + 1 supervisor' },
                    { shift: 'Weekend', time: '24h coverage', staff: '2 operators + 1 supervisor' },
                  ].map((s) => (
                    <div key={s.shift} className="border-l-2 border-emerald-500 pl-3">
                      <div className="text-sm font-medium text-white">{s.shift}</div>
                      <div className="text-xs text-slate-400">{s.time}</div>
                      <div className="text-xs text-slate-500">{s.staff}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Alert Escalation */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <AlertTriangle className="w-6 h-6 text-emerald-400" />
          Alert Escalation Matrix
        </h2>
        <div className="glass-panel p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Severity</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Response Time</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Notification</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { severity: 'Critical', time: '< 1 min', notify: 'SOC + Mobile + SMS + Voice', action: 'Immediate dispatch, supervisor alert, incident log' },
                  { severity: 'High', time: '< 3 min', notify: 'SOC + Mobile + SMS', action: 'Dispatch patrol, operator investigation' },
                  { severity: 'Medium', time: '< 10 min', notify: 'SOC + Mobile', action: 'Operator review, scheduled patrol check' },
                  { severity: 'Low', time: '< 30 min', notify: 'SOC dashboard', action: 'Log for trend analysis, no immediate action' },
                  { severity: 'Info', time: 'N/A', notify: 'Dashboard only', action: 'Analytics, model training, reporting' },
                ].map((row) => (
                  <tr key={row.severity} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 px-4">
                      <span className={`badge ${
                        row.severity === 'Critical' ? 'badge-danger' :
                        row.severity === 'High' ? 'badge-warning' :
                        row.severity === 'Medium' ? 'badge-info' :
                        'badge-success'
                      }`}>{row.severity}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{row.time}</td>
                    <td className="py-3 px-4 text-slate-300">{row.notify}</td>
                    <td className="py-3 px-4 text-slate-300 text-xs">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
