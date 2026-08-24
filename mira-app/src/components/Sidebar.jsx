export default function Sidebar({ selectedCategory, setSelectedCategory, setSelectedFile }) {
  const categories = [
    { id: 'map', name: 'Knowledge Map', icon: '🗺️' },
    { id: 'skills', name: 'Skills', icon: '📚' },
    { id: 'memory', name: 'Memory', icon: '💾' },
    { id: 'reports', name: 'Reports', icon: '📊' },
    { id: 'system', name: 'System', icon: '⚙️' },
    { id: 'personal', name: 'Personal', icon: '👤' },
    { id: 'troubleshooting', name: 'Troubleshooting', icon: '🔧' },
    { id: 'voice', name: 'Voice', icon: '🎤' },
  ]

  return (
    <aside className="sidebar">
      <h3>Categories</h3>
      <ul>
        {categories.map(cat => (
          <li 
            key={cat.id}
            className={selectedCategory === cat.id ? 'active' : ''}
            onClick={() => { setSelectedCategory(cat.id); setSelectedFile(null) }}
          >
            <span className="icon">{cat.icon}</span>
            <span>{cat.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
