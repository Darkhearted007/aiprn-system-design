import { motion } from 'framer-motion';
import { Users, Briefcase, Shield, Code, Wrench, Headphones, ChevronRight, Globe } from 'lucide-react';
import { staffingPlan } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const typeColors: Record<string, string> = {
  'Executive': 'bg-emerald-500/20 text-emerald-400',
  'Engineering': 'bg-blue-500/20 text-blue-400',
  'Security': 'bg-red-500/20 text-red-400',
  'Operations': 'bg-amber-500/20 text-amber-400',
  'Commercial': 'bg-violet-500/20 text-violet-400',
  'Management': 'bg-cyan-500/20 text-cyan-400',
};

export default function StaffingPlan() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Staffing Plan</h1>
        <p className="text-slate-400">Organizational structure and hiring roadmap</p>
      </motion.div>

      {/* Org Structure Overview */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Users className="w-6 h-6 text-emerald-400" />
          Organizational Structure
        </h2>
        <div className="glass-panel p-6">
          <div className="flex flex-col items-center">
            <div className="bg-slate-700 px-6 py-3 rounded-lg text-white font-semibold mb-4">
              Board of Directors
            </div>
            <div className="w-px h-6 bg-slate-600" />
            <div className="flex gap-8 mb-4">
              <div className="bg-emerald-500/20 border border-emerald-500/30 px-4 py-2 rounded-lg text-emerald-400 text-sm font-medium">
                CEO
              </div>
            </div>
            <div className="w-px h-6 bg-slate-600" />
            <div className="grid grid-cols-3 gap-4 mb-4">
              {['CTO', 'CSO', 'COO'].map((role) => (
                <div key={role} className="bg-blue-500/20 border border-blue-500/30 px-4 py-2 rounded-lg text-blue-400 text-sm font-medium text-center">
                  {role}
                </div>
              ))}
            </div>
            <div className="w-px h-6 bg-slate-600" />
            <div className="grid grid-cols-4 gap-3">
              {[
                { name: 'Engineering', icon: Code },
                { name: 'Security', icon: Shield },
                { name: 'Operations', icon: Wrench },
                { name: 'Commercial', icon: Headphones },
              ].map((dept) => (
                <div key={dept.name} className="bg-slate-700/50 px-3 py-2 rounded-lg text-slate-300 text-xs font-medium text-center">
                  {dept.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* MVP Staffing */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Briefcase className="w-6 h-6 text-emerald-400" />
          MVP Staffing ({staffingPlan.mvp.total} FTE)
        </h2>
        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/50">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Role</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Type</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-medium">Count</th>
                </tr>
              </thead>
              <tbody>
                {staffingPlan.mvp.breakdown.map((role) => (
                  <tr key={role.role} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 px-4 text-white font-medium">{role.role}</td>
                    <td className="py-3 px-4">
                      <span className={`badge ${typeColors[role.type] || 'bg-slate-500/20 text-slate-400'}`}>
                        {role.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-300">{role.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* Regional Expansion */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <ChevronRight className="w-6 h-6 text-blue-400" />
          Regional Expansion ({staffingPlan.regional.total} FTE)
        </h2>
        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/50">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Additional Roles</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Type</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-medium">Count</th>
                </tr>
              </thead>
              <tbody>
                {staffingPlan.regional.additional.map((role) => (
                  <tr key={role.role} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 px-4 text-white font-medium">{role.role}</td>
                    <td className="py-3 px-4">
                      <span className={`badge ${typeColors[role.type] || 'bg-slate-500/20 text-slate-400'}`}>
                        {role.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-300">{role.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* Continental Expansion */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Globe className="w-6 h-6 text-violet-400" />
          Continental Scale ({staffingPlan.continental.total} FTE)
        </h2>
        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/50">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Additional Roles</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Type</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-medium">Count</th>
                </tr>
              </thead>
              <tbody>
                {staffingPlan.continental.additional.map((role) => (
                  <tr key={role.role} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 px-4 text-white font-medium">{role.role}</td>
                    <td className="py-3 px-4">
                      <span className={`badge ${typeColors[role.type] || 'bg-slate-500/20 text-slate-400'}`}>
                        {role.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-300">{role.count}</td>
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
