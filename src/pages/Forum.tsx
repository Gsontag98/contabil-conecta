import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Filter, MessageSquare, Plus, TrendingUp, BookOpen, CheckCircle, ChevronUp, ChevronDown, Star } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import SupportButton from '../components/SupportButton';
import AnswerForm from '../components/AnswerForm';
import EditPostModal from '../components/EditPostModal';
import EditAnswerModal from '../components/EditAnswerModal';
import SimplePostActions from '../components/SimplePostActions';
import SaveButton from '../components/SaveButton';

export default function Forum() {
  const { posts, supportPost, markBestAnswer, editPost, deletePost, editAnswer, deleteAnswer, voteAnswer, savePost, isPostSaved } = useData();
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSystem, setSelectedSystem] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showAnswerForm, setShowAnswerForm] = useState<string | null>(null);
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [editingPost, setEditingPost] = useState<any | null>(null);
  const [editingAnswer, setEditingAnswer] = useState<{post: any, answer: any} | null>(null);

  const categories = [
    { value: 'fiscal', label: 'Fiscal' },
    { value: 'dp', label: 'Departamento Pessoal' },
    { value: 'contabil', label: 'Contábil' },
    { value: 'tecnologia', label: 'Tecnologia' }
  ];

  const systems = [
    'Domínio', 'SCI', 'Fortes', 'Alterdata', 'Prosoft', 'Sage', 'Thomson Reuters'
  ];

  const types = [
    { value: 'question', label: 'Perguntas' },
    { value: 'discussion', label: 'Discussões' },
    { value: 'tutorial', label: 'Tutoriais' }
  ];

  const getCategoryLabel = (category: string) => {
    const categoryObj = categories.find(cat => cat.value === category);
    return categoryObj ? categoryObj.label : category;
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === '' || post.category === selectedCategory;
    const matchesSystem = selectedSystem === '' || post.system === selectedSystem;
    const matchesType = selectedType === '' || post.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesSystem && matchesType;
  }).filter(post => post.type !== 'tutorial');

  const handleCreateTutorial = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    if (post) {
      // Redirecionar para criação de tutorial - implementar depois
      console.log('Criar tutorial baseado no post:', post.id);
    }
  };

  const togglePost = (postId: string) => {
    setExpandedPost(expandedPost === postId ? null : postId);
  };

  // Auto-expandir post quando vem do perfil
  useEffect(() => {
    const focusPostId = location.state?.focusPostId;
    if (focusPostId) {
      setExpandedPost(focusPostId);
      // Limpar o state para não interferir na navegação futura
      window.history.replaceState({}, document.title);
      
      // Scroll para o post após um pequeno delay para garantir que foi renderizado
      setTimeout(() => {
        const postElement = document.getElementById(`post-${focusPostId}`);
        if (postElement) {
          postElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          // Adicionar destaque temporário
          postElement.classList.add('ring-2', 'ring-blue-400/50');
          setTimeout(() => {
            postElement.classList.remove('ring-2', 'ring-blue-400/50');
          }, 3000);
        }
      }, 100);
    }
  }, [location.state]);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Fórum</h1>
            <p className="text-white">Discuta, tire dúvidas e compartilhe conhecimento</p>
          </div>
          {isAuthenticated && (
            <Link
              to="/criar-post"
              className="gradient-accent text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center space-x-2 btn-hover-scale glow-blue"
            >
              <Plus className="h-5 w-5" />
              <span className="font-medium">Nova Discussão</span>
            </Link>
          )}
        </div>

        {/* Filters */}
        <div className="glass-card rounded-2xl p-6 mb-8">
          <div className="flex items-center space-x-2 mb-6">
            <div className="gradient-primary p-2 rounded-xl">
              <Filter className="h-5 w-5 text-white" />
            </div>
            <h2 className="font-semibold text-white text-lg">Filtros</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Buscar
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white" />
                <input
                  type="text"
                  placeholder="Buscar discussões..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 glass rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Categoria
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-3 glass rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              >
                <option value="">Todas as categorias</option>
                {categories.map((category) => (
                  <option key={category.value} value={category.value} className="bg-gray-800">
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Sistema
              </label>
              <select
                value={selectedSystem}
                onChange={(e) => setSelectedSystem(e.target.value)}
                className="w-full px-3 py-3 glass rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              >
                <option value="">Todos os sistemas</option>
                {systems.map((system) => (
                  <option key={system} value={system} className="bg-gray-800">
                    {system}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Tipo
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-3 glass rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              >
                <option value="">Todos os tipos</option>
                {types.map((type) => (
                  <option key={type.value} value={type.value} className="bg-gray-800">
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-6">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <div className="glass-card rounded-2xl p-12 max-w-md mx-auto">
                <MessageSquare className="h-16 w-16 text-gray-200 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  Nenhuma discussão encontrada
                </h3>
                <p className="text-white">
                  Tente ajustar os filtros ou crie uma nova discussão
                </p>
              </div>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <div key={post.id} id={`post-${post.id}`} className="glass-card rounded-2xl p-6 card-hover transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        post.category === 'fiscal' ? 'gradient-warning text-white' :
                        post.category === 'dp' ? 'gradient-primary text-white' :
                        post.category === 'contabil' ? 'gradient-success text-white' :
                        'gradient-secondary text-white'
                      }`}>
                        {post.category === 'fiscal' ? 'Fiscal' :
                         post.category === 'dp' ? 'Departamento Pessoal' :
                         post.category === 'contabil' ? 'Contábil' : 'Tecnologia'}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        post.type === 'question' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                        post.type === 'tutorial' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                        'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      }`}>
                        {post.type === 'question' ? 'Pergunta' :
                         post.type === 'tutorial' ? 'Tutorial' : 'Discussão'}
                      </span>
                      {post.bestAnswer && (
                        <div className="mb-4 p-3 glass-card rounded-lg border border-green-500/30">
                          <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
                            <CheckCircle className="w-4 h-4" />
                            <span>Melhor Resposta Escolhida</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <h3 
                      className="text-xl font-semibold text-white mb-3 hover:text-blue-400 cursor-pointer transition-colors"
                      onClick={() => togglePost(post.id)}
                    >
                      {post.title}
                    </h3>
                    
                    <p className={`text-white mb-4 ${expandedPost === post.id ? '' : 'line-clamp-3'}`}>
                      {post.content}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full border border-blue-500/30"
                      >
                        {post.system}
                      </span>
                    </div>

                    {/* Informações do Autor e Botões de Ação */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center">
                            <span className="text-white text-sm font-medium">{post.author.charAt(0).toUpperCase()}</span>
                          </div>
                          <span className="text-white font-medium">{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-white">
                          <span>{new Date(post.createdAt).toLocaleDateString('pt-BR')}</span>
                          <span>•</span>
                          <span>Categoria: {getCategoryLabel(post.category)}</span>
                          <span>•</span>
                          <span>Por: {post.author}</span>
                        </div>
                      </div>
                      
                      {/* Botões de Edição - só aparecem para o autor */}
                      {user && post.authorId === user.id && (
                        <SimplePostActions
                          isAuthor={true}
                          onEdit={() => setEditingPost(post)}
                          onDelete={() => {
                            if (confirm('Tem certeza que deseja excluir este post?')) {
                              deletePost(post.id);
                            }
                          }}
                        />
                      )}
                    </div>
                      
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        {/* Sistema de Apoio */}
                        {isAuthenticated && (
                          <SupportButton 
                            supportCount={post.votes}
                            onSupport={() => supportPost(post.id)}
                            size="md"
                          />
                        )}
                          
                        {!isAuthenticated && (
                          <div className="flex items-center space-x-2">
                            <div className="glass p-2 rounded-xl">
                              <TrendingUp className="h-4 w-4 text-blue-400" />
                            </div>
                            <span className="text-white font-medium">{post.votes}</span>
                          </div>
                        )}
                      </div>
                        
                      {isAuthenticated && (
                        <div className="flex items-center gap-3">
                          <SaveButton 
                            postId={post.id} 
                            isSaved={isPostSaved(post.id)}
                            onSave={savePost}
                          />
                          <button
                            onClick={() => setShowAnswerForm(showAnswerForm === post.id ? null : post.id)}
                            className="action-button action-button-primary"
                          >
                            <MessageSquare className="h-4 w-4" />
                            <span>Responder</span>
                          </button>
                          
                          {post.type !== 'tutorial' && (
                            <button
                              onClick={() => handleCreateTutorial(post.id)}
                              className="action-button action-button-accent"
                            >
                              <BookOpen className="h-4 w-4" />
                              <span>Tutorial</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Formulário de Resposta */}
                {showAnswerForm === post.id && (
                  <div className="mt-4">
                    <AnswerForm 
                      postId={post.id}
                      onClose={() => setShowAnswerForm(null)}
                      showCreateTutorial={post.type !== 'tutorial'}
                      onCreateTutorial={() => handleCreateTutorial(post.id)}
                    />
                  </div>
                )}

                {/* Respostas existentes */}
                {expandedPost === post.id && post.answers && post.answers.length > 0 && (
                  <div className="mt-6 space-y-4">
                    <h4 className="text-lg font-semibold text-white border-b border-white/10 pb-2">
                      Respostas ({post.answers.length})
                    </h4>
                    {post.answers.map((answer) => (
                      <div key={answer.id} className="glass-card rounded-xl p-4 ml-6">
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-blue-400 flex items-center justify-center">
                            <span className="text-white text-sm font-medium">{answer.author.charAt(0).toUpperCase()}</span>
                          </div>
                          <div>
                            <div className="text-white font-medium">{answer.author}</div>
                            <div className="text-xs text-white">
                              {new Date(answer.createdAt).toLocaleDateString('pt-BR')}
                            </div>
                          </div>
                        </div>
                        <p className="text-white mb-3">{answer.content}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-3">
                              <button
                                onClick={() => voteAnswer(post.id, answer.id, 1)}
                                className="flex items-center space-x-1 text-white hover:text-green-400 transition-colors"
                              >
                                <ChevronUp className="w-4 h-4" />
                              </button>
                              <span className="text-white font-medium">{answer.votes}</span>
                              <button
                                onClick={() => voteAnswer(post.id, answer.id, -1)}
                                className="flex items-center space-x-1 text-white hover:text-red-400 transition-colors"
                              >
                                <ChevronDown className="w-4 h-4" />
                              </button>
                              {user?.id === post.authorId && answer.id !== post.bestAnswer && (
                                <button
                                  onClick={() => markBestAnswer(post.id, answer.id)}
                                  className="flex items-center space-x-1 text-white hover:text-yellow-400 transition-colors text-sm"
                                >
                                  <Star className="w-4 h-4" />
                                  <span>Marcar como melhor</span>
                                </button>
                              )}
                            </div>
                            <span className="text-blue-400 text-sm">
                              Resposta de {answer.author}
                            </span>
                            <button
                              onClick={() => deleteAnswer(post.id, answer.id)}
                              className="text-red-400 hover:text-red-300 transition-colors text-sm"
                            >
                              Excluir resposta
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        
        {/* Modais de Edição */}
        {editingPost && (
          <EditPostModal
            isOpen={true}
            onClose={() => setEditingPost(null)}
            post={editingPost}
            onSave={(postId, updates) => {
              editPost(postId, updates);
              setEditingPost(null);
            }}
          />
        )}

        {editingAnswer && (
          <EditAnswerModal
            isOpen={true}
            onClose={() => setEditingAnswer(null)}
            answerId={editingAnswer.answer.id}
            postId={editingAnswer.post.id}
            currentContent={editingAnswer.answer.content}
            onSave={(postId, answerId, content) => {
              editAnswer(postId, answerId, content);
              setEditingAnswer(null);
            }}
          />
        )}
      </div>
    </div>
  );
}