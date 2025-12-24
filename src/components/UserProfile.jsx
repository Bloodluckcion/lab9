export default function UserProfile({ user, onLoadRepos }) {
    if (!user) return null;
  
    return (
      <div className="user-profile">
        <img src={user.avatar_url} alt={user.login} className="avatar" />
        <div className="user-info">
          <h2>{user.name || user.login}</h2>
          <p className="bio">{user.bio || 'Нет описания'}</p>
          <div className="stats">
            <div className="stat">
              <span className="stat-value">{user.public_repos}</span>
              <span className="stat-label">Репозитории</span>
            </div>
            <div className="stat">
              <span className="stat-value">{user.followers}</span>
              <span className="stat-label">Подписчики</span>
            </div>
            <div className="stat">
              <span className="stat-value">{user.following}</span>
              <span className="stat-label">Подписки</span>
            </div>
          </div>
          <div className="actions">
            <a 
              href={user.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="profile-link"
            >
              Открыть профиль
            </a>
            <button onClick={onLoadRepos} className="load-repos-button">
              Загрузить репозитории
            </button>
          </div>
        </div>
      </div>
    );
  }