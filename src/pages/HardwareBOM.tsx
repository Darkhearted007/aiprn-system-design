import { motion } from 'framer-motion';
import { Cpu, Camera, CloudRain, Server, Wifi, HardDrive, Monitor, Zap, DollarSign } from 'lucide-react';
import { hardwareBOM, calculateTotalBudget } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const categoryIcons: Record<string, React.ElementType> = {
  'Cameras': Camera,
  'Weather & Environmental': CloudRain,
  'Servers & Compute': Server,
  'Networking': Wifi,
  'Storage': HardDrive,
  'Displays & Command Center': Monitor,
  'Power & UPS': Zap,
};

function formatNaira(amount: number): string {
  if (amount >= 1000000) {
    return `₦${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `₦${(amount / 1000).toFixed(0)}K`;
  }
  return `₦${amount}`;
}

export default function HardwareBOM() {
  const total = calculateTotalBudget();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">MVP Hardware Bill of Materials</h1>
        <p className="text-slate-400">Complete equipment list with estimated pricing for University of Ibadan deployment</p>
      </motion.div>

      {/* Total Budget */}
      <motion.div variants={fadeIn}>
        <div className="glass-panel p-6 border-t-4 border-emerald-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-emerald-500/10">
                <DollarSign className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Total Hardware Cost</h2>
                <p className="text-slate-400">Excluding software licenses, implementation, and training</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-emerald-400">{formatNaira(total)}</div>
              <div className="text-sm text-slate-500">of ₦500M total MVP budget</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${(total / 500000000) * 100}%` }} />
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>Hardware: {((total / 500000000) * 100).toFixed(1)}%</span>
              <span>Remaining: ₦{((500000000 - total) / 1000000).toFixed(1)}M for software, implementation, training</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Category Breakdown */}
      {hardwareBOM.map((category) => {
        const Icon = categoryIcons[category.category] || Cpu;
        const categoryTotal = category.items.reduce((sum, item) => sum + item.totalPrice, 0);
        return (
          <motion.div key={category.category} variants={fadeIn}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title !mb-0">
                <Icon className="w-6 h-6 text-emerald-400" />
                {category.category}
              </h2>
              <span className="text-lg font-bold text-emerald-400">{formatNaira(categoryTotal)}</span>
            </div>
            <div className="glass-panel overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700 bg-slate-800/50">
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Item</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Specs</th>
                      <th className="text-right py-3 px-4 text-slate-400 font-medium">Qty</th>
                      <th className="text-right py-3 px-4 text-slate-400 font-medium">Unit</th>
                      <th className="text-right py-3 px-4 text-slate-400 font-medium">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.items.map((item) => (
                      <tr key={item.name} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                        <td className="py-3 px-4 text-white font-medium">{item.name}</td>
                        <td className="py-3 px-4 text-slate-400 text-xs">{item.specs}</td>
                        <td className="py-3 px-4 text-right text-slate-300">{item.qty}</td>
                        <td className="py-3 px-4 text-right text-slate-300">{formatNaira(item.unitPrice)}</td>
                        <td className="py-3 px-4 text-right text-emerald-400 font-medium">{formatNaira(item.totalPrice)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
