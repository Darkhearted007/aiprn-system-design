export const executiveMetrics = {
  estateSize: '10-12 km²',
  targetBudget: '₦500M',
  cameraCount: 120,
  sensorCount: 85,
  edgeNodes: 12,
  coverageUptime: '99.7%',
  responseTime: '< 3 min',
  dataThroughput: '2.4 TB/day',
};

export const systemLayers = [
  {
    name: 'Data Collection Layer',
    description: 'IoT sensors, cameras, drones, weather stations, access control systems',
    tech: ['MQTT', 'RTSP', 'LoRaWAN', 'Zigbee', 'ONVIF'],
    status: 'operational',
  },
  {
    name: 'Edge Computing Layer',
    description: 'Local inference, data preprocessing, protocol translation, store-and-forward',
    tech: ['NVIDIA Jetson', 'EdgeX Foundry', 'Node-RED', 'TensorRT'],
    status: 'operational',
  },
  {
    name: 'Data Fusion Layer',
    description: 'Multi-source data aggregation, temporal alignment, entity resolution',
    tech: ['Apache Kafka', 'Apache Flink', 'Redis Streams', 'PostgreSQL'],
    status: 'operational',
  },
  {
    name: 'AI Layer',
    description: 'Computer vision, predictive analytics, anomaly detection, risk scoring',
    tech: ['PyTorch', 'OpenCV', 'YOLO', 'Scikit-learn', 'MLflow'],
    status: 'operational',
  },
  {
    name: 'Digital Twin Layer',
    description: '3D estate modeling, real-time synchronization, spatial analytics',
    tech: ['CesiumJS', 'PostGIS', 'Three.js', 'GeoServer', 'MapLibre'],
    status: 'operational',
  },
  {
    name: 'Incident Management Layer',
    description: 'Alert correlation, escalation workflows, dispatch coordination, reporting',
    tech: ['TheHive', 'Cortex', 'n8n', 'Elasticsearch'],
    status: 'operational',
  },
  {
    name: 'Command Center Layer',
    description: 'Unified dashboards, role-based views, decision support, voice integration',
    tech: ['Grafana', 'React', 'WebRTC', 'Socket.io'],
    status: 'operational',
  },
  {
    name: 'Mobile Operations Layer',
    description: 'Patrol officer apps, maintenance crews, executive mobile dashboards',
    tech: ['React Native', 'PWA', 'Firebase Cloud Messaging', 'Mapbox'],
    status: 'operational',
  },
];

export const infrastructureSpecs = {
  primaryDC: {
    location: 'Ibadan, Nigeria',
    servers: 8,
    storage: '240 TB usable',
    network: '10Gbps fiber + 1Gbps LTE backup',
    power: 'Dual UPS + 50kVA generator',
    cooling: 'Precision AC + natural ventilation',
    rackSpace: '2 racks',
  },
  backupDC: {
    location: 'Lagos, Nigeria',
    servers: 4,
    storage: '120 TB usable',
    network: '5Gbps fiber',
    power: 'UPS + 30kVA generator',
    cooling: 'Precision AC',
    rackSpace: '1 rack',
  },
  disasterRecovery: {
    location: 'Accra, Ghana (cloud)',
    type: 'AWS / Azure multi-region',
    rpo: '15 minutes',
    rto: '2 hours',
  },
  edgeNodes: {
    count: 12,
    perNode: 'NVIDIA Jetson AGX + 4TB storage + 4G/5G modem',
    coverage: '1 node per ~1 km²',
    power: 'Solar + battery + grid hybrid',
  },
};

export const networkTopology = {
  fiber: {
    description: 'Primary backbone between data centers and main estate buildings',
    length: '15 km',
    capacity: '10 Gbps',
    redundancy: 'Dual-path ring topology',
  },
  lte5g: {
    description: 'Mobile broadband for edge nodes and mobile units',
    coverage: '98% estate coverage',
    backup: 'Multi-carrier SIM bonding',
  },
  satellite: {
    description: 'VSAT backup for critical command links',
    provider: 'Starlink / SES',
    latency: '< 100ms',
  },
  mesh: {
    description: 'Self-healing mesh for sensor networks and edge resilience',
    protocol: 'WiFi 6 + LoRaWAN',
    selfHealing: '< 30 sec reconvergence',
  },
};

