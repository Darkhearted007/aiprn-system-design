import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, Globe, Cpu, Users, TrendingUp, Zap, Server, Radio,
  Activity, Lock, Eye, Leaf, Map, Brain, Database
} from 'lucide-react';
import MetricCard from '../components/MetricCard';
import { executiveMetrics } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function ExecutiveOverview() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="space-y-8"
    >
      {/* Hero Section */}
      <motion.div variants={fadeIn} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border border-slate-700/50 p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-10 h-10 text-emerald-400" />
            <div>
              <h1 className="text-3xl font-bold text-white">AIPRN Architecture Blueprint</h1>
              <p className="text-slate-400">African Infrastructure Protection & Resilience Network</p>
            </div>
          </div>
          <p className="text-slate-300 max-w-3xl leading-relaxed">
            A world-class infrastructure intelligence platform designed to protect and monitor large estates, universities, 
            industrial parks, mining operations, and energy infrastructure across Africa. Built from day one for African 
            operating environments — unreliable power, limited bandwidth, extreme weather — and architected to scale from 
            a single estate to a pan-Acontinental network.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <span className="badge badge-success">MVP Budget: ₦500M</span>
            <span className="badge badge-info">Target: 10-12 km²</span>
            <span className="badge badge-warning">Open Source First</span>
            <span className="badge badge-info">Africa-Built</span>
          </div>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Activity className="w-6 h-6 text-emerald-400" />
          MVP Target Metrics
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard
            title="Estate Coverage"
            value={executiveMetrics.estateSize}
            subtitle="University of Ibadan scale"
            icon={<Map className="w-5 h-5" />}
            variant="default"
          />
          <MetricCard
            title="Camera Network"
            value={executiveMetrics.cameraCount}
            subtitle="PTZ, thermal, ANPR, fixed"
            icon={<Eye className="w-5 h-5" />}
            variant="default"
          />
          <MetricCard
            title="Edge Compute Nodes"
            value={executiveMetrics.edgeNodes}
            subtitle="Solar-powered, AI-enabled"
            icon={<Cpu className="w-5 h-5" />}
            variant="default"
          />
          <MetricCard
            title="IoT Sensors"
            value={executiveMetrics.sensorCount}
            subtitle="Environmental + security"
            icon={<Radio className="w-5 h-5" />}
            variant="default"
          />
          <MetricCard
            title="Target Uptime"
            value={executiveMetrics.coverageUptime}
            subtitle="Across all subsystems"
            icon={<Zap className="w-5 h-5" />}
            variant="success"
          />
          <MetricCard
            title="Response Time"
            value={executiveMetrics.responseTime}
            subtitle="Alert to operator dispatch"
            icon={<Activity className="w-5 h-5" />}
            variant="success"
          />
          <MetricCard
            title="Daily Data Volume"
            value={executiveMetrics.dataThroughput}
            subtitle="Ingested and processed"
            icon={<Database className="w-5 h-5" />}
            variant="info"
          />
          <MetricCard
            title="Total Budget"
            value={executiveMetrics.targetBudget}
            subtitle="MVP deployment"
            icon={<TrendingUp className="w-5 h-5" />}
            variant="warning"
          />
        </div>
      </motion.div>

      {/* System Objectives */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Globe className="w-6 h-6 text-emerald-400" />
          System Objectives
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Eye, title: 'Infrastructure Intelligence', desc: 'Real-time monitoring of all physical assets, perimeters, and access points with AI-enhanced detection.' },
            { icon: Leaf, title: 'Environmental Intelligence', desc: 'Weather, flood, air quality, and water monitoring with predictive risk modeling for African climates.' },
            { icon: Map, title: 'Digital Twin Operations', desc: 'Live 3D model of the estate synchronized with real-world state for spatial decision support.' },
            { icon: Server, title: 'Asset Monitoring', desc: 'Comprehensive CMDB with predictive maintenance, lifecycle tracking, and health scoring.' },
            { icon: Activity, title: 'Incident Management', desc: 'End-to-end incident lifecycle from detection through dispatch, resolution, and post-incident analysis.' },
            { icon: Brain, title: 'Risk Prediction', desc: 'AI-driven risk scoring combining historical data, environmental factors, and real-time threat intelligence.' },
            { icon: Users, title: 'Operational Decision Support', desc: 'Context-aware recommendations delivered to the right operator at the right time, never automating use of force.' },
            { icon: TrendingUp, title: 'Business Scalability', desc: 'Multi-tenant SaaS architecture enabling rapid deployment across new estates, cities, and countries.' },
          ].map((obj, i) => (
            <motion.div
              key={obj.title}
              variants={fadeIn}
              className="glass-panel p-5 hover:border-emerald-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-slate-700/50">
                  <obj.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="font-semibold text-white text-sm">{obj.title}</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{obj.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Architecture at a Glance */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Server className="w-6 h-6 text-emerald-400" />
          Architecture at a Glance
        </h2>
        <div className="glass-panel p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Data Collection</h3>
              <div className="space-y-2">
                {['120+ cameras (4K, thermal, ANPR)', '85+ IoT environmental sensors', '12 edge compute nodes', 'Access control & perimeter systems', 'Drone patrol fleet'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Intelligence & AI</h3>
              <div className="space-y-2">
                {['Computer vision (YOLOv8, ResNet)', 'Predictive maintenance models', 'Risk scoring engine', 'Anomaly detection (LSTM, Isolation Forest)', 'Environmental risk prediction'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wider">Operations & Command</h3>
              <div className="space-y-2">
                {['24/7 Security Operations Center', 'Multi-screen command center', 'Mobile patrol applications', 'Executive dashboards', 'Incident management & dispatch'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Key Constraints */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Lock className="w-6 h-6 text-emerald-400" />
          Design Constraints & Principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel p-5 border-l-4 border-emerald-500">
            <h3 className="font-semibold text-white mb-2">Human-in-the-Loop</h3>
            <p className="text-sm text-slate-400">
              All use-of-force decisions remain with human operators. The platform provides intelligence, recommendations, 
              and alerts — never autonomous action. This is a legal, ethical, and operational imperative.
            </p>
          </div>
          <div className="glass-panel p-5 border-l-4 border-blue-500">
            <h3 className="font-semibold text-white mb-2">Africa-First Engineering</h3>
            <p className="text-sm text-slate-400">
              Designed for unreliable grid power (solar + battery + generator hybrids), limited bandwidth (edge inference, 
              store-and-forward), and extreme environmental conditions (IP67, wide temperature ranges).
            </p>
          </div>
          <div className="glass-panel p-5 border-l-4 border-amber-500">
            <h3 className="font-semibold text-white mb-2">Open Source Foundation</h3>
            <p className="text-sm text-slate-400">
              70%+ of the software stack is open source, reducing license costs and ensuring vendor independence. 
              Proprietary components are limited to specialized AI models and custom integrations.
            </p>
          </div>
          <div className="glass-panel p-5 border-l-4 border-red-500">
            <h3 className="font-semibold text-white mb-2">Multi-Tenant from Day One</h3>
            <p className="text-sm text-slate-400">
              Every architectural decision assumes future multi-tenancy. Data isolation, tenant-aware routing, 
              and per-tenant configuration enable rapid scaling from one estate to thousands.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
