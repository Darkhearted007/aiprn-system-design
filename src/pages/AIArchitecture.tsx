import { motion } from 'framer-motion';
import { Brain, Eye, Car, Users, Wrench, Shield, Activity, Cpu, Server } from 'lucide-react';
import MermaidDiagram from '../components/MermaidDiagram';
import { aiCapabilities } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const aiArchitectureDiagram = `
flowchart TB
    subgraph "Data Ingestion"
        DI1[Camera Streams - RTSP]
        DI2[Sensor Telemetry - MQTT]
        DI3[Historical Incidents]
        DI4[Environmental Data]
        DI5[Asset Health Logs]
    end

    subgraph "Feature Engineering"
        FE1[Video Frame Extraction]
        FE2[Time-Series Aggregation]
        FE3[Spatial Feature Extraction]
        FE4[Graph Embeddings]
    end

    subgraph "Model Registry"
        MR1[MLflow Tracking]
        MR2[Model Versioning]
        MR3[Artifact Store]
        MR4[Experiment Management]
    end

    subgraph "Inference Services"
        IS1[Edge Inference - TensorRT]
        IS2[Cloud Inference - Triton]
        IS3[Ensemble Models]
        IS4[Human-in-the-Loop Review]
    end

    subgraph "AI Capabilities"
        AC1[Perimeter Intrusion Detection]
        AC2[Vehicle Recognition]
        AC3[Crowd Anomaly]
        AC4[Infrastructure Health]
        AC5[Risk Scoring]
        AC6[Predictive Maintenance]
    end

    subgraph "Feedback Loop"
        FL1[Operator Corrections]
        FL2[Incident Outcomes]
        FL3[Model Retraining Pipeline]
        FL4[A/B Testing]
    end

    DI1 --> FE1
    DI2 --> FE2
    DI3 --> FE3
    DI4 --> FE2
    DI5 --> FE4

    FE1 --> MR1
    FE2 --> MR1
    FE3 --> MR1
    FE4 --> MR1

    MR1 --> MR2
    MR2 --> MR3
    MR3 --> IS1
    MR3 --> IS2

    IS1 --> IS3
    IS2 --> IS3
    IS3 --> IS4

    IS3 --> AC1
    IS3 --> AC2
    IS3 --> AC3
    IS3 --> AC4
    IS3 --> AC5
    IS3 --> AC6

    AC1 --> FL1
    AC2 --> FL1
    AC3 --> FL1
    AC4 --> FL2
    AC5 --> FL2
    AC6 --> FL2

    FL1 --> FL3
    FL2 --> FL3
    FL3 --> FL4
    FL4 --> MR1
`;

export default function AIArchitecture() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">AI Architecture</h1>
        <p className="text-slate-400">Computer vision, predictive analytics, and risk intelligence</p>
      </motion.div>

      {/* Architecture Diagram */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={aiArchitectureDiagram} title="AI/ML Architecture" />
      </motion.div>

      {/* AI Capabilities */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Brain className="w-6 h-6 text-emerald-400" />
          AI Capabilities
        </h2>
        <div className="space-y-4">
          {aiCapabilities.map((cap, index) => {
            const icons = [Eye, Car, Users, Wrench, Shield, Activity];
            const Icon = icons[index];
            return (
              <motion.div key={cap.capability} variants={fadeIn} className="glass-panel p-5">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-slate-700/50">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-white">{cap.capability}</h3>
                      <span className="badge badge-info">{cap.accuracy}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Model</span>
                        <p className="text-sm text-slate-300 mt-1">{cap.model}</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Latency</span>
                        <p className="text-sm text-slate-300 mt-1">{cap.latency}</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Deployment</span>
                        <p className="text-sm text-slate-300 mt-1">{cap.deployment}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Edge vs Cloud */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Cpu className="w-6 h-6 text-emerald-400" />
          Edge vs Cloud Inference Strategy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 border-t-4 border-emerald-500">
            <div className="flex items-center gap-3 mb-4">
              <Cpu className="w-6 h-6 text-emerald-400" />
              <h3 className="text-lg font-semibold text-white">Edge Inference</h3>
            </div>
            <div className="space-y-3">
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Hardware:</span> NVIDIA Jetson AGX Orin (275 TOPS)
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Models:</span> TensorRT-optimized YOLOv8n, MobileNetV3
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Latency:</span> &lt; 200ms for single-frame inference
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Use Cases:</span> Perimeter intrusion, loitering, motion detection
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Bandwidth:</span> Only alerts + thumbnails sent to cloud
              </div>
            </div>
          </div>
          <div className="glass-panel p-6 border-t-4 border-blue-500">
            <div className="flex items-center gap-3 mb-4">
              <Server className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">Cloud Inference</h3>
            </div>
            <div className="space-y-3">
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Hardware:</span> Dell R750xa with 4x NVIDIA A100 40GB
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Models:</span> Full YOLOv8x, ResNet-50, LSTM ensembles
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Latency:</span> 500ms - 2s (batch processing acceptable)
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Use Cases:</span> Crowd analytics, predictive maintenance, risk scoring
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-white font-medium">Bandwidth:</span> Full video streams + sensor data
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Model Lifecycle */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Activity className="w-6 h-6 text-emerald-400" />
          Model Lifecycle & MLOps
        </h2>
        <div className="glass-panel p-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { step: '1', title: 'Data Collection', desc: 'Labelled datasets from estate operations + synthetic data generation' },
              { step: '2', title: 'Training', desc: 'PyTorch on A100 cluster. Distributed training with Horovod.' },
              { step: '3', title: 'Validation', desc: 'Hold-out test set + adversarial testing + bias audit' },
              { step: '4', title: 'Deployment', desc: 'Canary release on 10% of edge nodes, then full rollout' },
              { step: '5', title: 'Monitoring', desc: 'Drift detection, accuracy degradation alerts, auto-retrain triggers' },
            ].map((phase) => (
              <div key={phase.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-3">
                  <span className="text-lg font-bold text-emerald-400">{phase.step}</span>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{phase.title}</h3>
                <p className="text-xs text-slate-400">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