export const digitalTwinComponents = [
  {
    component: 'GIS Engine',
    technology: 'PostGIS + GeoServer + MapLibre GL',
    purpose: 'Spatial data storage, WMS/WFS services, vector tile rendering',
  },
  {
    component: '3D Visualization',
    technology: 'CesiumJS + Three.js',
    purpose: 'Photorealistic estate model, building interiors, underground utilities',
  },
  {
    component: 'Asset Registry',
    technology: 'PostgreSQL + GraphQL API',
    purpose: 'CMDB for all physical and logical assets with geolocation',
  },
  {
    component: 'Real-Time Sync',
    technology: 'WebSocket + Redis Pub/Sub + Change Data Capture',
    purpose: 'Sub-second state synchronization between physical world and twin',
  },
  {
    component: 'Spatial Analytics',
    technology: 'GeoMesa + Apache Spark',
    purpose: 'Hotspot analysis, path optimization, geofence alerting',
  },
];

export const environmentalSensors = [
  { type: 'Weather Station', count: 6, parameters: 'Temp, humidity, pressure, wind, rainfall', coverage: 'Perimeter + key zones' },
  { type: 'Flood Sensor', count: 12, parameters: 'Water level, flow rate', coverage: 'Drainage points, rivers' },
  { type: 'Air Quality', count: 8, parameters: 'PM2.5, PM10, CO, NO2, O3', coverage: 'Residential + industrial zones' },
  { type: 'Water Quality', count: 4, parameters: 'pH, turbidity, conductivity, dissolved O2', coverage: 'Water treatment + boreholes' },
  { type: 'Soil Moisture', count: 10, parameters: 'Moisture, temperature, salinity', coverage: 'Agricultural + green zones' },
  { type: 'Noise Monitor', count: 6, parameters: 'dB(A), frequency spectrum', coverage: 'Perimeter + residential' },
];

export const aiCapabilities = [
  {
    capability: 'Perimeter Intrusion Detection',
    model: 'YOLOv8 + custom trained on African terrain',
    accuracy: '94.2%',
    latency: '< 200ms',
    deployment: 'Edge + Cloud ensemble',
  },
  {
    capability: 'Vehicle Recognition & Tracking',
    model: 'ResNet-50 + LSTM trajectory',
    accuracy: '97.5%',
    latency: '< 150ms',
    deployment: 'Edge inference',
  },
  {
    capability: 'Crowd Anomaly Detection',
    model: 'Social Force Model + CNN',
    accuracy: '91.8%',
    latency: '< 500ms',
    deployment: 'Cloud batch + edge trigger',
  },
  {
    capability: 'Infrastructure Health Prediction',
    model: 'Random Forest + XGBoost ensemble',
    accuracy: '89.3% (30-day ahead)',
    latency: 'N/A (batch)',
    deployment: 'Cloud scheduled',
  },
  {
    capability: 'Risk Scoring Engine',
    model: 'Bayesian Network + Historical incident data',
    accuracy: 'Dynamic calibration',
    latency: '< 1s',
    deployment: 'Real-time streaming',
  },
  {
    capability: 'Predictive Maintenance',
    model: 'LSTM autoencoder + Isolation Forest',
    accuracy: '87.6%',
    latency: 'N/A (batch)',
    deployment: 'Cloud scheduled',
  },
];

export const cybersecurityLayers = [
  {
    layer: 'Zero Trust Network',
    controls: ['Micro-segmentation', 'Continuous verification', 'Least privilege access'],
    tools: ['OpenZiti', 'WireGuard', 'OPA'],
  },
  {
    layer: 'Identity & Access Management',
    controls: ['RBAC', 'ABAC', 'MFA', 'PAM'],
    tools: ['Keycloak', 'HashiCorp Vault', 'FreeIPA'],
  },
  {
    layer: 'Endpoint Security',
    controls: ['EDR', 'Application whitelisting', 'Device attestation'],
    tools: ['Wazuh', 'CrowdSec', 'OSQuery'],
  },
  {
    layer: 'Network Security',
    controls: ['IDS/IPS', 'DPI', 'DDoS mitigation', 'TLS inspection'],
    tools: ['Suricata', 'Zeek', 'FastNetMon'],
  },
  {
    layer: 'Security Operations',
    controls: ['SIEM', 'SOAR', 'Threat intel', 'Incident response'],
    tools: ['Wazuh SIEM', 'TheHive', 'MISP', 'Shuffle'],
  },
  {
    layer: 'Data Protection',
    controls: ['Encryption at rest', 'Encryption in transit', 'DLP', 'Backup encryption'],
    tools: ['LUKS', 'Vault transit', 'ClamAV'],
  },
];

