import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, BarChart3, PieChart, Wallet, ArrowUpRight } from 'lucide-react';
import { financialModel } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function formatNaira(amount: number): string {
  if (amount >= 1000000000) {
    return `₦${(amount / 1000000000).toFixed(1)}B`;
  }
  if (amount >= 1000000) {
    return `₦${(amount / 1000000).toFixed(0)}M`;
  }
  if (amount >= 1000) {
    return `₦${(amount / 1000).toFixed(0)}K`;
  }
  return `₦${amount}`;
}

export default function FinancialModel() {
  const mvp = financialModel.mvpBudget;
  const years = [
    { label: 'Year 1', ...financialModel.year1 },
    { label: 'Year 2', ...financialModel.year2 },
    { label: 'Year 3', ...financialModel.year3 },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Financial Model</h1>
        <p className="text-slate-400">Budget breakdown, revenue projections, and scaling economics</p>
      </motion.div>

      {/* MVP Budget */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Wallet className="w-6 h-6 text-emerald-400" />
          MVP Budget Breakdown (₦500M)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(mvp).filter(([k]) => k !== 'total').map(([key, value]) => (
            <motion.div key={key} variants={fadeIn} className="glass-panel p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </div>
              <div className="text-2xl font-bold text-white">{formatNaira(value as number)}</div>
              <div className="mt-2">
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div
                    className="bg-emerald-500 h-1.5 rounded-full"
                    style={{ width: `${((value as number) / mvp.total) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {(((value as number) / mvp.total) * 100).toFixed(1)}% of total
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 3-Year Projection */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <TrendingUp className="w-6 h-6 text-emerald-400" />
          3-Year Financial Projection
        </h2>
        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/50">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Metric</th>
                  {years.map((y) => (
                    <th key={y.label} className="text-right py-3 px-4 text-slate-400 font-medium">{y.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-800">
                  <td className="py-3 px-4 text-white font-medium">CAPEX</td>
                  {years.map((y) => (
                    <td key={y.label} className="py-3 px-4 text-right text-slate-300">{formatNaira(y.capex)}</td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-3 px-4 text-white font-medium">OPEX</td>
                  {years.map((y) => (
                    <td key={y.label} className="py-3 px-4 text-right text-slate-300">{formatNaira(y.opex)}</td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-3 px-4 text-white font-medium">Revenue</td>
                  {years.map((y) => (
                    <td key={y.label} className="py-3 px-4 text-right text-emerald-400">{formatNaira(y.revenue)}</td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800 bg-slate-800/30">
                  <td className="py-3 px-4 text-white font-bold">Net</td>
                  {years.map((y) => (
                    <td key={y.label} className={`py-3 px-4 text-right font-bold ${y.net >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {formatNaira(y.net)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* SaaS Pricing */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <BarChart3 className="w-6 h-6 text-emerald-400" />
          SaaS Pricing Tiers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(financialModel.saasPricing).map(([tier, details]) => {
            const colors = {
              basic: 'border-emerald-500',
              professional: 'border-blue-500',
              enterprise: 'border-violet-500',
            };
            return (
              <motion.div key={tier} variants={fadeIn} className={`glass-panel p-6 border-t-4 ${colors[tier as keyof typeof colors]}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white capitalize">{tier}</h3>
                  <span className="text-2xl font-bold text-emerald-400">{formatNaira(details.price)}<span className="text-sm text-slate-500 font-normal">/mo</span></span>
                </div>
                <p className="text-sm text-slate-400 mb-4">{details.features}</p>
                <div className="pt-4 border-t border-slate-700">
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Target Market</span>
                  <p className="text-sm text-slate-300 mt-1">{details.target}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Revenue Mix */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <PieChart className="w-6 h-6 text-emerald-400" />
          Revenue Model Mix
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-3">Revenue Streams</h3>
            <div className="space-y-3">
              {[
                { label: 'SaaS Subscriptions', value: 40, color: 'bg-emerald-500' },
                { label: 'Managed Services', value: 35, color: 'bg-blue-500' },
                { label: 'Professional Services', value: 25, color: 'bg-amber-500' },
              ].map((stream) => (
                <div key={stream.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300">{stream.label}</span>
                    <span className="text-white font-medium">{stream.value}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className={`${stream.color} h-2 rounded-full`} style={{ width: `${stream.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-3">Service Revenue Details</h3>
            <div className="space-y-3">
              {Object.entries(financialModel.serviceRevenue).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center">
                  <span className="text-sm text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                  <span className="text-sm text-white font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
