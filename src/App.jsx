import { useState } from 'react';
import SearchBar from './components/SearchBar';
import UserProfile from './components/UserProfile';
import RepoList from './components/RepoList';
import './App.css';

export default function App() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingRepos, setIsLoadingRepos] = useState(false);
  const [error, setError] = useState(null);

  const searchUser = async (username) => {
    setIsLoading(true);
    setError(null);
    setUser(null);
    setRepos([]);

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Пользователь не найден');
        }
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const loadRepos = async () => {
    if (!user) return;

    setIsLoadingRepos(true);
    try {
      const response = await fetch(user.repos_url);
      
      if (!response.ok) {
        throw new Error(`Ошибка загрузки репозиториев: ${response.status}`);
      }

      const data = await response.json();
      setRepos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoadingRepos(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🔍 GitHub User Finder</h1>
        <p>Поиск пользователей и их репозиториев на GitHub</p>
      </header>

      <main className="main">
        <SearchBar onSearch={searchUser} />

        {isLoading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Загрузка профиля...</p>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p>❌ {error}</p>
          </div>
        )}

        {user && !isLoading && (
          <>
            <UserProfile user={user} onLoadRepos={loadRepos} />
            <RepoList repos={repos} loading={isLoadingRepos} />
          </>
        )}

        {!user && !isLoading && !error && (
          <div className="empty-state">
            <p>👆 Введите имя пользователя GitHub для поиска</p>
          </div>
        )}
      </main>
    </div>
  );
}