export const threatModel = [
  {
    threat: 'Physical tampering with edge nodes',
    likelihood: 'Medium',
    impact: 'High',
    mitigation: 'Tamper-evident enclosures, GPS tracking, accelerometer alerts, redundant coverage',
  },
  {
    threat: 'Network interception / man-in-the-middle',
    likelihood: 'Medium',
    impact: 'High',
    mitigation: 'mTLS everywhere, certificate pinning, WireGuard tunnels, network segmentation',
  },
  {
    threat: 'Insider threat / privileged abuse',
    likelihood: 'Low',
    impact: 'Critical',
    mitigation: 'PAM with session recording, just-in-time access, behavioral analytics, separation of duties',
  },
  {
    threat: 'Ransomware on command center',
    likelihood: 'Low',
    impact: 'Critical',
    mitigation: 'Air-gapped backups, application whitelisting, EDR, offline recovery procedures',
  },
  {
    threat: 'AI model poisoning / evasion',
    likelihood: 'Low',
    impact: 'High',
    mitigation: 'Adversarial training, input validation, model versioning, human-in-the-loop verification',
  },
  {
    threat: 'Supply chain compromise',
    likelihood: 'Low',
    impact: 'High',
    mitigation: 'Hardware attestation, signed firmware, vendor diversity, secure boot',
  },
];

export const dataArchitecture = {
  hotStorage: {
    technology: 'Redis Cluster + TimescaleDB',
    retention: '7 days',
    useCase: 'Real-time dashboards, alerting, session state',
    capacity: '5 TB',
  },
  warmStorage: {
    technology: 'PostgreSQL + ClickHouse',
    retention: '90 days',
    useCase: 'Operational reporting, incident investigation, analytics',
    capacity: '50 TB',
  },
  coldStorage: {
    technology: 'MinIO (S3-compatible) + Glacier policy',
    retention: '7 years',
    useCase: 'Compliance, forensic archive, model training datasets',
    capacity: '500 TB',
  },
  dataLake: {
    technology: 'Apache Iceberg + Trino + Spark',
    format: 'Parquet + Avro',
    useCase: 'ML training, historical analysis, regulatory reporting',
    capacity: '1 PB (projected)',
  },
  eventStreaming: {
    technology: 'Apache Kafka (3-node cluster)',
    throughput: '500K events/sec',
    useCase: 'Event sourcing, inter-service communication, audit trail',
    retention: '30 days',
  },
  metadataCatalog: {
    technology: 'Apache Atlas + DataHub',
    useCase: 'Data lineage, schema registry, discovery, governance',
  },
};

export const dashboardSpecs = [
  {
    name: 'Executive Dashboard',
    audience: 'C-Suite, Board, Investors',
    kpis: ['Security posture score', 'Operational uptime', 'Incident trends', 'Financial performance', 'Risk heat map'],
    refresh: '5 minutes',
    devices: 'Desktop, tablet, mobile',
  },
  {
    name: 'Operations Dashboard',
    audience: 'Security Operations Center, Facility Managers',
    kpis: ['Live camera feeds', 'Active alerts', 'Patrol status', 'Access control events', 'Environmental status'],
    refresh: 'Real-time (< 1s)',
    devices: 'Multi-screen command center',
  },
  {
    name: 'Technical Dashboard',
    audience: 'IT Engineers, DevOps, System Architects',
    kpis: ['System health', 'Network topology', 'Storage utilization', 'AI inference metrics', 'Error rates'],
    refresh: 'Real-time (< 1s)',
    devices: 'Desktop, laptop',
  },
  {
    name: 'Environmental Dashboard',
    audience: 'Environmental Officers, Compliance, HSE',
    kpis: ['Weather overlay', 'Flood risk zones', 'Air quality index', 'Water quality trends', 'Heat maps'],
    refresh: '1 minute',
    devices: 'Desktop, tablet',
  },
];

