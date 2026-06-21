import { motion } from 'framer-motion';
import { Lock, Shield, Key, Fingerprint, Eye, Network, AlertTriangle, FileCheck, Server } from 'lucide-react';
import MermaidDiagram from '../components/MermaidDiagram';
import { cybersecurityLayers, threatModel } from '../data/architectureData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const securityArchitectureDiagram = `
flowchart TB
    subgraph "Perimeter"
        P1[Firewall - pfSense]
        P2[WAF - ModSecurity]
        P3[DDoS Protection - FastNetMon]
    end

    subgraph "Network"
        N1[IDS/IPS - Suricata]
        N2[Network Segmentation - VLANs]
        N3[Zero Trust Mesh - OpenZiti]
        N4[TLS Inspection]
    end

    subgraph "Identity"
        I1[Keycloak IAM]
        I2[HashiCorp Vault]
        I3[MFA - TOTP/WebAuthn]
        I4[PAM - Teleport]
        I5[RBAC + ABAC]
    end

    subgraph "Endpoints"
        E1[Wazuh EDR]
        E2[OSQuery]
        E3[Application Whitelisting]
        E4[Device Attestation]
    end

    subgraph "Security Operations"
        S1[Wazuh SIEM]
        S2[TheHive SOAR]
        S3[MISP Threat Intel]
        S4[Shuffle Automation]
    end

    subgraph "Data Protection"
        D1[LUKS Encryption]
        D2[Vault Transit]
        D3[Backup Encryption]
        D4[DLP Policies]
    end

    P1 --> N1
    P2 --> N2
    P3 --> N3

    N1 --> I1
    N2 --> I1
    N3 --> I1
    N4 --> I1

    I1 --> E1
    I2 --> E2
    I3 --> E3
    I4 --> E4
    I5 --> E1

    E1 --> S1
    E2 --> S1
    E3 --> S1
    E4 --> S1

    S1 --> S2
    S2 --> S3
    S3 --> S4

    S1 --> D1
    S2 --> D2
    S4 --> D3
    S4 --> D4
`;

export default function Cybersecurity() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <motion.div variants={fadeIn}>
        <h1 className="text-3xl font-bold text-white mb-2">Cybersecurity Architecture</h1>
        <p className="text-slate-400">Zero Trust, SIEM, SOC, and defense in depth</p>
      </motion.div>

      {/* Architecture Diagram */}
      <motion.div variants={fadeIn}>
        <MermaidDiagram chart={securityArchitectureDiagram} title="Cybersecurity Architecture" />
      </motion.div>

      {/* Security Layers */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Shield className="w-6 h-6 text-emerald-400" />
          Defense-in-Depth Layers
        </h2>
        <div className="space-y-4">
          {cybersecurityLayers.map((layer, index) => {
            const icons = [Network, Key, Server, Network, Eye, Lock];
            const Icon = icons[index];
            const colors = ['emerald', 'blue', 'violet', 'amber', 'red', 'cyan'];
            const color = colors[index];
            return (
              <motion.div key={layer.layer} variants={fadeIn} className="glass-panel p-5">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-${color}-500/10`}>
                    <Icon className={`w-6 h-6 text-${color}-400`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">{layer.layer}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Controls</span>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {layer.controls.map((c) => (
                            <span key={c} className="px-2 py-1 rounded-md bg-slate-700/50 text-xs text-slate-300">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Tools</span>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {layer.tools.map((t) => (
                            <span key={t} className="px-2 py-1 rounded-md bg-slate-700/50 text-xs text-slate-300">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Identity & Access */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Key className="w-6 h-6 text-emerald-400" />
          Identity & Access Management
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-3">
              <Fingerprint className="w-5 h-5 text-emerald-400" />
              <h3 className="font-semibold text-white">Multi-Factor Authentication</h3>
            </div>
            <div className="space-y-2">
              {[
                'TOTP via authenticator apps (Google Authenticator, Authy)',
                'WebAuthn / FIDO2 hardware security keys',
                'SMS fallback for non-technical users (temporary)',
                'Biometric for mobile patrol applications',
                'Certificate-based for service accounts',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-3">
              <Lock className="w-5 h-5 text-blue-400" />
              <h3 className="font-semibold text-white">Privileged Access Management</h3>
            </div>
            <div className="space-y-2">
              {[
                'Just-in-time access with automatic expiry',
                'Session recording for all privileged sessions',
                'Break-glass procedures with dual authorization',
                'Regular access certification campaigns',
                'Integration with HR for automatic deprovisioning',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Threat Model */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <AlertTriangle className="w-6 h-6 text-emerald-400" />
          Threat Model & Mitigations
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Threat</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Likelihood</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Impact</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Mitigation</th>
              </tr>
            </thead>
            <tbody>
              {threatModel.map((threat) => (
                <tr key={threat.threat} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 text-white font-medium">{threat.threat}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${
                      threat.likelihood === 'High' ? 'badge-danger' :
                      threat.likelihood === 'Medium' ? 'badge-warning' :
                      'badge-success'
                    }`}>{threat.likelihood}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`badge ${
                      threat.impact === 'Critical' ? 'badge-danger' :
                      threat.impact === 'High' ? 'badge-warning' :
                      'badge-success'
                    }`}>{threat.impact}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-300 text-xs">{threat.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* SOC Design */}
      <motion.div variants={fadeIn}>
        <h2 className="section-title">
          <Eye className="w-6 h-6 text-emerald-400" />
          Security Operations Center (SOC)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-3">SOC Tier Structure</h3>
            <div className="space-y-3">
              <div className="border-l-2 border-emerald-500 pl-3">
                <div className="text-sm font-medium text-white">L1 - Alert Triage</div>
                <div className="text-xs text-slate-400">24/7 monitoring, initial classification, false positive filtering</div>
              </div>
              <div className="border-l-2 border-blue-500 pl-3">
                <div className="text-sm font-medium text-white">L2 - Investigation</div>
                <div className="text-xs text-slate-400">Deep analysis, threat hunting, correlation, escalation</div>
              </div>
              <div className="border-l-2 border-violet-500 pl-3">
                <div className="text-sm font-medium text-white">L3 - Incident Response</div>
                <div className="text-xs text-slate-400">Forensics, malware analysis, containment, recovery</div>
              </div>
            </div>
          </div>
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-3">SIEM Data Sources</h3>
            <div className="space-y-2">
              {[
                'Network flows (Zeek, Suricata)',
                'Endpoint telemetry (Wazuh)',
                'Authentication logs (Keycloak)',
                'Cloud audit trails (AWS CloudTrail)',
                'Physical access logs',
                'Camera AI alert metadata',
                'Environmental sensor anomalies',
              ].map((source) => (
                <div key={source} className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {source}
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel p-5">
            <h3 className="font-semibold text-white mb-3">Response Playbooks</h3>
            <div className="space-y-2">
              {[
                'Ransomware detection & containment',
                'Insider threat investigation',
                'Physical-cyber convergence event',
                'AI model evasion detection',
                'Supply chain compromise',
                'Nation-state APT indicators',
              ].map((playbook) => (
                <div key={playbook} className="flex items-center gap-2 text-sm text-slate-300">
                  <FileCheck className="w-3 h-3 text-blue-400" />
                  {playbook}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
