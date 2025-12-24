export default function RepoList({ repos, loading }) {
    if (loading) {
      return <div className="loading">Загрузка репозиториев...</div>;
    }
  
    if (!repos || repos.length === 0) {
      return null;
    }
  
    return (
      <div className="repo-list">
        <h3>Репозитории ({repos.length})</h3>
        <div className="repos-grid">
          {repos.map((repo) => (
            <div key={repo.id} className="repo-card">
              <h4>{repo.name}</h4>
              <p className="repo-description">
                {repo.description || 'Нет описания'}
              </p>
              <div className="repo-stats">
                <span>⭐ {repo.stargazers_count}</span>
                <span>🔱 {repo.forks_count}</span>
                {repo.language && (
                  <span className="language">{repo.language}</span>
                )}
              </div>
              <a 
                href={repo.html_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="repo-link"
              >
                Открыть →
              </a>
            </div>
          ))}
        </div>
      </div>
    );
  }