export const hardwareBOM = [
  {
    category: 'Cameras',
    items: [
      { name: 'PTZ 4K Camera (Hikvision DS-2DF8C842IXS-AELW)', qty: 24, unitPrice: 450000, totalPrice: 10800000, specs: '4K, 42x zoom, IR 500m, IP67, WDR' },
      { name: 'Fixed Bullet 4K Camera (Hikvision DS-2CD2087G2-L)', qty: 60, unitPrice: 85000, totalPrice: 5100000, specs: '4K, ColorVu, IR 60m, IP67' },
      { name: 'Thermal Camera (Hikvision DS-2TD2617B)', qty: 12, unitPrice: 1200000, totalPrice: 14400000, specs: '640x512, 17μm, fire detection, perimeter' },
      { name: 'ANPR Camera (Hikvision iDS-2CD7A26G0/P-IZHSY)', qty: 16, unitPrice: 350000, totalPrice: 5600000, specs: '2MP, motorized, ANPR, red-light' },
      { name: 'Drone (DJI Matrice 30T)', qty: 2, unitPrice: 4500000, totalPrice: 9000000, specs: 'Thermal, 200x zoom, 41min flight, IP55' },
    ],
  },
  {
    category: 'Weather & Environmental',
    items: [
      { name: 'Automatic Weather Station (Davis Vantage Pro2)', qty: 6, unitPrice: 450000, totalPrice: 2700000, specs: 'Temp, humidity, wind, rain, barometer, solar' },
      { name: 'Flood Level Sensor (VEGAPULS C 21)', qty: 12, unitPrice: 280000, totalPrice: 3360000, specs: 'Radar, 0-15m, 4-20mA, IP66' },
      { name: 'Air Quality Monitor (Aeroqual AQY)', qty: 8, unitPrice: 1800000, totalPrice: 14400000, specs: 'PM2.5, PM10, O3, NO2, CO, SO2' },
      { name: 'Water Quality Sonde (YSI EXO2)', qty: 4, unitPrice: 3500000, totalPrice: 14000000, specs: 'Multi-parameter, telemetry, self-cleaning' },
      { name: 'Soil Sensor (Sentek Drill & Drop)', qty: 10, unitPrice: 320000, totalPrice: 3200000, specs: 'Moisture, temp, salinity, 3 depths' },
      { name: 'Noise Monitor (Svantek SV 307)', qty: 6, unitPrice: 850000, totalPrice: 5100000, specs: 'Class 1, 1/3 octave, weatherproof' },
    ],
  },
  {
    category: 'Servers & Compute',
    items: [
      { name: 'Edge Compute Node (NVIDIA Jetson AGX Orin)', qty: 12, unitPrice: 1800000, totalPrice: 21600000, specs: '275 TOPS, 64GB, 256GB SSD, 5G modem' },
      { name: 'Primary Server (Dell PowerEdge R750)', qty: 4, unitPrice: 8500000, totalPrice: 34000000, specs: '2x Xeon Gold, 256GB RAM, 8x 3.84TB SSD' },
      { name: 'GPU Server (Dell PowerEdge R750xa)', qty: 2, unitPrice: 18500000, totalPrice: 37000000, specs: '4x A100 40GB, 512GB RAM, NVMe' },
      { name: 'Storage Server (Dell PowerEdge R750)', qty: 2, unitPrice: 12000000, totalPrice: 24000000, specs: '256GB RAM, 12x 18TB HDD, RAID 6' },
      { name: 'Backup Server (Dell PowerEdge R650)', qty: 2, unitPrice: 5500000, totalPrice: 11000000, specs: '2x Xeon Silver, 128GB RAM, 4x 3.84TB' },
    ],
  },
  {
    category: 'Networking',
    items: [
      { name: 'Core Switch (Cisco Catalyst 9500)', qty: 2, unitPrice: 6500000, totalPrice: 13000000, specs: '48x 10G, 4x 100G, Layer 3, redundant PSU' },
      { name: 'Access Switch (Cisco Catalyst 9300)', qty: 8, unitPrice: 1800000, totalPrice: 14400000, specs: '48x 1G, 4x 10G uplink, PoE+' },
      { name: 'Edge Router (Cisco ISR 4461)', qty: 2, unitPrice: 4200000, totalPrice: 8400000, specs: '10Gbps, LTE backup, SD-WAN ready' },
      { name: 'Wireless AP (Cisco Catalyst 9136)', qty: 24, unitPrice: 280000, totalPrice: 6720000, specs: 'WiFi 6E, 4x4:4, outdoor rated' },
      { name: 'LoRaWAN Gateway (Multitech Conduit)', qty: 8, unitPrice: 350000, totalPrice: 2800000, specs: '8-channel, IP67, PoE, GPS' },
      { name: 'Fiber ODF & Patch Panels', qty: 4, unitPrice: 450000, totalPrice: 1800000, specs: '72-port, LC/UPC, splice trays' },
    ],
  },
  {
    category: 'Storage',
    items: [
      { name: 'Primary SAN (Dell PowerStore 500T)', qty: 1, unitPrice: 28000000, totalPrice: 28000000, specs: '240TB usable, NVMe, replication' },
      { name: 'Backup NAS (Synology RS4021xs+)', qty: 2, unitPrice: 3500000, totalPrice: 7000000, specs: '24-bay, 10GbE, snapshot replication' },
      { name: 'Tape Library (IBM TS4300)', qty: 1, unitPrice: 8500000, totalPrice: 8500000, specs: 'LTO-9, 40 slots, 1.2PB compressed' },
      { name: 'Object Storage (MinIO Cluster)', qty: 1, unitPrice: 6000000, totalPrice: 6000000, specs: '4-node, 480TB, erasure coding' },
    ],
  },
  {
    category: 'Displays & Command Center',
    items: [
      { name: 'Video Wall (LG 55VM5E)', qty: 12, unitPrice: 1800000, totalPrice: 21600000, specs: '55" FHD, 3.5mm bezel, 500cd/m²' },
      { name: 'Operator Workstation Monitor (Dell U4323QE)', qty: 8, unitPrice: 650000, totalPrice: 5200000, specs: '43" 4K, USB-C, KVM' },
      { name: 'Executive Display (Samsung QM98T)', qty: 2, unitPrice: 3200000, totalPrice: 6400000, specs: '98" 4K, 500cd/m², 24/7 rated' },
      { name: 'Video Wall Controller (Datapath Fx4)', qty: 2, unitPrice: 2800000, totalPrice: 5600000, specs: '4K input, 4 outputs, genlock' },
    ],
  },
  {
    category: 'Power & UPS',
    items: [
      { name: 'UPS (APC Symmetra PX 40kW)', qty: 2, unitPrice: 18500000, totalPrice: 37000000, specs: '40kW, scalable, N+1, SNMP' },
      { name: 'UPS (APC Smart-UPS SRT 5000)', qty: 4, unitPrice: 2800000, totalPrice: 11200000, specs: '5kVA, online, rackmount, EPO' },
      { name: 'Solar Array + Battery (10kW hybrid)', qty: 12, unitPrice: 4500000, totalPrice: 54000000, specs: '10kW panels, 30kWh LiFePO4, hybrid inverter' },
      { name: 'Diesel Generator (Cummins C50D5)', qty: 2, unitPrice: 12000000, totalPrice: 24000000, specs: '50kVA, auto-start, 7-day fuel' },
      { name: 'PDU (APC Switched Rack PDU)', qty: 16, unitPrice: 280000, totalPrice: 4480000, specs: 'Metered, switched, 32A, C13/C19' },
    ],
  },
];

