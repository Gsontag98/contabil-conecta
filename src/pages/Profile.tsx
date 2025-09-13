import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Calendar, Award, Edit, MessageSquare, BookOpen, Star, Trophy, Bookmark, List, Lock, Globe, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import EditProfileModal from '../components/EditProfileModal';
import PlaylistViewer from '../components/PlaylistViewer';

export default function Profile() {
  const { user } = useAuth();
  const { posts, getSavedPosts, getPlaylistsByUser } = useData();
  const [showEditModal, setShowEditModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'playlists'>('posts');
  const [selectedPlaylist, setSelectedPlaylist] = useState<any>(null);

  if (!user) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="glass-card rounded-2xl p-12 max-w-md mx-auto">
              <User className="h-16 w-16 text-white mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-4">
                Faça login para ver seu perfil
              </h1>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const userPosts = posts.filter(post => post.authorId === user.id);
  const userTutorials = userPosts.filter(post => post.type === 'tutorial');
  const savedPosts = getSavedPosts();
  const userPlaylists = user ? getPlaylistsByUser(user.id) : [];

  const stats = {
    posts: userPosts.length,
    tutorials: userTutorials.length,
    playlists: userPlaylists.length,
    totalVotes: userPosts.reduce((sum, post) => sum + post.votes, 0),
    bestAnswers: userPosts.filter(post => post.bestAnswer).length
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="glass-card rounded-2xl p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 gradient-primary rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 gradient-accent rounded-full blur-2xl opacity-20"></div>
          
          <div className="relative flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
            <div className="relative">
              <img
                src={user.avatar || 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150'}
                alt={user.name}
                className="h-24 w-24 rounded-2xl object-cover ring-4 ring-blue-400/30"
              />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-400 rounded-full border-4 border-gray-900"></div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 gradient-primary rounded-full text-white text-sm font-medium">
                      Membro Ativo
                    </span>
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-medium border border-yellow-500/30">
                      Nível 3
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowEditModal(true)}
                  className="flex items-center space-x-2 px-4 py-2 glass rounded-xl hover:glass-card transition-all text-white hover:text-white"
                >
                  <Edit className="h-4 w-4" />
                  <span>Editar Perfil</span>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center space-x-2 text-white">
                  <Mail className="h-4 w-4 text-blue-400" />
                  <span>{user.email}</span>
                </div>
                {user.crp && (
                  <div className="flex items-center space-x-2 text-white">
                    <Award className="h-4 w-4 text-purple-400" />
                    <span>{user.crp}</span>
                  </div>
                )}
                <div className="flex items-center space-x-2 text-white">
                  <Calendar className="h-4 w-4 text-gray-200" />
                  <span>Membro desde Janeiro 2024</span>
                </div>
              </div>

              {user.bio && (
                <p className="text-white leading-relaxed">{user.bio}</p>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { icon: MessageSquare, value: stats.posts, label: 'Posts', color: 'gradient-primary' },
            { icon: BookOpen, value: stats.tutorials, label: 'Tutoriais', color: 'gradient-success' },
            { icon: List, value: stats.playlists, label: 'Playlists', color: 'gradient-accent' },
            { icon: Trophy, value: stats.totalVotes, label: 'Votos Recebidos', color: 'gradient-secondary' },
            { icon: Star, value: stats.bestAnswers, label: 'Melhores Respostas', color: 'gradient-warning' }
          ].map((stat, index) => (
            <div key={index} className="glass-card rounded-2xl p-6 text-center">
              <div className={`${stat.color} p-3 rounded-2xl w-12 h-12 mx-auto mb-3 flex items-center justify-center`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Posts Section */}
        <div className="space-y-6">
          {/* Tab Navigation */}
          <div className="flex space-x-1 glass-card rounded-2xl p-1 w-fit">
            <button
              onClick={() => setActiveTab('posts')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'posts'
                  ? 'gradient-primary text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2">
                <MessageSquare className="h-4 w-4" />
                <span>Meus Posts ({userPosts.length})</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'saved'
                  ? 'gradient-primary text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Bookmark className="h-4 w-4" />
                <span>Posts Salvos ({savedPosts.length})</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('playlists')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'playlists'
                  ? 'gradient-primary text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2">
                <List className="h-4 w-4" />
                <span>Minhas Playlists ({userPlaylists.length})</span>
              </div>
            </button>
          </div>

          {/* Content List */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {activeTab === 'playlists' ? (
                // Playlists
                userPlaylists.slice(0, 6).map((playlist) => {
                  const getPrivacyIcon = () => {
                    switch (playlist.privacy) {
                      case 'private': return <Lock className="w-3 h-3 text-gray-400" />;
                      case 'followers': return <Users className="w-3 h-3 text-blue-400" />;
                      default: return <Globe className="w-3 h-3 text-green-400" />;
                    }
                  };
                  
                  const getPrivacyLabel = () => {
                    switch (playlist.privacy) {
                      case 'private': return 'Privada';
                      case 'followers': return 'Seguidores';
                      default: return 'Pública';
                    }
                  };
                  
                  return (
                    <div key={playlist.id} className="glass-card rounded-2xl p-4 card-hover cursor-pointer" onClick={() => setSelectedPlaylist(playlist)}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          {getPrivacyIcon()}
                          <span className="text-xs text-gray-400">{getPrivacyLabel()}</span>
                        </div>
                        <span className="text-xs text-gray-400">
                          {playlist.items?.length || 0} {playlist.items?.length === 1 ? 'aula' : 'aulas'}
                        </span>
                      </div>
                      
                      <h3 className="font-semibold text-white mb-2 hover:text-blue-400 transition-colors line-clamp-1">
                        {playlist.title}
                      </h3>
                      
                      {playlist.description && (
                        <p className="text-white text-sm line-clamp-2 mb-3">{playlist.description}</p>
                      )}
                      
                      <div className="flex justify-between items-center text-xs text-white">
                        <span>{new Date(playlist.createdAt).toLocaleDateString('pt-BR')}</span>
                        <div className="flex items-center space-x-2">
                          {playlist.tags?.slice(0, 2).map(tag => (
                            <span key={tag} className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                // Posts
                (activeTab === 'posts' ? userPosts : savedPosts).slice(0, 6).map((post) => (
                <div key={post.id} className="glass-card rounded-2xl p-4 card-hover">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      post.type === 'question' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                      post.type === 'tutorial' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                      'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    }`}>
                      {post.type === 'question' ? 'Pergunta' :
                       post.type === 'tutorial' ? 'Tutorial' : 'Discussão'}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      post.category === 'fiscal' ? 'gradient-warning text-white' :
                      post.category === 'dp' ? 'gradient-primary text-white' :
                      post.category === 'contabil' ? 'gradient-success text-white' :
                      'gradient-secondary text-white'
                    }`}>
                      {post.category === 'fiscal' ? 'Fiscal' :
                       post.category === 'dp' ? 'DP' :
                       post.category === 'contabil' ? 'Contábil' : 'Tech'}
                    </span>
                    {activeTab === 'saved' && (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                        Salvo
                      </span>
                    )}
                  </div>
                  <Link 
                    to="/forum" 
                    state={{ focusPostId: post.id }}
                    className="font-semibold text-white mb-2 hover:text-blue-400 cursor-pointer transition-colors line-clamp-1 block"
                  >
                    {post.title}
                  </Link>
                  <p className="text-white text-sm line-clamp-2 mb-3">{post.content}</p>
                  <div className="flex justify-between items-center text-xs text-white">
                    <span>{new Date(post.createdAt).toLocaleDateString('pt-BR')}</span>
                    <div className="flex items-center space-x-1">
                      <Trophy className="h-3 w-3 text-blue-400" />
                      <span className="text-white">{post.votes}</span>
                    </div>
                  </div>
                </div>
                ))
              )}
              
              {/* Empty State */}
              {((activeTab === 'posts' ? userPosts : activeTab === 'saved' ? savedPosts : userPlaylists).length === 0) && (
                <div className="glass-card rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-gray-600 to-gray-700 flex items-center justify-center">
                    {activeTab === 'posts' ? (
                      <MessageSquare className="h-8 w-8 text-white" />
                    ) : activeTab === 'saved' ? (
                      <Bookmark className="h-8 w-8 text-white" />
                    ) : (
                      <List className="h-8 w-8 text-white" />
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {activeTab === 'posts' ? 'Nenhum post ainda' : 
                     activeTab === 'saved' ? 'Nenhum post salvo' : 'Nenhuma playlist ainda'}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {activeTab === 'posts' 
                      ? 'Comece participando do fórum e criando conteúdo!'
                      : activeTab === 'saved'
                      ? 'Salve posts interessantes para consultar depois.'
                      : 'Crie sua primeira playlist para organizar conteúdos em sequência!'
                    }
                  </p>
                  {activeTab === 'playlists' && (
                    <Link
                      to="/playlists"
                      className="inline-block mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      Criar Primeira Playlist
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Achievements */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Conquistas</h2>
              <div className="space-y-4">
                {[
                  {
                    icon: MessageSquare,
                    title: 'Primeira Contribuição',
                    description: 'Publicou seu primeiro post',
                    color: 'gradient-primary'
                  },
                  {
                    icon: BookOpen,
                    title: 'Educador',
                    description: 'Criou seu primeiro tutorial',
                    color: 'gradient-success'
                  },
                  {
                    icon: Trophy,
                    title: 'Colaborador Ativo',
                    description: 'Recebeu 10+ votos positivos',
                    color: 'gradient-secondary'
                  }
                ].map((achievement, index) => (
                  <div key={index} className="glass-card rounded-2xl p-4 flex items-center space-x-4">
                    <div className={`${achievement.color} p-3 rounded-2xl flex items-center justify-center`}>
                      <achievement.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">{achievement.title}</div>
                      <div className="text-sm text-white">{achievement.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <EditProfileModal 
        isOpen={showEditModal} 
        onClose={() => setShowEditModal(false)} 
      />
      
      {selectedPlaylist && (
        <PlaylistViewer
          playlist={selectedPlaylist}
          isOpen={!!selectedPlaylist}
          onClose={() => setSelectedPlaylist(null)}
        />
      )}
    </div>
  );
}