import { ReactNode } from 'react'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout">
      <header className="layout-header">
        <h1>Smart Chat</h1>
        <p>Intent Classifier Module</p>
      </header>
      <main className="layout-main">
        {children}
      </main>
      <footer className="layout-footer">
        <p>&copy; 2024 Smart Chat. Intent Classifier Module.</p>
      </footer>
    </div>
  )
}

export default Layout

