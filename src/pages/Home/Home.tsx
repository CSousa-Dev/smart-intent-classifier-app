import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <div className="home-content">
        <h2>Bem-vindo ao Intent Classifier Module</h2>
        <p>
          Este é o módulo de classificação de intenções do Smart Chat.
          Configure e adapte conforme necessário para suas necessidades.
        </p>
        
        <div className="home-features">
          <div className="feature-card">
            <h3>⚛️ React 18</h3>
            <p>Versão mais recente do React com hooks modernos</p>
          </div>
          
          <div className="feature-card">
            <h3>📘 TypeScript</h3>
            <p>Tipagem estática para maior segurança e produtividade</p>
          </div>
          
          <div className="feature-card">
            <h3>⚡ Vite</h3>
            <p>Build tool rápida e moderna para desenvolvimento</p>
          </div>
          
          <div className="feature-card">
            <h3>🛣️ React Router</h3>
            <p>Roteamento configurado e pronto para uso</p>
          </div>
          
          <div className="feature-card">
            <h3>🌐 Axios</h3>
            <p>Cliente HTTP para comunicação com APIs</p>
          </div>
          
          <div className="feature-card">
            <h3>📁 Estrutura Organizada</h3>
            <p>Pastas separadas para components, hooks, services e types</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

