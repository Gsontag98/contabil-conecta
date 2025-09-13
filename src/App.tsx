import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { NotificationProvider } from './contexts/NotificationContext';
import Header from './components/Header';
import Home from './pages/Home';
import Forum from './pages/Forum';
import Tutorials from './pages/Tutorials';
import Profile from './pages/Profile';
import CreatePost from './pages/CreatePost';
import UserProfile from './pages/UserProfile';
import Playlists from './pages/Playlists';
import Newsletters from './pages/Newsletters';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <DataProvider>
          <Router>
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
              <Header />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/forum" element={<Forum />} />
                  <Route path="/tutoriais" element={<Tutorials />} />
                  <Route path="/perfil" element={<Profile />} />
                  <Route path="/criar-post" element={<CreatePost />} />
                  <Route path="/usuario/:id" element={<UserProfile />} />
                  <Route path="/playlists" element={<Playlists />} />
                  <Route path="/newsletters" element={<Newsletters />} />
                </Routes>
              </main>
            </div>
          </Router>
        </DataProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;