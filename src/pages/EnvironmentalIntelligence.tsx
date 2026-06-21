import { motion } from 'framer-motion';
import { Leaf, CloudRain, Wind, Droplets, Thermometer, Sun, Waves, Activity } from 'lucide-react';
import MermaidDiagram from '../components/MermaidDiagram';
import { environmentalSensors } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const envArchitectureDiagram = `
flowchart TB
    subgraph "Sensor Layer"
        SL1[Weather Station]
        SL2[Flood Sensor]
        SL3[Air Quality Monitor]
        SL4[Water Quality Sonde]
        SL5[Soil Moisture]
        SL6[Noise Monitor]
    end

    subgraph "Edge Preprocessing"
        EP1[Data Validation]
        EP2[Anomaly Filtering]
        EP3[Aggregation]
        EP4[Compression]
    end

    subgraph "Environmental Data Lake"
        EDL1[Raw Time-Series]
        EDL2[Cleaned Dataset]
        EDL3[Feature Engineering]
        EDL4[Historical Archive]
    end

    subgraph "Prediction Models"
        PM1[Flood Prediction - LSTM]
        PM2[Heat Wave Forecast - XGBoost]
        PM3[Air Quality Index - Random Forest]
        PM4[Water Contamination - Isolation Forest]
        PM5[Fire Risk - Bayesian Network]
    end

    subgraph "Risk Engine"
        RE1[Multi-Hazard Scoring]
        RE2[Impact Assessment]
        RE3[Evacuation Timing]
        RE4[Resource Allocation]
    end

    subgraph "Dashboard & Alerts"
        DA1[Environmental Dashboard]
        DA2[SMS/WhatsApp Alerts]
        DA3[API to Command Center]
        DA4[Regulatory Reports]
    end

    SL1 --> EP1
    SL2 --> EP1
    SL3 --> EP1
    SL4 --> EP1
    SL5 --> EP1
    SL6 --> EP1

    EP1 --> EP2
    EP2 --> EP3
    EP3 --> EP4
    EP4 --> EDL1

    EDL1 --> EDL2
    EDL2 --> EDL3
    EDL3 --> EDL4

    EDL3 --> PM1
    EDL3 --> PM2
    EDL3 --> PM3
    EDL3 --> PM4
    EDL3 --> PM5

    PM1 --> RE1
    PM2 --> RE1
    PM3 --> RE1
    PM4 --> RE1
    PM5 --> RE1

    RE1 --> RE2
    RE2 --> RE3
    RE2 --> RE4

    RE1 --> DA1
    RE2 --> DA2
    RE3 --> DA3
    RE4 --> DA4
`;

export default function EnvironmentalIntelligence() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Environmental Intelligence</h1>
        <p className="text-slate-400">Weather, flood, air quality, and environmental risk prediction</p>
      </motion.div>

      {/* Architecture Diagram */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={envArchitectureDiagram} title="Environmental Intelligence Architecture" />
      </motion.div>

      {/* Sensor Network */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Activity className="w-6 h-6 text-emerald-400" />
          Environmental Sensor Network
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Sensor Type</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Quantity</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Parameters</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Coverage</th>
              </tr>
            </thead>
            <tbody>
              {environmentalSensors.map((sensor) => (
                <tr key={sensor.type} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 text-white font-medium">{sensor.type}</td>
                  <td className="py-3 px-4 text-slate-300">{sensor.count}</td>
                  <td className="py-3 px-4 text-slate-300">{sensor.parameters}</td>
                  <td className="py-3 px-4 text-slate-300">{sensor.coverage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Environmental Capabilities */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <CloudRain className="w-6 h-6 text-emerald-400" />
          Environmental Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              icon: CloudRain,
              title: 'Weather Monitoring',
              desc: 'Real-time temperature, humidity, pressure, wind, rainfall. Integration with NIMET and global forecast models (ECMWF, GFS).',
              accuracy: 'Local: 99.5% | Forecast: 85% (24h)',
            },
            {
              icon: Waves,
              title: 'Flood Prediction',
              desc: 'LSTM model trained on historical flood data, river levels, soil saturation, and rainfall accumulation. 6-48 hour advance warning.',
              accuracy: '92% precision at 24h horizon',
            },
            {
              icon: Wind,
              title: 'Air Quality Monitoring',
              desc: 'PM2.5, PM10, O3, NO2, CO, SO2 measurement with health advisory generation. AQI calculation per US EPA standard.',
              accuracy: '±2 μg/m³ for PM2.5',
            },
            {
              icon: Droplets,
              title: 'Water Quality Monitoring',
              desc: 'pH, turbidity, conductivity, dissolved oxygen, temperature. Early warning for contamination events.',
              accuracy: '±0.1 pH, ±1 NTU turbidity',
            },
            {
              icon: Sun,
              title: 'Heat Mapping',
              desc: 'Thermal camera + weather data fusion for heat stress detection. Urban heat island analysis. Heat wave early warning.',
              accuracy: '±0.5°C surface temperature',
            },
            {
              icon: Thermometer,
              title: 'Environmental Risk Engine',
              desc: 'Multi-hazard scoring combining all environmental factors with infrastructure vulnerability. Dynamic risk maps.',
              accuracy: 'Calibrated per-site',
            },
          ].map((cap) => (
            <motion.div key={cap.title} variants={fadeIn} className="glass-panel p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-slate-700/50">
                  <cap.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="font-semibold text-white">{cap.title}</h3>
              </div>
              <p className="text-sm text-slate-400 mb-3">{cap.desc}</p>
              <div className="text-xs text-emerald-400 font-medium">{cap.accuracy}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Risk Engine Details */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Activity className="w-6 h-6 text-emerald-400" />
          Environmental Risk Engine
        </h2>
        <div className="glass-panel p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-white mb-3">Risk Scoring Methodology</h3>
              <div className="space-y-3">
                {[
                  { step: '1. Data Ingestion', desc: 'All environmental sensors + external APIs (NIMET, satellite) feed into TimescaleDB.' },
                  { step: '2. Feature Engineering', desc: 'Rolling averages, trends, anomalies, and cross-sensor correlations computed in Flink.' },
                  { step: '3. Model Inference', desc: 'Specialized models predict each hazard type independently.' },
                  { step: '4. Ensemble Scoring', desc: 'Bayesian network combines individual hazards with asset vulnerability.' },
                  { step: '5. Action Trigger', desc: 'Threshold-based alerts escalate through command center and mobile apps.' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-emerald-400 font-bold">{item.step.split('.')[0]}</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{item.step.split('. ')[1]}</div>
                      <div className="text-xs text-slate-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Alert Levels</h3>
              <div className="space-y-3">
                {[
                  { level: 'Green', color: 'bg-emerald-500', desc: 'Normal conditions. Routine monitoring.' },
                  { level: 'Yellow', color: 'bg-amber-500', desc: 'Elevated risk. Increased sensor polling. Notify duty officer.' },
                  { level: 'Orange', color: 'bg-orange-500', desc: 'High risk. Activate response protocols. Alert all stakeholders.' },
                  { level: 'Red', color: 'bg-red-500', desc: 'Critical. Immediate action required. Evacuation procedures on standby.' },
                ].map((alert) => (
                  <div key={alert.level} className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${alert.color}`} />
                    <div>
                      <div className="text-sm font-medium text-white">{alert.level}</div>
                      <div className="text-xs text-slate-400">{alert.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
