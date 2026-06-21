import { motion } from 'framer-motion';
import { Database, HardDrive, Archive, Server, Radio, BookOpen, ArrowRight } from 'lucide-react';
import MermaidDiagram from '../components/MermaidDiagram';
import { dataArchitecture } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const dataFlowDiagram = `
flowchart LR
    subgraph "Ingestion"
        I1[Cameras - RTSP]
        I2[Sensors - MQTT]
        I3[Logs - Syslog]
        I4[APIs - REST]
    end

    subgraph "Streaming"
        S1[Kafka Topics]
        S2[Flink Processing]
        S3[Stream Enrichment]
    end

    subgraph "Hot Storage"
        H1[Redis Cluster]
        H2[TimescaleDB]
        H3[7 Days Retention]
    end

    subgraph "Warm Storage"
        W1[PostgreSQL]
        W2[ClickHouse]
        W3[90 Days Retention]
    end

    subgraph "Cold Storage"
        C1[MinIO S3]
        C2[Tape Library]
        C3[7 Years Retention]
    end

    subgraph "Data Lake"
        L1[Iceberg Tables]
        L2[Trino Queries]
        L3[Spark Processing]
    end

    I1 --> S1
    I2 --> S1
    I3 --> S1
    I4 --> S1

    S1 --> S2
    S2 --> S3
    S3 --> H1
    S3 --> H2

    H2 --> W1
    H2 --> W2

    W1 --> C1
    W2 --> C1
    C1 --> C2

    W1 --> L1
    W2 --> L1
    C1 --> L1

    L1 --> L2
    L1 --> L3
`;

export default function DataArchitecture() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Data Architecture</h1>
        <p className="text-slate-400">Hot, warm, cold storage, data lake, and event streaming</p>
      </motion.div>

      {/* Data Flow Diagram */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={dataFlowDiagram} title="Data Flow Architecture" />
      </motion.div>

      {/* Storage Tiers */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <HardDrive className="w-6 h-6 text-emerald-400" />
          Storage Tier Architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-panel p-6 border-t-4 border-red-500">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-red-400" />
              <h3 className="text-lg font-semibold text-white">Hot Storage</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Technology</span>
                <span className="text-white">{dataArchitecture.hotStorage.technology}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Retention</span>
                <span className="text-white">{dataArchitecture.hotStorage.retention}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Capacity</span>
                <span className="text-white">{dataArchitecture.hotStorage.capacity}</span>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-700">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Use Case</span>
                <p className="text-sm text-slate-300 mt-1">{dataArchitecture.hotStorage.useCase}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 border-t-4 border-amber-500">
            <div className="flex items-center gap-3 mb-4">
              <Server className="w-6 h-6 text-amber-400" />
              <h3 className="text-lg font-semibold text-white">Warm Storage</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Technology</span>
                <span className="text-white">{dataArchitecture.warmStorage.technology}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Retention</span>
                <span className="text-white">{dataArchitecture.warmStorage.retention}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Capacity</span>
                <span className="text-white">{dataArchitecture.warmStorage.capacity}</span>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-700">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Use Case</span>
                <p className="text-sm text-slate-300 mt-1">{dataArchitecture.warmStorage.useCase}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 border-t-4 border-blue-500">
            <div className="flex items-center gap-3 mb-4">
              <Archive className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">Cold Storage</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Technology</span>
                <span className="text-white">{dataArchitecture.coldStorage.technology}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Retention</span>
                <span className="text-white">{dataArchitecture.coldStorage.retention}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Capacity</span>
                <span className="text-white">{dataArchitecture.coldStorage.capacity}</span>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-700">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Use Case</span>
                <p className="text-sm text-slate-300 mt-1">{dataArchitecture.coldStorage.useCase}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Event Streaming */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Radio className="w-6 h-6 text-emerald-400" />
          Event Streaming Platform
        </h2>
        <div className="glass-panel p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-white mb-3">Apache Kafka Configuration</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Cluster Size</span>
                  <span className="text-white">3 brokers (expandable to 7)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Throughput</span>
                  <span className="text-white">{dataArchitecture.eventStreaming.throughput}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Retention</span>
                  <span className="text-white">{dataArchitecture.eventStreaming.retention}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Replication</span>
                  <span className="text-white">Factor 3 (min ISR 2)</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Topic Categories</h3>
              <div className="space-y-2">
                {[
                  'security.camera.events - All camera AI detections',
                  'security.access.events - Badge reads, gate operations',
                  'env.sensor.telemetry - Weather, air, water, soil',
                  'system.metrics - Infrastructure health, performance',
                  'incident.lifecycle - Detection to resolution events',
                  'audit.commands - All operator actions, immutable',
                ].map((topic) => (
                  <div key={topic} className="flex items-center gap-2 text-sm text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {topic}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Data Lake */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <BookOpen className="w-6 h-6 text-emerald-400" />
          Data Lake & Analytics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-3">Lake Architecture</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Format</span>
                <span className="text-white">{dataArchitecture.dataLake.format}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Query Engine</span>
                <span className="text-white">{dataArchitecture.dataLake.technology.split(' + ')[1]}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Processing</span>
                <span className="text-white">{dataArchitecture.dataLake.technology.split(' + ')[2]}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Capacity</span>
                <span className="text-white">{dataArchitecture.dataLake.capacity}</span>
              </div>
            </div>
          </div>
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-3">Metadata Catalog</h3>
            <div className="space-y-2">
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Technology:</span> {dataArchitecture.metadataCatalog.technology}
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Purpose:</span> {dataArchitecture.metadataCatalog.useCase}
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {[
                'Automated schema discovery from Kafka topics',
                'Data lineage tracking from source to dashboard',
                'PII tagging and classification',
                'Quality scoring and anomaly detection',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <ArrowRight className="w-3 h-3 text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
