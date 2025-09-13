import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calculator, Plus, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';
import NotificationDropdown from './NotificationDropdown';

export default function Header() {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const navigation = [
    { name: 'Início', href: '/' },
    { name: 'Fórum', href: '/forum' },
    { name: 'Tutoriais', href: '/tutoriais' },
    { name: 'Playlists', href: '/playlists' },
    { name: 'Newsletters', href: '/newsletters' },
  ];

  const isActivePage = (href: string) => {
    if (href === '/' && location.pathname === '/') return true;
    return href !== '/' && location.pathname.startsWith(href);
  };

  return (
    <header className="glass border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-16 sm:h-18 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3 group flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 gradient-primary rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative gradient-primary p-2 sm:p-2.5 rounded-xl">
                <Calculator className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="text-xs text-white/80 font-medium tracking-wide hidden lg:block">A Comunidade dos Profissionais Contábeis</div>
              <div className="text-lg sm:text-xl font-bold whitespace-nowrap">
                <span className="text-white">Contábil </span>
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Conecta</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 bg-black/30 rounded-2xl p-1.5 backdrop-blur-sm border border-white/10 mx-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 xl:px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden whitespace-nowrap ${
                  isActivePage(item.href)
                    ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm border border-white/20'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
            {isAuthenticated ? (
              <>
                <Link
                  to="/criar-post"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 sm:px-4 py-2 rounded-xl hover:shadow-xl transition-all duration-300 flex items-center space-x-1 sm:space-x-2 font-medium hover:scale-105 border border-white/20 text-sm"
                >
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Novo Post</span>
                </Link>
                <div className="hidden sm:block">
                  <NotificationDropdown />
                </div>
                <div className="relative group">
                  <button className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-2.5 bg-black/30 rounded-xl border border-white/20 hover:bg-black/50 transition-all duration-300 backdrop-blur-sm">
                    <div className="relative">
                      <img
                        src={user?.avatar || 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150'}
                        alt={user?.name}
                        className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover ring-2 ring-blue-400/60"
                      />
                      <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-400 rounded-full border-2 border-gray-800"></div>
                    </div>
                    <span className="hidden md:block text-sm font-medium text-white truncate max-w-24 lg:max-w-none">
                      {user?.name}
                    </span>
                  </button>
                  <div className="absolute right-0 mt-3 w-48 sm:w-52 bg-black/80 backdrop-blur-md rounded-2xl py-3 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-white/20 shadow-2xl">
                    <Link
                      to="/perfil"
                      className="block px-4 sm:px-5 py-3 text-sm text-white hover:text-white hover:bg-white/10 transition-colors flex items-center space-x-3 rounded-lg mx-2"
                    >
                      <User className="h-4 w-4" />
                      <span>Meu Perfil</span>
                    </Link>
                    <div className="sm:hidden border-t border-white/10 my-2">
                      <div className="px-4 py-3">
                        <NotificationDropdown />
                      </div>
                    </div>
                    <button
                      onClick={logout}
                      className="block w-full text-left px-4 sm:px-5 py-3 text-sm text-white hover:text-white hover:bg-white/10 transition-colors flex items-center space-x-3 rounded-lg mx-2"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sair</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:shadow-xl transition-all duration-300 flex items-center space-x-2 font-medium hover:scale-105 border border-white/20 text-sm"
              >
                <User className="h-4 w-4" />
                <span className="hidden xs:inline">Entrar</span>
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-xl glass hover:glass-card text-gray-300 hover:text-white transition-all duration-300"
            >
              {isMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-white/10 pt-3 pb-4 px-2">
            <div className="space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                    isActivePage(item.href)
                      ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm border border-white/20'
                      : 'text-white/90 hover:text-white hover:bg-white/10 border border-transparent'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            
            {/* Mobile User Actions */}
            {!isAuthenticated && (
              <div className="mt-4 pt-3 border-t border-white/10">
                <button
                  onClick={() => {
                    setShowAuthModal(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-3 rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 font-medium border border-white/20"
                >
                  <User className="h-4 w-4" />
                  <span>Entrar</span>
                </button>
              </div>
            )}
            
            {/* Mobile Notifications (when authenticated) */}
            {isAuthenticated && (
              <div className="mt-4 pt-3 border-t border-white/10 sm:hidden">
                <div className="px-4 py-2">
                  <div className="text-sm text-white/70 mb-2">Notificações</div>
                  <NotificationDropdown />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </header>
  );
}