export function calculateTotalBudget() {
  let total = 0;
  hardwareBOM.forEach((category) => {
    category.items.forEach((item) => {
      total += item.totalPrice;
    });
  });
  return total;
}

export const staffingPlan = {
  mvp: {
    total: 28,
    breakdown: [
      { role: 'Chief Technology Officer', count: 1, type: 'Executive' },
      { role: 'Chief Security Officer', count: 1, type: 'Executive' },
      { role: 'Systems Architect', count: 2, type: 'Engineering' },
      { role: 'Software Engineers (Backend)', count: 4, type: 'Engineering' },
      { role: 'Software Engineers (Frontend)', count: 2, type: 'Engineering' },
      { role: 'DevOps / SRE Engineers', count: 2, type: 'Engineering' },
      { role: 'AI / ML Engineers', count: 3, type: 'Engineering' },
      { role: 'GIS Specialists', count: 2, type: 'Engineering' },
      { role: 'Cybersecurity Engineers', count: 2, type: 'Security' },
      { role: 'SOC Analysts (L1/L2)', count: 4, type: 'Security' },
      { role: 'Network Engineers', count: 2, type: 'Operations' },
      { role: 'Field Technicians', count: 3, type: 'Operations' },
    ],
  },
  regional: {
    total: 85,
    additional: [
      { role: 'Regional Operations Manager', count: 3, type: 'Management' },
      { role: 'Site Reliability Engineers', count: 6, type: 'Engineering' },
      { role: 'Data Engineers', count: 4, type: 'Engineering' },
      { role: 'Additional SOC Analysts', count: 12, type: 'Security' },
      { role: 'Penetration Testers', count: 2, type: 'Security' },
      { role: 'Field Technicians', count: 8, type: 'Operations' },
      { role: 'Customer Success Managers', count: 4, type: 'Commercial' },
      { role: 'Sales Engineers', count: 3, type: 'Commercial' },
    ],
  },
  continental: {
    total: 240,
    additional: [
      { role: 'Country Managers', count: 8, type: 'Management' },
      { role: 'Platform Engineers', count: 15, type: 'Engineering' },
      { role: 'AI Research Scientists', count: 6, type: 'Engineering' },
      { role: 'Data Scientists', count: 10, type: 'Engineering' },
      { role: 'Security Architects', count: 4, type: 'Security' },
      { role: 'SOC Managers', count: 4, type: 'Security' },
      { role: 'SOC Analysts (L1/L2/L3)', count: 32, type: 'Security' },
      { role: 'Incident Response Team', count: 8, type: 'Security' },
      { role: 'Operations Managers', count: 6, type: 'Operations' },
      { role: 'Field Technicians', count: 24, type: 'Operations' },
      { role: 'Business Development', count: 12, type: 'Commercial' },
      { role: 'Support Engineers', count: 8, type: 'Commercial' },
    ],
  },
};

