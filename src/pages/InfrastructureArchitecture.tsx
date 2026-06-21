import { motion } from 'framer-motion';
import { Server, Wifi, Satellite, Radio, Zap, Cloud, MapPin, HardDrive } from 'lucide-react';
import MermaidDiagram from '../components/MermaidDiagram';
import MetricCard from '../components/MetricCard';
import { infrastructureSpecs, networkTopology } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const infraDiagram = `
flowchart TB
    subgraph "Disaster Recovery"
        DR1[AWS/Azure Multi-Region]
        DR2[Cloud Backup]
        DR3[Cross-Region Replication]
    end

    subgraph "Backup Data Center"
        BDC1[Dell R650 x4]
        BDC2[Synology NAS x2]
        BDC3[Cisco 9300 Switch]
        BDC4[APC UPS 5kVA x2]
    end

    subgraph "Primary Data Center"
        PDC1[Dell R750 x4]
        PDC2[Dell R750xa GPU x2]
        PDC3[Dell PowerStore 500T]
        PDC4[Cisco 9500 Core]
        PDC5[APC Symmetra 40kW]
        PDC6[Cummins 50kVA Gen]
    end

    subgraph "Edge Network"
        EN1[Edge Node 1]
        EN2[Edge Node 2]
        EN3[Edge Node 3]
        EN4[Edge Node ...]
        EN5[Edge Node 12]
    end

    subgraph "Sensor Network"
        SN1[Cameras]
        SN2[Weather Stations]
        SN3[Access Control]
        SN4[Environmental]
        SN5[Drones]
    end

    SN1 --> EN1
    SN2 --> EN1
    SN3 --> EN2
    SN4 --> EN2
    SN5 --> EN4

    EN1 --> PDC4
    EN2 --> PDC4
    EN3 --> PDC4
    EN4 --> PDC4
    EN5 --> PDC4

    PDC4 --> PDC1
    PDC4 --> PDC2
    PDC4 --> PDC3
    PDC4 --> BDC3

    BDC3 --> BDC1
    BDC3 --> BDC2

    PDC3 --> DR2
    BDC2 --> DR2
    DR2 --> DR3
    DR3 --> DR1

    PDC5 --> PDC6
    BDC4 --> BDC5[Backup Gen]
`;

const networkDiagram = `
flowchart LR
    subgraph "Fiber Backbone"
        F1[10Gbps Ring]
        F2[Dual Path]
        F3[15km Coverage]
    end

    subgraph "LTE/5G"
        L1[Multi-Carrier]
        L2[SIM Bonding]
        L3[98% Coverage]
    end

    subgraph "Satellite"
        S1[Starlink/VSAT]
        S2[< 100ms Latency]
        S3[Command Link Backup]
    end

    subgraph "Mesh Network"
        M1[WiFi 6]
        M2[LoRaWAN]
        M3[< 30s Reconvergence]
    end

    F1 --> L1
    L1 --> S1
    S1 --> M1
    M1 --> F1
`;

