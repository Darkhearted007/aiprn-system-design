import { motion } from 'framer-motion';
import { Map, Target, CheckCircle, Clock, Rocket, Building2, Globe, Landmark, Home } from 'lucide-react';
import { roadmap } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const phaseIcons = [Rocket, Building2, Home, Landmark, Globe];
const phaseColors = ['emerald', 'blue', 'violet', 'amber', 'cyan'];

export default function Roadmap() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Strategic Roadmap</h1>
        <p className="text-slate-400">From single estate to pan-African infrastructure intelligence network</p>
      </motion.div>

      {/* Timeline */}
      <motion.div variants={fadeIn} className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-700" />
        <div className="space-y-8">
          {roadmap.map((phase, index) => {
            const Icon = phaseIcons[index];
            const color = phaseColors[index];
            return (
              <motion.div key={phase.phase} variants={fadeIn} className="relative pl-20">
                {/* Timeline dot */}
                <div className={`absolute left-6 top-0 w-5 h-5 rounded-full bg-${color}-500 border-4 border-slate-800`} />
                
                <div className="glass-panel p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-${color}-500/10 flex-shrink-0`}>
                      <Icon className={`w-6 h-6 text-${color}-400`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-white">{phase.phase}</h3>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-slate-500" />
                          <span className="text-sm text-slate-400">{phase.timeline}</span>
                        </div>
                      </div>
                      <p className="text-slate-400 text-sm mb-4">{phase.focus}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">Key Deliverables</h4>
                          <div className="space-y-1.5">
                            {phase.deliverables.map((d) => (
                              <div key={d} className="flex items-center gap-2 text-sm text-slate-300">
                                <CheckCircle className={`w-3.5 h-3.5 text-${color}-400`} />
                                {d}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">Success Criteria</h4>
                          <div className="flex items-start gap-2">
                            <Target className={`w-4 h-4 text-${color}-400 flex-shrink-0 mt-0.5`} />
                            <p className="text-sm text-slate-300">{phase.success}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 pt-3 border-t border-slate-700">
                        <span className="text-xs text-slate-500">Budget:</span>
                        <span className={`text-sm font-medium text-${color}-400`}>{phase.budget}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