export const financialModel = {
  mvpBudget: {
    hardware: 425000000,
    software: 35000000,
    implementation: 25000000,
    training: 10000000,
    contingency: 5000000,
    total: 500000000,
  },
  year1: {
    capex: 500000000,
    opex: 120000000,
    revenue: 0,
    net: -620000000,
  },
  year2: {
    capex: 180000000,
    opex: 240000000,
    revenue: 350000000,
    net: -70000000,
  },
  year3: {
    capex: 120000000,
    opex: 420000000,
    revenue: 850000000,
    net: 310000000,
  },
  saasPricing: {
    basic: { price: 2500000, features: 'Monitoring, alerts, basic reporting', target: 'Small estates (< 2 km²)' },
    professional: { price: 7500000, features: 'Full platform, AI analytics, digital twin', target: 'Universities, industrial parks' },
    enterprise: { price: 25000000, features: 'Multi-site, custom AI, dedicated SOC', target: 'Mining, energy, smart cities' },
  },
  serviceRevenue: {
    installation: '15-25% of hardware cost',
    managedServices: '₦500K - ₦2M per site/month',
    consulting: '₦50K - ₦150K per consultant/day',
    training: '₦2M - ₦5M per cohort',
  },
};

export const roadmap = [
  {
    phase: 'Phase 1: Estate Deployment',
    timeline: 'Months 1-12',
    focus: 'University of Ibadan pilot (10-12 km²)',
    deliverables: ['120 cameras deployed', '12 edge nodes', 'Command center operational', 'AI models trained', 'Digital twin baseline'],
    budget: '₦500M',
    success: '99.5% uptime, < 3 min response, 90% detection accuracy',
  },
  {
    phase: 'Phase 2: Multi-Estate Deployment',
    timeline: 'Months 13-24',
    focus: '5 additional estates across Nigeria',
    deliverables: ['Multi-tenant platform', 'Regional SOC', 'Satellite DR site', 'Mobile app v2', 'API marketplace'],
    budget: '₦1.2B',
    success: '6 sites operational, 50+ subscribers',
  },
  {
    phase: 'Phase 3: Smart City Deployment',
    timeline: 'Months 25-36',
    focus: 'Ibadan smart city corridor (50 km²)',
    deliverables: ['City-wide digital twin', 'Traffic AI integration', 'Public safety fusion', 'Citizen mobile app', 'Open data portal'],
    budget: '₦2.5B',
    success: '200K citizens served, 30% crime reduction',
  },
  {
    phase: 'Phase 4: National Infrastructure Platform',
    timeline: 'Years 4-5',
    focus: 'National critical infrastructure (power, oil, rail)',
    deliverables: ['Federal compliance module', 'Cross-border data sharing', 'National threat intel', 'Satellite constellation', 'AI sovereign cloud'],
    budget: '₦8B',
    success: 'Federal contracts, 20+ states covered',
  },
  {
    phase: 'Phase 5: Pan-African Network',
    timeline: 'Years 6-8',
    focus: '15 African countries, 500+ assets',
    deliverables: ['Continental SOC', 'Multi-language AI', 'Cross-border logistics', 'African threat intel sharing', 'UN partnership'],
    budget: '₦25B',
    success: 'Largest African infrastructure security platform',
  },
];

