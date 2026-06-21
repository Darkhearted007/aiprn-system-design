import { motion } from 'framer-motion';
import { Box, Map, Layers, RefreshCw, Database, Globe, Eye, Zap } from 'lucide-react';
import MermaidDiagram from '../components/MermaidDiagram';
import { digitalTwinComponents } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const twinArchitectureDiagram = `
flowchart TB
    subgraph "Data Sources"
        DS1[LiDAR Scan]
        DS2[Drone Photogrammetry]
        DS3[Building BIM Models]
        DS4[Sensor Telemetry]
        DS5[CAD Drawings]
    end

    subgraph "Ingestion & Processing"
        IP1[Point Cloud Processing - PDAL]
        IP2[Mesh Generation - Open3D]
        IP3[Geo-referencing - GDAL]
        IP4[Texture Mapping]
    end

    subgraph "Spatial Database"
        SD1[PostGIS]
        SD2[3D Tile Storage]
        SD3[Asset Graph - Neo4j]
        SD4[Time-Series - TimescaleDB]
    end

    subgraph "Real-Time Sync"
        RTS1[Change Data Capture - Debezium]
        RTS2[WebSocket Broadcast]
        RTS3[Redis Pub/Sub]
        RTS4[Event Sourcing - Kafka]
    end

    subgraph "Visualization"
        V1[CesiumJS - 3D Globe]
        V2[MapLibre GL - 2D Maps]
        V3[Three.js - Interiors]
        V4[Grafana - Metrics Overlay]
    end

    DS1 --> IP1
    DS2 --> IP2
    DS3 --> IP3
    DS4 --> IP4
    DS5 --> IP3

    IP1 --> SD1
    IP2 --> SD2
    IP3 --> SD1
    IP4 --> SD2

    SD1 --> RTS1
    SD2 --> RTS1
    SD3 --> RTS1
    SD4 --> RTS1

    RTS1 --> RTS2
    RTS1 --> RTS3
    RTS1 --> RTS4

    RTS2 --> V1
    RTS2 --> V2
    RTS3 --> V3
    RTS4 --> V4
`;

const syncFlowDiagram = `
sequenceDiagram
    participant Sensor as Physical Sensor
    participant Edge as Edge Node
    participant Kafka as Kafka Topic
    participant CDC as Debezium CDC
    participant DB as PostGIS
    participant Redis as Redis Pub/Sub
    participant Client as Web Client

    Sensor->>Edge: Telemetry (MQTT)
    Edge->>Kafka: Normalized event
    Kafka->>DB: INSERT/UPDATE
    DB->>CDC: WAL change detected
    CDC->>Redis: Publish state delta
    Redis->>Client: WebSocket push
    Client->>Client: CesiumJS entity update
`;

export default function DigitalTwin() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Digital Twin Architecture</h1>
        <p className="text-slate-400">Real-time 3D estate model with spatial intelligence</p>
      </motion.div>

      {/* Architecture Diagram */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={twinArchitectureDiagram} title="Digital Twin Architecture" />
      </motion.div>

      {/* Sync Flow */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={syncFlowDiagram} title="Real-Time Synchronization Flow" />
      </motion.div>

      {/* Component Specifications */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Layers className="w-6 h-6 text-emerald-400" />
          Component Specifications
        </h2>
        <div className="space-y-4">
          {digitalTwinComponents.map((comp, index) => {
            const icons = [Map, Box, Database, RefreshCw, Globe];
            const Icon = icons[index];
            return (
              <motion.div key={comp.component} variants={fadeIn} className="glass-panel p-5">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-slate-700/50">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1">{comp.component}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Technology</span>
                        <p className="text-sm text-slate-300 mt-1">{comp.technology}</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Purpose</span>
                        <p className="text-sm text-slate-300 mt-1">{comp.purpose}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* GIS Architecture */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Map className="w-6 h-6 text-emerald-400" />
          GIS Architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-3">Spatial Data Stack</h3>
            <div className="space-y-3">
              {[
                { layer: 'Visualization', tech: 'CesiumJS + MapLibre GL + Three.js', desc: '3D globe, 2D maps, interior models' },
                { layer: 'Tile Services', tech: 'GeoServer + MapProxy', desc: 'WMS, WFS, WMTS, vector tiles' },
                { layer: 'Spatial DB', tech: 'PostGIS 3.4 + pgRouting', desc: 'Geometry, topology, routing, raster' },
                { layer: 'Data Ingestion', tech: 'GDAL + PDAL + FME', desc: 'Raster, vector, point cloud, BIM' },
              ].map((item) => (
                <div key={item.layer} className="border-l-2 border-emerald-500 pl-3">
                  <div className="text-sm font-medium text-white">{item.layer}</div>
                  <div className="text-xs text-emerald-400">{item.tech}</div>
                  <div className="text-xs text-slate-500">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-3">Asset Modeling</h3>
            <div className="space-y-3">
              {[
                { type: 'Physical Assets', model: 'IFC + CityGML', examples: 'Buildings, roads, fences, gates, cameras' },
                { type: 'Logical Assets', model: 'CIM / Custom ontology', examples: 'Networks, zones, patrol routes' },
                { type: 'Temporal Assets', model: 'Event-sourced', examples: 'Incidents, maintenance history' },
                { type: 'Relationships', model: 'Property graph (Neo4j)', examples: 'Camera covers gate, gate is in zone' },
              ].map((item) => (
                <div key={item.type} className="border-l-2 border-blue-500 pl-3">
                  <div className="text-sm font-medium text-white">{item.type}</div>
                  <div className="text-xs text-blue-400">{item.model}</div>
                  <div className="text-xs text-slate-500">{item.examples}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Real-Time Synchronization */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <RefreshCw className="w-6 h-6 text-emerald-400" />
          Real-Time Synchronization
        </h2>
        <div className="glass-panel p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 mb-3">
                <Eye className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="font-semibold text-white mb-1">Sub-Second Updates</h3>
              <p className="text-sm text-slate-400">
                Change Data Capture from PostgreSQL WAL to WebSocket push delivers state changes 
                to clients in under 500ms.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/10 mb-3">
                <Zap className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="font-semibold text-white mb-1">Delta Compression</h3>
              <p className="text-sm text-slate-400">
                Only changed attributes are transmitted. A camera pan updates only the rotation 
                vector, reducing bandwidth by 90%.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 mb-3">
                <Database className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="font-semibold text-white mb-1">Event Sourcing</h3>
              <p className="text-sm text-slate-400">
                All state changes are immutable events in Kafka. Any point-in-time state can be 
                reconstructed for forensic analysis.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
