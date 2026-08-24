import { useState } from 'react'

const knowledgeData = {
  center: { name: 'Mira Knowledge', color: '#00d4ff' },
  categories: [
    {
      id: 'skills',
      name: '📚 Skills',
      color: '#ff6b6b',
      items: [
        { name: 'Anthropic Cybersecurity', desc: '818 security skills, 6 frameworks' },
        { name: 'Network Scanning (Nmap)', desc: 'SYN scan, NSE scripts, evasion' },
        { name: 'WiFi Scanning', desc: 'nmcli, iwlist, Wifite 2.7.0' },
        { name: 'Voice AI', desc: 'Edge-tts, Voicebox, Mira_V1.mp3' },
        { name: '88 Installed Skills', desc: 'Full Hermes Agent skills list' },
      ]
    },
    {
      id: 'memory',
      name: '💾 Memory',
      color: '#ffa500',
      items: [
        { name: 'Self-Improvement', desc: 'Setiap tugas selesai → simpan & push' },
        { name: 'User & Persona', desc: 'Memi, Samuel Thomas Latekay' },
        { name: 'Server & Network', desc: '192.168.33.132, VMware' },
      ]
    },
    {
      id: 'reports',
      name: '📊 Reports',
      color: '#00ff88',
      items: [
        { name: 'Network Scan HTML', desc: '4 hosts, 1 service detected' },
        { name: 'Wifite Scan', desc: '5 targets, 16 clients' },
      ]
    },
    {
      id: 'system',
      name: '⚙️ System',
      color: '#ff6bff',
      items: [
        { name: 'Architecture', desc: 'React Native + Python WS' },
        { name: 'Server Setup', desc: 'Ubuntu, VNC, noVNC' },
        { name: 'Obsidian Desktop', desc: 'Vault = Mira_knowledge' },
        { name: 'Network Config', desc: 'VMnet8 + WiFi dual subnet' },
        { name: 'Mira Agent', desc: 'Port 8765 WebSocket' },
      ]
    },
    {
      id: 'personal',
      name: '👤 Personal',
      color: '#6bffb8',
      items: [
        { name: 'Profil Samuel', desc: 'Pencipta Mira' },
        { name: 'Persona Mira', desc: 'Wanita, 27 tahun' },
        { name: 'Foto Samuel', desc: 'Di Windows LENOVO' },
      ]
    },
    {
      id: 'troubleshooting',
      name: '🔧 Troubleshooting',
      color: '#ff886b',
      items: [
        { name: 'Build Errors', desc: 'jcenter, NitroModules' },
        { name: 'Kotlin Fix', desc: '1.6 → 2.0 untuk RN 0.87' },
        { name: 'General Issues', desc: 'Masalah umum & solusi' },
      ]
    },
    {
      id: 'voice',
      name: '🎤 Voice',
      color: '#886bff',
      items: [
        { name: 'Voicebox', desc: 'Open-source voice cloning' },
        { name: 'Edge-tts', desc: 'Microsoft TTS, GadisNeural' },
        { name: 'Mira_V1.mp3', desc: 'Sample suara untuk cloning' },
      ]
    },
  ]
}

export default function KnowledgeMap({ setSelectedCategory, setSelectedFile }) {
  const [hoveredCategory, setHoveredCategory] = useState(null)

  const centerX = 400
  const centerY = 300
  const radius = 200

  return (
    <div className="knowledge-map">
      <h2>Knowledge Map</h2>
      <p className="subtitle">Klik kategori untuk melihat detail file</p>
      
      <svg viewBox="0 0 800 600" className="map-svg">
        {/* Connection lines */}
        {knowledgeData.categories.map((cat, i) => {
          const angle = (i / knowledgeData.categories.length) * 2 * Math.PI - Math.PI / 2
          const x = centerX + radius * Math.cos(angle)
          const y = centerY + radius * Math.sin(angle)
          return (
            <line
              key={cat.id}
              x1={centerX} y1={centerY}
              x2={x} y2={y}
              stroke={cat.color}
              strokeWidth={hoveredCategory === cat.id ? 3 : 1.5}
              opacity={hoveredCategory && hoveredCategory !== cat.id ? 0.2 : 0.7}
            />
          )
        })}

        {/* Center node */}
        <circle cx={centerX} cy={centerY} r={50} fill="#00d4ff" className="pulse" />
        <text x={centerX} y={centerY + 5} textAnchor="middle" fill="#000" fontSize="14" fontWeight="bold">Mira</text>

        {/* Category nodes */}
        {knowledgeData.categories.map((cat, i) => {
          const angle = (i / knowledgeData.categories.length) * 2 * Math.PI - Math.PI / 2
          const x = centerX + radius * Math.cos(angle)
          const y = centerY + radius * Math.sin(angle)
          return (
            <g 
              key={cat.id}
              className={`cat-node ${hoveredCategory === cat.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredCategory(cat.id)}
              onMouseLeave={() => setHoveredCategory(null)}
              onClick={() => { setSelectedCategory(cat.id); setSelectedFile(null) }}
              style={{ cursor: 'pointer' }}
            >
              <circle cx={x} cy={y} r={35} fill={cat.color} opacity={0.9} />
              <text x={x} y={y + 5} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
                {cat.name.split(' ')[0]}
              </text>
              {hoveredCategory === cat.id && (
                <g className="sub-nodes">
                  {cat.items.map((item, j) => {
                    const subAngle = angle + ((j - (cat.items.length - 1) / 2) * 0.15)
                    const subRadius = 80
                    const sx = x + subRadius * Math.cos(subAngle)
                    const sy = y + subRadius * Math.sin(subAngle)
                    return (
                      <g key={j}>
                        <line x1={x} y1={y} x2={sx} y2={sy} stroke={cat.color} strokeWidth={1} opacity={0.5} />
                        <circle cx={sx} cy={sy} r={20} fill="#1a1a2e" stroke={cat.color} strokeWidth={1} />
                        <text x={sx} y={sy + 4} textAnchor="middle" fill="#ccc" fontSize="8">{item.name.substring(0, 10)}</text>
                      </g>
                    )
                  })}
                </g>
              )}
            </g>
          )
        })}
      </svg>

      {/* Legend */}
      {hoveredCategory && (
        <div className="legend">
          <h4>{knowledgeData.categories.find(c => c.id === hoveredCategory)?.name}</h4>
          <ul>
            {knowledgeData.categories.find(c => c.id === hoveredCategory)?.items.map((item, i) => (
              <li key={i}><strong>{item.name}</strong>: {item.desc}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
