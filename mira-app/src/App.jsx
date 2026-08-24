import { useState } from 'react'
import KnowledgeMap from './components/KnowledgeMap'
import Sidebar from './components/Sidebar'
import Content from './components/Content'
import './App.css'

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)

  return (
    <div className="app">
      <header className="header">
        <h1>🧠 Mira Knowledge Monitor</h1>
        <p>Interactive Knowledge Base Dashboard</p>
      </header>
      <div className="main">
        <Sidebar 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          setSelectedFile={setSelectedFile}
        />
        <div className="content-area">
          {selectedCategory === 'map' || !selectedCategory ? (
            <KnowledgeMap 
              setSelectedCategory={setSelectedCategory}
              setSelectedFile={setSelectedFile}
            />
          ) : (
            <Content 
              category={selectedCategory}
              selectedFile={selectedFile}
              setSelectedFile={setSelectedFile}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default App
