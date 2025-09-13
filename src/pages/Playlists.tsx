import React, { useState } from 'react';
import { Plus, Search, Grid, List } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import PlaylistModal from '../components/PlaylistModal';
import PlaylistCard from '../components/PlaylistCard';
import PlaylistViewer from '../components/PlaylistViewer';
import type { Playlist } from '../contexts/DataContext';

const Playlists: React.FC = () => {
  const { getPlaylistsByUser, getPublicPlaylists, deletePlaylist } = useData();
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'mine' | 'public'>('mine');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPrivacy, setFilterPrivacy] = useState<'all' | 'public' | 'private' | 'followers'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'name' | 'posts'>('recent');
  
  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingPlaylist, setEditingPlaylist] = useState<Playlist | null>(null);
  const [viewingPlaylist, setViewingPlaylist] = useState<Playlist | null>(null);

  const userPlaylists = user ? getPlaylistsByUser(user.id) : [];
  const publicPlaylists = getPublicPlaylists();
  
  const currentPlaylists = activeTab === 'mine' ? userPlaylists : publicPlaylists;

  // Aplicar filtros e busca
  const filteredPlaylists = currentPlaylists
    .filter(playlist => {
      const matchesSearch = playlist.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           playlist.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           playlist.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesPrivacy = filterPrivacy === 'all' || playlist.privacy === filterPrivacy;
      
      return matchesSearch && matchesPrivacy;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.title.localeCompare(b.title);
        case 'posts':
          return b.postIds.length - a.postIds.length;
        case 'recent':
        default:
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
    });

  const handleDeletePlaylist = (playlistId: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta playlist? Esta ação não pode ser desfeita.')) {
      deletePlaylist(playlistId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Playlists</h1>
              <p className="text-gray-600 mt-1">Organize seus posts favoritos em coleções</p>
            </div>
            
            {user && (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Nova Playlist
              </button>
            )}
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm">
            <button
              onClick={() => setActiveTab('mine')}
              className={`flex-1 px-4 py-2 rounded-md transition-colors ${
                activeTab === 'mine'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Minhas Playlists ({userPlaylists.length})
            </button>
            <button
              onClick={() => setActiveTab('public')}
              className={`flex-1 px-4 py-2 rounded-md transition-colors ${
                activeTab === 'public'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Playlists Públicas ({publicPlaylists.length})
            </button>
          </div>
        </div>

        {/* Filtros e busca */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Busca */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Buscar playlists..."
              />
            </div>

            {/* Filtros */}
            <div className="flex gap-2">
              {activeTab === 'mine' && (
                <select
                  value={filterPrivacy}
                  onChange={(e) => setFilterPrivacy(e.target.value as typeof filterPrivacy)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Todas</option>
                  <option value="public">Públicas</option>
                  <option value="followers">Seguidores</option>
                  <option value="private">Privadas</option>
                </select>
              )}

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="recent">Mais recentes</option>
                <option value="name">Nome A-Z</option>
                <option value="posts">Mais posts</option>
              </select>

              {/* Toggle view mode */}
              <div className="flex border border-gray-300 rounded-md">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'text-gray-500'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'text-gray-500'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        {filteredPlaylists.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              {activeTab === 'mine' ? 'Nenhuma playlist criada' : 'Nenhuma playlist pública encontrada'}
            </h3>
            <p className="text-gray-500 mb-4">
              {activeTab === 'mine' 
                ? 'Crie sua primeira playlist para organizar seus posts favoritos!'
                : 'Não há playlists públicas disponíveis no momento.'
              }
            </p>
            {activeTab === 'mine' && user && (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Criar Primeira Playlist
              </button>
            )}
          </div>
        ) : (
          <div className={
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }>
            {filteredPlaylists.map((playlist) => (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
                onEdit={setEditingPlaylist}
                onDelete={handleDeletePlaylist}
                onView={setViewingPlaylist}
                showActions={activeTab === 'mine'}
              />
            ))}
          </div>
        )}

        {/* Modals */}
        <PlaylistModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          mode="create"
        />

        {editingPlaylist && (
          <PlaylistModal
            isOpen={!!editingPlaylist}
            onClose={() => setEditingPlaylist(null)}
            playlist={editingPlaylist}
            mode="edit"
          />
        )}

        {viewingPlaylist && (
          <PlaylistViewer
            playlist={viewingPlaylist}
            isOpen={!!viewingPlaylist}
            onClose={() => setViewingPlaylist(null)}
          />
        )}
      </div>
    </div>
  );
};

export default Playlists;
