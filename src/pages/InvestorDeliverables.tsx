import { motion } from 'framer-motion';
import { FileText, TrendingUp, Users, Globe, DollarSign, Shield, Award, ChevronRight } from 'lucide-react';
import { investorDeliverables } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function InvestorDeliverables() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Investor Deliverables</h1>
        <p className="text-slate-400">Narrative, market analysis, and fundraising strategy</p>
      </motion.div>

      {/* Investor Narrative */}
      <motion.div variants={fadeIn}>
        <div className="glass-panel p-6 border-l-4 border-emerald-500">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Investor Narrative</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">{investorDeliverables.narrative}</p>
        </div>
      </motion.div>

      {/* Competitive Advantage */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Award className="w-6 h-6 text-emerald-400" />
          Competitive Advantage
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {investorDeliverables.competitiveAdvantage.map((advantage, index) => (
            <motion.div key={index} variants={fadeIn} className="glass-panel p-5 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 flex-shrink-0">
                <Shield className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-sm text-slate-300">{advantage}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Market Opportunity */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <TrendingUp className="w-6 h-6 text-emerald-400" />
          Market Opportunity
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel p-5 text-center">
            <div className="text-3xl font-bold text-emerald-400 mb-1">{investorDeliverables.marketOpportunity.tam}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">TAM (2030)</div>
          </div>
          <div className="glass-panel p-5 text-center">
            <div className="text-3xl font-bold text-blue-400 mb-1">{investorDeliverables.marketOpportunity.sam}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">SAM</div>
          </div>
          <div className="glass-panel p-5 text-center">
            <div className="text-3xl font-bold text-violet-400 mb-1">{investorDeliverables.marketOpportunity.som}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">SOM (5yr)</div>
          </div>
          <div className="glass-panel p-5 text-center">
            <div className="text-3xl font-bold text-amber-400 mb-1">{investorDeliverables.marketOpportunity.growth}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">CAGR</div>
          </div>
        </div>
      </motion.div>

      {/* Go-To-Market */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Globe className="w-6 h-6 text-emerald-400" />
          Go-To-Market Strategy
        </h2>
        <div className="glass-panel p-6">
          <div className="space-y-4">
            {investorDeliverables.goToMarket.map((strategy, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-emerald-400">{index + 1}</span>
                </div>
                <p className="text-sm text-slate-300 pt-1.5">{strategy}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Fundraising Strategy */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <DollarSign className="w-6 h-6 text-emerald-400" />
          Fundraising Strategy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(investorDeliverables.fundraising).map(([round, details]) => {
            const colors: Record<string, string> = {
              seed: 'border-emerald-500',
              seriesA: 'border-blue-500',
              seriesB: 'border-violet-500',
              seriesC: 'border-amber-500',
            };
            return (
              <motion.div key={round} variants={fadeIn} className={`glass-panel p-5 border-t-4 ${colors[round] || 'border-slate-500'}`}>
                <h3 className="text-lg font-semibold text-white capitalize mb-3">{round.replace(/([A-Z])/g, ' $1').trim()}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Amount</span>
                    <span className="text-white font-medium">{details.amount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Timeline</span>
                    <span className="text-white">{details.timeline}</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-700">
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Use of Funds</span>
                  <p className="text-sm text-slate-300 mt-1">{details.use}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
