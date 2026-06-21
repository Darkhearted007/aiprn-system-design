import { motion } from 'framer-motion';
import { Network, Server, Cpu, Brain, Box, AlertTriangle, Monitor, Smartphone, Database, ArrowRight } from 'lucide-react';
import MermaidDiagram from '../components/MermaidDiagram';
import { systemLayers } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const systemArchitectureDiagram = `
flowchart TB
    subgraph "Mobile Operations"
        MO1[Patrol Officer App]
        MO2[Maintenance Crew App]
        MO3[Executive Mobile Dashboard]
    end

    subgraph "Command Center"
        CC1[Executive Dashboard]
        CC2[Operations Dashboard]
        CC3[Technical Dashboard]
        CC4[Environmental Dashboard]
    end

    subgraph "Incident Management"
        IM1[Alert Correlation Engine]
        IM2[Escalation Workflows]
        IM3[Dispatch Coordination]
        IM4[Post-Incident Analysis]
    end

    subgraph "AI & Analytics"
        AI1[Computer Vision]
        AI2[Risk Scoring Engine]
        AI3[Anomaly Detection]
        AI4[Predictive Analytics]
    end

    subgraph "Digital Twin"
        DT1[3D Estate Model]
        DT2[Real-Time Sync]
        DT3[Spatial Analytics]
        DT4[Asset Registry]
    end

    subgraph "Data Fusion"
        DF1[Apache Kafka]
        DF2[Apache Flink]
        DF3[Entity Resolution]
        DF4[Temporal Alignment]
    end

    subgraph "Edge Computing"
        EC1[Edge Node 1..12]
        EC2[Local Inference]
        EC3[Protocol Translation]
        EC4[Store & Forward]
    end

    subgraph "Data Collection"
        DC1[Cameras 120+]
        DC2[Environmental Sensors]
        DC3[Access Control]
        DC4[Drones]
        DC5[Weather Stations]
    end

    DC1 --> EC1
    DC2 --> EC1
    DC3 --> EC1
    DC4 --> EC1
    DC5 --> EC1

    EC1 --> DF1
    EC2 --> DF1
    EC3 --> DF1
    EC4 --> DF1

    DF1 --> DT2
    DF1 --> AI1
    DF1 --> AI2
    DF1 --> AI3
    DF1 --> AI4

    DT2 --> DT1
    DT2 --> DT3
    DT2 --> DT4

    AI1 --> IM1
    AI2 --> IM1
    AI3 --> IM1
    AI4 --> IM1

    IM1 --> IM2
    IM2 --> IM3
    IM3 --> IM4

    IM2 --> CC1
    IM2 --> CC2
    IM2 --> CC3
    IM2 --> CC4

    CC2 --> MO1
    CC2 --> MO2
    CC1 --> MO3

    DT1 --> CC2
    DT3 --> CC4
    DT4 --> CC3
`;

const dataFlowDiagram = `
sequenceDiagram
    participant Cam as Cameras/Sensors
    participant Edge as Edge Nodes
    participant Kafka as Kafka Streams
    participant Flink as Flink Processing
    participant AI as AI Services
    incident IM as Incident Mgmt
    participant Twin as Digital Twin
    participant SOC as SOC Dashboard
    participant Mobile as Mobile Apps

    Cam->>Edge: RTSP/MQTT/LoRaWAN
    Edge->>Edge: Local inference (TensorRT)
    Edge->>Kafka: Compressed events + metadata
    Kafka->>Flink: Stream processing
    Flink->>AI: Enriched event streams
    AI->>AI: CV, anomaly, risk scoring
    alt Alert Triggered
        AI->>IM: High-confidence alert
        IM->>IM: Correlation + enrichment
        IM->>Twin: Spatial context query
        Twin-->>IM: Location + asset data
        IM->>SOC: Alert to operator
        SOC->>Mobile: Dispatch to patrol
        Mobile-->>SOC: Status update
    else Normal Operation
        AI->>Twin: State update
        Twin->>SOC: Dashboard refresh
    end
`;

export default function SystemArchitecture() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Complete System Architecture</h1>
        <p className="text-slate-400">Eight-layer architecture from sensor to decision-maker</p>
      </motion.div>

      {/* Architecture Diagram */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={systemArchitectureDiagram} title="System Architecture Overview" />
      </motion.div>

      {/* Data Flow */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={dataFlowDiagram} title="Typical Alert Data Flow" />
      </motion.div>

      {/* Layer Details */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Network className="w-6 h-6 text-emerald-400" />
          Layer Specifications
        </h2>
        <div className="space-y-4">
          {systemLayers.map((layer, index) => {
            const icons = [Database, Cpu, Database, Brain, Box, AlertTriangle, Monitor, Smartphone];
            const Icon = icons[index];
            const colors = ['emerald', 'blue', 'cyan', 'violet', 'amber', 'red', 'emerald', 'blue'];
            const color = colors[index];
            return (
              <motion.div
                key={layer.name}
                variants={fadeIn}
                className="glass-panel p-5 hover:border-slate-500/50 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-${color}-500/10`}>
                    <Icon className={`w-6 h-6 text-${color}-400`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-white">{layer.name}</h3>
                      <span className="badge badge-success">{layer.status}</span>
                    </div>
                    <p className="text-slate-400 text-sm mb-3">{layer.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {layer.tech.map((t) => (
                        <span key={t} className="px-2 py-1 rounded-md bg-slate-700/50 text-xs text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Integration Patterns */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <ArrowRight className="w-6 h-6 text-emerald-400" />
          Integration Patterns
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-2">Event-Driven Architecture</h3>
            <p className="text-sm text-slate-400">
              All inter-layer communication is asynchronous via Apache Kafka. Producers emit events; consumers 
              process at their own pace. Decouples layers and enables replay for debugging and reprocessing.
            </p>
          </div>
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-2">CQRS for Digital Twin</h3>
            <p className="text-sm text-slate-400">
              Command (state changes) and Query (read models) are separated. Real-time state updates flow 
              through Redis Pub/Sub; historical analytics query TimescaleDB/ClickHouse directly.
            </p>
          </div>
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-2">Edge-Cloud Ensemble</h3>
            <p className="text-sm text-slate-400">
              Edge nodes run lightweight models for immediate alerts; cloud runs ensemble models for higher 
              accuracy. Conflicting results trigger human review, never autonomous action.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
