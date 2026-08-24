export default function Content({ category, selectedFile, setSelectedFile }) {
  const files = {
    skills: [
      { name: 'anthropic-cybersecurity-skills.md', desc: '818 cybersecurity skills reference' },
      { name: 'installed-skills.md', desc: 'Daftar 88 skill terinstall' },
      { name: 'voicebox.md', desc: 'Voicebox voice cloning reference' },
    ],
    memory: [
      { name: 'memory.md', desc: 'Mira Memory - semua pengetahuan penting' },
    ],
    reports: [
      { name: 'scan-report.html', desc: 'Network scan report (interactive)' },
      { name: 'wifite-scan-results.md', desc: 'Wifite WiFi scan results' },
    ],
    system: [
      { name: 'architecture.md', desc: 'Arsitektur sistem Mira' },
      { name: 'architecture-mira.md', desc: 'Arsitektur dasar Hermes Agent' },
      { name: 'server-setup.md', desc: 'Setup server Ubuntu' },
      { name: 'network.md', desc: 'Konfigurasi jaringan' },
      { name: 'Obsidian_VNC_Setup.md', desc: 'Setup Obsidian Desktop via VNC' },
      { name: 'Konfigurasi_Model_Mira.md', desc: 'Konfigurasi model LLM' },
      { name: 'Migrasi_Lokal_Ollama.md', desc: 'Migrasi ke Ollama lokal' },
      { name: 'Ollama_Base_Otak.md', desc: 'Ollama sebagai base otak' },
      { name: 'mira-agent.md', desc: 'Mira Agent React Native' },
      { name: 'mira-agent-windows.md', desc: 'Mira Agent Windows remote' },
      { name: 'api-reference.md', desc: 'API WebSocket reference' },
      { name: 'file-search-windows.md', desc: 'File search di Windows remote' },
      { name: 'Dashboard_Setup.md', desc: 'Setup dashboard' },
      { name: 'AI_Plugin_Setup.md', desc: 'Setup AI plugin' },
      { name: 'openwa-whatsapp-gateway.md', desc: 'WhatsApp gateway' },
      { name: 'replace-audio-recorder-player.md', desc: 'Replace audio recorder' },
      { name: 'samuel-monitoring-cronjob.md', desc: 'Cron job monitoring Samuel' },
    ],
    personal: [
      { name: 'samuel-thomas-latekay-profile.md', desc: 'Profil Samuel Thomas Latekay' },
      { name: 'mira-persona.md', desc: 'Persona Mira' },
      { name: 'foto-samuel.md', desc: 'Lokasi foto Samuel' },
    ],
    troubleshooting: [
      { name: 'troubleshooting.md', desc: 'Masalah umum dan solusi' },
      { name: 'build-errors.md', desc: 'Build errors & solusi' },
      { name: 'kotlin-version-fix.md', desc: 'Fix Kotlin 1.6 → 2.0' },
    ],
    voice: [
      { name: 'README.md', desc: 'Voice folder info' },
      { name: 'play.html', desc: 'Voice test player (embedded MP3)' },
      { name: 'mira_test.mp3', desc: 'Edge-tts test audio' },
      { name: 'Mira_V1.mp3', desc: 'Sample suara Mira untuk cloning' },
    ],
  }

  const categoryFiles = files[category] || []

  return (
    <div className="content">
      <h2>{category.charAt(0).toUpperCase() + category.slice(1)}</h2>
      <div className="file-list">
        {categoryFiles.map(file => (
          <div 
            key={file.name} 
            className={`file-item ${selectedFile === file.name ? 'active' : ''}`}
            onClick={() => setSelectedFile(file.name)}
          >
            <span className="file-icon">{file.name.endsWith('.md') ? '📄' : file.name.endsWith('.html') ? '🌐' : file.name.endsWith('.mp3') ? '🎵' : '📁'}</span>
            <div className="file-info">
              <strong>{file.name}</strong>
              <span className="file-desc">{file.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
