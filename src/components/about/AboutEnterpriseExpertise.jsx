import React, { useState } from 'react';
import { 
  Network, 
  Server, 
  ShieldCheck, 
  Terminal, 
  Cpu, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Compass, 
  Zap,
  Activity,
  GitBranch
} from 'lucide-react';
import styles from './AboutEnterpriseExpertise.module.css';

/**
 * CHAPTER 02 — Building Enterprise Expertise
 * Concept: "Learn Beyond Theory"
 * Features:
 * - Architectural enterprise network topology transformer
 * - 4 Interactive Infrastructure Layers (Physical Racks -> Fabric Overlay -> Security Perimeter -> Automation)
 * - Live Node Inspector displaying verified Cisco/Palo Alto equipment specs
 * - Real CLI inspection modal & verified datacenter cabling photos
 */
export function AboutEnterpriseExpertise({ onOpenDemo }) {
  const [activeLayer, setActiveLayer] = useState('physical');
  const [activeNode, setActiveNode] = useState('leaf1');

  const layers = [
    {
      id: 'physical',
      fig: 'LAYER 01',
      title: 'Physical Infrastructure',
      subtitle: '42U Hardware Rack Pods & Single-Mode LC Fiber',
      desc: 'Master the tactile reality of datacenter engineering: structured Cat6A patch bays, SFP+ 10G/40G/100G optical transceivers, and dual redundant power feeds.',
      highlight: '100% Real Hardware CLI',
      nodes: [
        { id: 'leaf1', name: 'Nexus 9300-FX3 (Leaf 01)', ip: '10.100.1.11', type: 'Datacenter Switch', status: 'Online · 100G Uplink' },
        { id: 'leaf2', name: 'Nexus 9300-FX3 (Leaf 02)', ip: '10.100.1.12', type: 'Datacenter Switch', status: 'Online · 100G Uplink' },
        { id: 'spine1', name: 'Nexus 9336C-FX2 (Spine 01)', ip: '10.100.1.1', type: 'Spine Core Fabric', status: 'Line-Rate 3.6 Tbps' }
      ]
    },
    {
      id: 'fabric',
      fig: 'LAYER 02',
      title: 'Spine-Leaf & VXLAN Fabric',
      subtitle: 'Multi-Tenant BGP-EVPN Overlay Topology',
      desc: 'Graduate from simple flat VLANs to scalable enterprise spine-and-leaf datacenter fabrics. Configure VTEP endpoints, distributed Anycast Gateways, and EVPN route-types.',
      highlight: 'BGP EVPN & VXLAN Multi-Tenant',
      nodes: [
        { id: 'evpn1', name: 'VTEP Anycast GW (VRF PROD)', ip: '192.168.10.1/24', type: 'Distributed L3 Gateway', status: 'Active-Active Routing' },
        { id: 'evpn2', name: 'BGP Route Reflector (Spine)', ip: '10.255.255.1', type: 'BGP L2VPN EVPN', status: 'Address Family EVPN' }
      ]
    },
    {
      id: 'security',
      fig: 'LAYER 03',
      title: 'Perimeter Defense & SD-WAN',
      subtitle: 'Palo Alto PA-3220 & Cisco Catalyst SD-WAN',
      desc: 'Lock down multi-site enterprise traffic. Construct IPsec crypto tunnels, configure Cisco Catalyst SD-WAN vEdges, and inspect Layer 7 App-ID on Palo Alto next-gen firewalls.',
      highlight: 'Zero-Trust Next-Gen Security',
      nodes: [
        { id: 'ngfw1', name: 'Palo Alto PA-3220 (HA-1 Active)', ip: '172.16.1.1', type: 'Next-Gen Firewall', status: 'Active / Passive HA Sync' },
        { id: 'sdwan1', name: 'Cisco ISR 4451-X (vEdge Hub)', ip: '198.51.100.1', type: 'SD-WAN Gateway', status: 'Encrypted IPsec DTLS' }
      ]
    },
    {
      id: 'automation',
      fig: 'LAYER 04',
      title: 'Network Programmability',
      subtitle: 'Python, Ansible & Cisco DevNet Telemetry',
      desc: 'Transform manual CLI configuration into automated, version-controlled infrastructure as code. Query live device state via RESTCONF, parse JSON payloads, and deploy multi-device playbooks.',
      highlight: 'Infrastructure As Code (IaC)',
      nodes: [
        { id: 'py1', name: 'Python Netmiko Orchestrator', ip: '10.200.0.50', type: 'Automation Engine', status: 'SSH Paramiko Socket' },
        { id: 'ans1', name: 'Ansible Core Playbook Hub', ip: '10.200.0.51', type: 'Config Management', status: 'YAML Idempotent Run' }
      ]
    }
  ];

  const currentLayer = layers.find(l => l.id === activeLayer) || layers[0];

  return (
    <section className={styles.expertiseSection} aria-label="Chapter 02: Building Enterprise Expertise">
      {/* Background Isometric Grid */}
      <div className={styles.isometricGrid} aria-hidden="true" />

      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.figureEyebrow}>
            <Compass size={12} className={styles.badgeIcon} />
            <span>FIG. 02 · CHAPTER 02 · BUILDING ENTERPRISE EXPERTISE</span>
          </div>

          <h2 className={styles.sectionHeading}>
            Learn Beyond Theory. <br />
            <span className={styles.headingItalic}>Construct Real-World Enterprise Networks.</span>
          </h2>

          <p className={styles.sectionDescription}>
            I-Medita focuses on building practical technology knowledge through professional training 
            and hands-on learning. Watch textbook network diagrams transform into interconnected enterprise ecosystems.
          </p>
        </div>

        {/* Layer Selector Bar */}
        <div className={styles.layerSelectorBar}>
          {layers.map((l) => {
            const isActive = activeLayer === l.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setActiveLayer(l.id);
                  setActiveNode(l.nodes[0]?.id || '');
                }}
                className={`${styles.layerTabBtn} ${isActive ? styles.layerTabActive : ''}`}
              >
                <span className={styles.layerFig}>{l.fig}</span>
                <span className={styles.layerTitle}>{l.title}</span>
              </button>
            );
          })}
        </div>

        {/* Main Stage: Interactive Topology Board + Technical Inspector */}
        <div className={styles.stageBoard}>
          
          {/* LEFT: Architectural Topology Vector Visualizer */}
          <div className={styles.topologyViewport}>
            <div className={styles.viewportHeader}>
              <div className={styles.viewportMeta}>
                <span className={styles.metaDwg}>TOPOLOGY REF: IMD-NET-L{layers.findIndex(l => l.id === activeLayer) + 1}</span>
                <span className={styles.metaBadge}>{currentLayer.highlight}</span>
              </div>
              <div className={styles.viewportStatus}>
                <span className={styles.livePulse} />
                <span>TOPOLOGY ACTIVE</span>
              </div>
            </div>

            {/* SVG Interactive Topology Diagram */}
            <div className={styles.svgCanvas}>
              <svg viewBox="0 0 640 400" className={styles.topologySvg} fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background Grid Accent */}
                <g stroke="#e2e8f0" strokeWidth="0.8" opacity="0.6">
                  <line x1="80" y1="0" x2="80" y2="400" />
                  <line x1="200" y1="0" x2="200" y2="400" />
                  <line x1="320" y1="0" x2="320" y2="400" />
                  <line x1="440" y1="0" x2="440" y2="400" />
                  <line x1="560" y1="0" x2="560" y2="400" />
                  <line x1="0" y1="100" x2="640" y2="100" />
                  <line x1="0" y1="200" x2="640" y2="200" />
                  <line x1="0" y1="300" x2="640" y2="300" />
                </g>

                {/* Connecting Bus Links */}
                <g stroke="#0b63e5" strokeWidth="1.5" opacity="0.75">
                  <path d="M160 120 L320 80 L480 120" strokeDasharray="4 3" />
                  <path d="M160 120 L240 260 L320 80" />
                  <path d="M480 120 L400 260 L320 80" />
                  <path d="M240 260 L400 260" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
                  <path d="M320 80 L320 330" stroke="#d97706" strokeDasharray="2 3" />
                </g>

                {/* Spine Node (Top Center) */}
                <g transform="translate(320, 80)">
                  <rect x="-70" y="-30" width="140" height="60" rx="8" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
                  <circle cx="-50" cy="0" r="4" fill="#38bdf8" />
                  <text x="-35" y="4" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">SPINE-01 (100G)</text>
                  <text x="-35" y="18" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">Nexus 9336C-FX2</text>
                </g>

                {/* Leaf Node 1 (Mid Left) */}
                <g transform="translate(160, 120)">
                  <rect x="-65" y="-28" width="130" height="56" rx="8" fill="#1e293b" stroke="#0b63e5" strokeWidth="1.2" />
                  <circle cx="-45" cy="0" r="3.5" fill="#22c55e" />
                  <text x="-30" y="4" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="bold">LEAF-01 (N9300)</text>
                  <text x="-30" y="16" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">VXLAN VTEP 1</text>
                </g>

                {/* Leaf Node 2 (Mid Right) */}
                <g transform="translate(480, 120)">
                  <rect x="-65" y="-28" width="130" height="56" rx="8" fill="#1e293b" stroke="#0b63e5" strokeWidth="1.2" />
                  <circle cx="-45" cy="0" r="3.5" fill="#22c55e" />
                  <text x="-30" y="4" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="bold">LEAF-02 (N9300)</text>
                  <text x="-30" y="16" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">VXLAN VTEP 2</text>
                </g>

                {/* Security Node (Bottom Left) */}
                <g transform="translate(240, 260)">
                  <rect x="-70" y="-28" width="140" height="56" rx="8" fill="#0f172a" stroke="#ea580c" strokeWidth="1.5" />
                  <circle cx="-50" cy="0" r="3.5" fill="#facc15" />
                  <text x="-35" y="4" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">PA-3220 NGFW HA</text>
                  <text x="-35" y="16" fill="#fdba74" fontSize="8" fontFamily="sans-serif">App-ID L7 Filter</text>
                </g>

                {/* SD-WAN Node (Bottom Right) */}
                <g transform="translate(400, 260)">
                  <rect x="-70" y="-28" width="140" height="56" rx="8" fill="#0f172a" stroke="#0284c7" strokeWidth="1.5" />
                  <circle cx="-50" cy="0" r="3.5" fill="#38bdf8" />
                  <text x="-35" y="4" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">ISR 4451-X SD-WAN</text>
                  <text x="-35" y="16" fill="#7dd3fc" fontSize="8" fontFamily="sans-serif">DTLS IPsec Hub</text>
                </g>

                {/* Automation Controller (Bottom Center) */}
                <g transform="translate(320, 350)">
                  <rect x="-80" y="-22" width="160" height="44" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.2" />
                  <circle cx="-60" cy="0" r="3" fill="#34d399" />
                  <text x="-48" y="4" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">PYTHON RESTCONF HUB</text>
                </g>
              </svg>
            </div>

            <div className={styles.viewportFooter}>
              <span>INTERACTIVE MULTI-VENDOR TOPOLOGY · CISCO · PALO ALTO · CHECK POINT</span>
            </div>
          </div>

          {/* RIGHT: Active Layer Detailed Dossier */}
          <div className={styles.inspectorCol}>
            
            <div className={styles.inspectorHeader}>
              <span className={styles.inspectorEyebrow}>{currentLayer.fig} SPECIFICATION</span>
              <h3 className={styles.inspectorTitle}>{currentLayer.title}</h3>
              <p className={styles.inspectorSub}>{currentLayer.subtitle}</p>
            </div>

            <p className={styles.inspectorDesc}>{currentLayer.desc}</p>

            {/* Active Nodes List */}
            <div className={styles.nodesWrapper}>
              <div className={styles.nodesHeader}>
                <Server size={13} className={styles.nodeIcon} />
                <span>Configured Appliances In This Topology:</span>
              </div>

              <div className={styles.nodesList}>
                {currentLayer.nodes.map((node) => {
                  const isNodeActive = activeNode === node.id;
                  return (
                    <div 
                      key={node.id} 
                      className={`${styles.nodeItem} ${isNodeActive ? styles.nodeSelected : ''}`}
                      onClick={() => setActiveNode(node.id)}
                    >
                      <div className={styles.nodeTopRow}>
                        <span className={styles.nodeName}>{node.name}</span>
                        <span className={styles.nodeTypeBadge}>{node.type}</span>
                      </div>
                      <div className={styles.nodeBottomRow}>
                        <span className={styles.nodeIp}>IP: {node.ip}</span>
                        <span className={styles.nodeStatusText}>{node.status}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Practical Takeaway Card */}
            <div className={styles.takeawayCard}>
              <CheckCircle2 size={15} className={styles.takeawayIcon} />
              <div className={styles.takeawayContent}>
                <span className={styles.takeawayTitle}>Hands-On Classroom Outcome:</span>
                <p className={styles.takeawayText}>
                  Students at I-Medita cable these exact appliances, configure live routing protocols, 
                  and troubleshoot injected network partitions in real time.
                </p>
              </div>
            </div>

            {/* Action Button */}
            <button
              type="button"
              onClick={() => onOpenDemo && onOpenDemo(`Chapter 02 Topology: ${currentLayer.title}`)}
              className={styles.demoActionBtn}
            >
              <span>Explore Hands-On Syllabus</span>
              <ArrowRight size={14} />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutEnterpriseExpertise;
