import React, { useState } from 'react';
import { Plus, Search, Grid, List } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import NewsletterModal from '../components/NewsletterModal';
import NewsletterCard from '../components/NewsletterCard';
import NewsletterViewer from '../components/NewsletterViewer';
import type { Newsletter } from '../contexts/DataContext';

const Newsletters: React.FC = () => {
  const { getNewslettersByUser, getPublicNewsletters, deleteNewsletter, publishNewsletter } = useData();
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'mine' | 'public'>('mine');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'draft' | 'published'>('all');
  const [filterPrivacy, setFilterPrivacy] = useState<'all' | 'public' | 'private' | 'followers'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'name' | 'subscribers'>('recent');
  
  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingNewsletter, setEditingNewsletter] = useState<Newsletter | null>(null);
  const [viewingNewsletter, setViewingNewsletter] = useState<Newsletter | null>(null);

  const userNewsletters = user ? getNewslettersByUser(user.id) : [];
  const publicNewsletters = getPublicNewsletters();
  
  const currentNewsletters = activeTab === 'mine' ? userNewsletters : publicNewsletters;

  // Aplicar filtros e busca
  const filteredNewsletters = currentNewsletters
    .filter(newsletter => {
      const matchesSearch = newsletter.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           newsletter.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           newsletter.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = filterStatus === 'all' || 
                           (filterStatus === 'published' && newsletter.isPublished) ||
                           (filterStatus === 'draft' && !newsletter.isPublished);
      
      const matchesPrivacy = filterPrivacy === 'all' || newsletter.privacy === filterPrivacy;
      
      return matchesSearch && matchesStatus && matchesPrivacy;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.title.localeCompare(b.title);
        case 'subscribers':
          return b.subscriberIds.length - a.subscriberIds.length;
        case 'recent':
        default:
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
    });

  const handleDeleteNewsletter = (newsletterId: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta newsletter? Esta ação não pode ser desfeita.')) {
      deleteNewsletter(newsletterId);
    }
  };

  const handlePublishNewsletter = (newsletterId: string) => {
    if (window.confirm('Tem certeza que deseja publicar esta newsletter? Ela ficará visível para os assinantes.')) {
      publishNewsletter(newsletterId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Newsletters</h1>
              <p className="text-gray-600 mt-1">Compartilhe conhecimento através de newsletters</p>
            </div>
            
            {user && (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Nova Newsletter
              </button>
            )}
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm">
            <button
              onClick={() => setActiveTab('mine')}
              className={`flex-1 px-4 py-2 rounded-md transition-colors ${
                activeTab === 'mine'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Minhas Newsletters ({userNewsletters.length})
            </button>
            <button
              onClick={() => setActiveTab('public')}
              className={`flex-1 px-4 py-2 rounded-md transition-colors ${
                activeTab === 'public'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Newsletters Públicas ({publicNewsletters.length})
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
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Buscar newsletters..."
              />
            </div>

            {/* Filtros */}
            <div className="flex gap-2">
              {activeTab === 'mine' && (
                <>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="all">Todas</option>
                    <option value="published">Publicadas</option>
                    <option value="draft">Rascunhos</option>
                  </select>

                  <select
                    value={filterPrivacy}
                    onChange={(e) => setFilterPrivacy(e.target.value as typeof filterPrivacy)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="all">Todas</option>
                    <option value="public">Públicas</option>
                    <option value="followers">Seguidores</option>
                    <option value="private">Privadas</option>
                  </select>
                </>
              )}

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="recent">Mais recentes</option>
                <option value="name">Nome A-Z</option>
                <option value="subscribers">Mais assinantes</option>
              </select>

              {/* Toggle view mode */}
              <div className="flex border border-gray-300 rounded-md">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-purple-500 text-white' : 'text-gray-500'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-purple-500 text-white' : 'text-gray-500'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        {filteredNewsletters.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              {activeTab === 'mine' ? 'Nenhuma newsletter criada' : 'Nenhuma newsletter pública encontrada'}
            </h3>
            <p className="text-gray-500 mb-4">
              {activeTab === 'mine' 
                ? 'Crie sua primeira newsletter para compartilhar conhecimento!'
                : 'Não há newsletters públicas disponíveis no momento.'
              }
            </p>
            {activeTab === 'mine' && user && (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Criar Primeira Newsletter
              </button>
            )}
          </div>
        ) : (
          <div className={
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }>
            {filteredNewsletters.map((newsletter) => (
              <NewsletterCard
                key={newsletter.id}
                newsletter={newsletter}
                onEdit={setEditingNewsletter}
                onDelete={handleDeleteNewsletter}
                onView={setViewingNewsletter}
                onPublish={handlePublishNewsletter}
                showActions={activeTab === 'mine'}
              />
            ))}
          </div>
        )}

        {/* Modals */}
        <NewsletterModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          mode="create"
        />

        {editingNewsletter && (
          <NewsletterModal
            isOpen={!!editingNewsletter}
            onClose={() => setEditingNewsletter(null)}
            newsletter={editingNewsletter}
            mode="edit"
          />
        )}

        {viewingNewsletter && (
          <NewsletterViewer
            newsletter={viewingNewsletter}
            isOpen={!!viewingNewsletter}
            onClose={() => setViewingNewsletter(null)}
          />
        )}
      </div>
    </div>
  );
};

export default Newsletters;
