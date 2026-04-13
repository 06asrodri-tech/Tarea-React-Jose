import PostsList from './components/PostsList';

function App() {
  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1">React API Challenge</span>
        </div>
      </nav>
      
      <main>
        <PostsList />
      </main>
      
      <footer className="text-center py-4 mt-5 text-muted border-top">
        &copy; 2026 - Desafío React
      </footer>
    </div>
  );
}

export default App;