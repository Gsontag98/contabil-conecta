import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, BookOpen, User, Heart, Plus } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import SupportButton from '../components/SupportButton';

export default function Tutorials() {
  const { searchPosts, supportPost } = useData();
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSystem, setSelectedSystem] = useState('');

  const categories = [
    { value: 'fiscal', label: 'Fiscal' },
    { value: 'dp', label: 'Departamento Pessoal' },
    { value: 'contabil', label: 'Contábil' },
    { value: 'tecnologia', label: 'Tecnologia' }
  ];

  const systems = [
    'Domínio', 'SCI', 'Fortes', 'Alterdata', 'Prosoft', 'Sage', 'Thomson Reuters'
  ];

  const filteredTutorials = searchPosts(searchQuery, {
    category: selectedCategory || undefined,
    systems: selectedSystem ? [selectedSystem] : undefined,
    type: 'tutorial'
  });

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="glass-card p-6 rounded-2xl">
            <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">Base de Conhecimento</h1>
            <p className="text-white drop-shadow-lg">Tutoriais práticos criados pela comunidade</p>
          </div>
          {isAuthenticated && (
            <Link
              to="/criar-post"
              className="gradient-success text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center space-x-2 btn-hover-scale glow-blue"
            >
              <Plus className="h-5 w-5" />
              <span className="font-medium">Criar Tutorial</span>
            </Link>
          )}
        </div>

        {/* Filters */}
        <div className="glass-card rounded-2xl p-6 mb-8">
          <div className="flex items-center space-x-2 mb-6">
            <div className="gradient-success p-2 rounded-xl">
              <Filter className="h-5 w-5 text-white" />
            </div>
            <h2 className="font-semibold text-white text-lg">Filtros</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Buscar
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white" />
                <input
                  type="text"
                  placeholder="Buscar tutoriais..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 glass rounded-xl text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50"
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
                className="w-full px-3 py-3 glass rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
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
                Sistema Contábil
              </label>
              <select
                value={selectedSystem}
                onChange={(e) => setSelectedSystem(e.target.value)}
                className="w-full px-3 py-3 glass rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
              >
                <option value="">Todos os sistemas</option>
                {systems.map((system) => (
                  <option key={system} value={system} className="bg-gray-800">
                    {system}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tutorials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutorials.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <div className="glass-card rounded-2xl p-12 max-w-md mx-auto">
                <BookOpen className="h-16 w-16 text-white mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  Nenhum tutorial encontrado
                </h3>
                <p className="text-white">
                  Tente ajustar os filtros ou seja o primeiro a criar um tutorial sobre este tema
                </p>
              </div>
            </div>
          ) : (
            filteredTutorials.map((tutorial) => (
              <div key={tutorial.id} className="glass-card rounded-2xl p-6 card-hover cursor-pointer">
                <div className="flex items-center space-x-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    tutorial.category === 'fiscal' ? 'gradient-warning text-white' :
                    tutorial.category === 'dp' ? 'gradient-primary text-white' :
                    tutorial.category === 'contabil' ? 'gradient-success text-white' :
                    'gradient-secondary text-white'
                  }`}>
                    {tutorial.category === 'fiscal' ? 'Fiscal' :
                     tutorial.category === 'dp' ? 'Departamento Pessoal' :
                     tutorial.category === 'contabil' ? 'Contábil' : 'Tecnologia'}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300 border border-green-500/30 flex items-center space-x-1">
                    <BookOpen className="h-3 w-3" />
                    <span>Tutorial</span>
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 hover:text-blue-400 transition-colors">
                  {tutorial.title}
                </h3>
                
                <p className="text-white mb-4 line-clamp-3 text-sm">
                  {tutorial.content}
                </p>

                {tutorial.system && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    <span
                      className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-500/30"
                    >
                      {tutorial.system}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-white/70">
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{tutorial.author}</span>
                    </div>
                    <span>{new Date(tutorial.createdAt).toLocaleDateString('pt-BR')}</span>
                  </div>
                  {isAuthenticated ? (
                    <SupportButton 
                      supportCount={tutorial.votes}
                      onSupport={() => supportPost(tutorial.id)}
                      size="sm"
                    />
                  ) : (
                    <div className="flex items-center justify-between text-xs text-white">
                      <div className="flex items-center space-x-2">
                        <span>Por {tutorial.author}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Heart className="h-3 w-3" />
                          <span>{tutorial.votes}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Call to Action */}
        {filteredTutorials.length > 0 && (
          <div className="mt-16 text-center">
            <div className="glass-card rounded-2xl p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 gradient-success rounded-full blur-3xl opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 gradient-primary rounded-full blur-2xl opacity-20"></div>
              
              <div className="relative">
                <h3 className="text-2xl font-semibold text-white mb-4">
                  Tem conhecimento para compartilhar?
                </h3>
                <p className="text-white mb-8 max-w-2xl mx-auto">
                  Ajude outros profissionais criando tutoriais sobre suas experiências e conhecimentos práticos
                </p>
                {isAuthenticated ? (
                  <Link
                    to="/criar-post"
                    className="gradient-success text-white px-8 py-4 rounded-xl hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2 btn-hover-scale font-medium"
                  >
                    <BookOpen className="h-5 w-5" />
                    <span>Criar Tutorial</span>
                  </Link>
                ) : (
                  <button className="gradient-primary text-white px-8 py-4 rounded-xl hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2 btn-hover-scale font-medium">
                    <User className="h-5 w-5" />
                    <span>Entre para Contribuir</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}