export const investorDeliverables = {
  narrative: `AIPRN is building the digital nervous system for African infrastructure. As the continent's cities expand and critical assets multiply, there is no comprehensive, Africa-built platform to protect them. We combine computer vision, digital twin technology, environmental intelligence, and cybersecurity into a single pane of glass — designed from day one for African realities: unreliable power, limited bandwidth, and extreme weather. Our first deployment at the University of Ibadan (₦500M, 10-12 km²) proves the model. By year 5, we become the national infrastructure security backbone. By year 8, we are the pan-African standard.`,
  competitiveAdvantage: [
    'Africa-first design: Built for unreliable power, low bandwidth, and harsh environments',
    'Open-source stack: 70% lower software costs vs proprietary competitors (Genetec, Milestone)',
    'Digital twin + AI: Competitors offer cameras; we offer predictive intelligence',
    'Multi-tenant from day one: Single platform scales from one estate to a continent',
    'Local data sovereignty: All data stays in Africa, compliant with emerging regulations',
    'Vertical integration: Hardware, software, AI, and operations — one vendor, one throat to choke',
  ],
  marketOpportunity: {
    tam: '$45B by 2030 (African physical security + smart city infrastructure)',
    sam: '$8B (Nigeria + Ghana + Kenya + South Africa)',
    som: '$400M (Addressable in first 5 years)',
    growth: 'CAGR 18.5% (2024-2030)',
  },
  goToMarket: [
    'Anchor tenant: University of Ibadan (proof of concept + reference)',
    'Sector expansion: Universities → Industrial parks → Mining → Energy → Smart cities',
    'Geographic expansion: Nigeria → Ghana → Kenya → South Africa → Francophone Africa',
    'Channel partners: System integrators, telecoms (MTN, Airtel), government contractors',
    'Revenue model: 40% SaaS subscriptions, 35% managed services, 25% professional services',
  ],
  fundraising: {
    seed: { amount: '₦500M ($312K)', use: 'MVP development, pilot deployment', timeline: 'Q1 2025' },
    seriesA: { amount: '$3M', use: 'Multi-estate expansion, team growth, product maturation', timeline: 'Q4 2025' },
    seriesB: { amount: '$12M', use: 'Smart city deployments, international expansion, AI R&D', timeline: 'Q2 2027' },
    seriesC: { amount: '$40M', use: 'Pan-African scale, M&A, potential IPO preparation', timeline: '2029' },
  },
};