export default function InfrastructureArchitecture() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Infrastructure Architecture</h1>
        <p className="text-slate-400">Data centers, edge nodes, and resilient communications</p>
      </motion.div>

      {/* Overview Metrics */}
      <motion.div variants={fadeIn} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard title="Primary DC" value={infrastructureSpecs.primaryDC.location} icon={<MapPin className="w-5 h-5" />} />
        <MetricCard title="Backup DC" value={infrastructureSpecs.backupDC.location} icon={<Cloud className="w-5 h-5" />} />
        <MetricCard title="Edge Nodes" value={infrastructureSpecs.edgeNodes.count} subtitle="1 per ~1 km²" icon={<Radio className="w-5 h-5" />} />
        <MetricCard title="DR Site" value="Accra, Ghana" subtitle="Cloud multi-region" icon={<Satellite className="w-5 h-5" />} />
      </motion.div>

      {/* Infrastructure Diagram */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={infraDiagram} title="Infrastructure Topology" />
      </motion.div>

      {/* Network Diagram */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={networkDiagram} title="Communications Network" />
      </motion.div>

      {/* Data Center Specs */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Server className="w-6 h-6 text-emerald-400" />
          Data Center Specifications
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="glass-panel p-6 border-t-4 border-emerald-500">
            <div className="flex items-center gap-3 mb-4">
              <Server className="w-6 h-6 text-emerald-400" />
              <h3 className="text-lg font-semibold text-white">Primary Data Center</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Location</span>
                <span className="text-white">{infrastructureSpecs.primaryDC.location}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Servers</span>
                <span className="text-white">{infrastructureSpecs.primaryDC.servers}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Storage</span>
                <span className="text-white">{infrastructureSpecs.primaryDC.storage}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Network</span>
                <span className="text-white">{infrastructureSpecs.primaryDC.network}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Power</span>
                <span className="text-white">{infrastructureSpecs.primaryDC.power}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Cooling</span>
                <span className="text-white">{infrastructureSpecs.primaryDC.cooling}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Rack Space</span>
                <span className="text-white">{infrastructureSpecs.primaryDC.rackSpace}</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 border-t-4 border-blue-500">
            <div className="flex items-center gap-3 mb-4">
              <Cloud className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">Backup Data Center</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Location</span>
                <span className="text-white">{infrastructureSpecs.backupDC.location}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Servers</span>
                <span className="text-white">{infrastructureSpecs.backupDC.servers}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Storage</span>
                <span className="text-white">{infrastructureSpecs.backupDC.storage}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Network</span>
                <span className="text-white">{infrastructureSpecs.backupDC.network}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Power</span>
                <span className="text-white">{infrastructureSpecs.backupDC.power}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Cooling</span>
                <span className="text-white">{infrastructureSpecs.backupDC.cooling}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Rack Space</span>
                <span className="text-white">{infrastructureSpecs.backupDC.rackSpace}</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 border-t-4 border-amber-500">
            <div className="flex items-center gap-3 mb-4">
              <Satellite className="w-6 h-6 text-amber-400" />
              <h3 className="text-lg font-semibold text-white">Disaster Recovery</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Location</span>
                <span className="text-white">{infrastructureSpecs.disasterRecovery.location}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Type</span>
                <span className="text-white">{infrastructureSpecs.disasterRecovery.type}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">RPO</span>
                <span className="text-white">{infrastructureSpecs.disasterRecovery.rpo}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">RTO</span>
                <span className="text-white">{infrastructureSpecs.disasterRecovery.rto}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edge Nodes */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Radio className="w-6 h-6 text-emerald-400" />
          Edge Node Architecture
        </h2>
        <div className="glass-panel p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-white mb-3">Edge Node Specification</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Quantity</span>
                  <span className="text-white">{infrastructureSpecs.edgeNodes.count} nodes</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Per Node</span>
                  <span className="text-white">{infrastructureSpecs.edgeNodes.perNode}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Coverage</span>
                  <span className="text-white">{infrastructureSpecs.edgeNodes.coverage}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Power</span>
                  <span className="text-white">{infrastructureSpecs.edgeNodes.power}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Edge Responsibilities</h3>
              <div className="space-y-2">
                {['Local AI inference (TensorRT)', 'Data preprocessing & filtering', 'Protocol translation (MQTT/RTSP/ONVIF)', 'Store-and-forward during outages', 'Mesh network routing'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Network Topology */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Wifi className="w-6 h-6 text-emerald-400" />
          Communications Network
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(networkTopology).map(([key, net]) => {
            const icons = { fiber: HardDrive, lte5g: Wifi, satellite: Satellite, mesh: Radio };
            const Icon = icons[key as keyof typeof icons] || Wifi;
            const colors = { fiber: 'emerald', lte5g: 'blue', satellite: 'amber', mesh: 'violet' };
            const color = colors[key as keyof typeof colors] || 'emerald';
            return (
              <motion.div key={key} variants={fadeIn} className="glass-panel p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Icon className={`w-5 h-5 text-${color}-400`} />
                  <h3 className="font-semibold text-white capitalize">{key === 'lte5g' ? 'LTE/5G' : key}</h3>
                </div>
                <p className="text-sm text-slate-400 mb-3">{net.description}</p>
                <div className="space-y-1.5">
                  {Object.entries(net).filter(([k]) => k !== 'description').map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm">
                      <span className="text-slate-500 capitalize">{k}</span>
                      <span className="text-white">{v}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Power & Resilience */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Zap className="w-6 h-6 text-emerald-400" />
          Power & Resilience Design
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-panel p-5 border-l-4 border-emerald-500">
            <h3 className="font-semibold text-white mb-2">Primary: Grid + UPS</h3>
            <p className="text-sm text-slate-400">
              APC Symmetra PX 40kW with N+1 redundancy. Automatic transfer to generator within 10 seconds. 
              UPS provides 30-minute runtime at full load.
            </p>
          </div>
          <div className="glass-panel p-5 border-l-4 border-amber-500">
            <h3 className="font-semibold text-white mb-2">Secondary: Solar + Battery</h3>
            <p className="text-sm text-slate-400">
              10kW solar array per edge node with 30kWh LiFePO4 battery. 48-hour autonomy at 50% load. 
              Grid-tie hybrid inverters with automatic islanding.
            </p>
          </div>
          <div className="glass-panel p-5 border-l-4 border-blue-500">
            <h3 className="font-semibold text-white mb-2">Tertiary: Diesel Generator</h3>
            <p className="text-sm text-slate-400">
              Cummins C50D5 50kVA with 7-day fuel reserve. Auto-start on grid failure. Weekly test cycles. 
              Fuel level monitored and alerted.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
