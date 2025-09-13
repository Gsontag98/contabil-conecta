import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FileText, HelpCircle, BookOpen, Save, Zap, Target, Users, Code, Check, EyeOff } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData, Attachment } from '../contexts/DataContext';
import FileUpload from '../components/FileUpload';

export default function CreatePost() {
  const { user } = useAuth();
  const { addPost } = useData();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'contabil' as 'fiscal' | 'dp' | 'contabil' | 'tecnologia',
    type: 'discussion' as 'discussion' | 'question' | 'tutorial',
    systems: [] as string[],
    tags: '',
    isAnonymous: false
  });
  
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  // Auto-preencher quando vem de uma discussão para criar tutorial
  useEffect(() => {
    const sourceDiscussion = location.state?.sourceDiscussion;
    if (sourceDiscussion) {
      setFormData({
        title: `Tutorial: ${sourceDiscussion.title}`,
        content: `**Baseado na discussão:** ${sourceDiscussion.title}\n\n**Problema original:**\n${sourceDiscussion.content}\n\n**Solução detalhada:**\n\n`,
        category: sourceDiscussion.category,
        type: 'tutorial',
        systems: sourceDiscussion.systems || [],
        tags: sourceDiscussion.tags?.join(', ') || '',
        isAnonymous: false
      });
    }
  }, [location.state]);

  const categories = [
    { value: 'fiscal', label: 'Fiscal', icon: FileText, color: 'gradient-warning', description: 'Impostos, SPED, obrigações' },
    { value: 'dp', label: 'Departamento Pessoal', icon: Users, color: 'gradient-primary', description: 'Folha, eSocial, trabalhista' },
    { value: 'contabil', label: 'Contábil', icon: Target, color: 'gradient-success', description: 'Lançamentos, balanços, DRE' },
    { value: 'tecnologia', label: 'Tecnologia', icon: Code, color: 'gradient-secondary', description: 'Sistemas, integrações, APIs' }
  ];

  const postTypes = [
    { 
      value: 'question', 
      label: 'Pergunta', 
      description: 'Faça uma pergunta para a comunidade',
      icon: HelpCircle,
      color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
    },
    { 
      value: 'discussion', 
      label: 'Discussão', 
      description: 'Inicie uma discussão sobre um tópico',
      icon: FileText,
      color: 'bg-blue-500/20 text-blue-300 border-blue-500/30'
    },
    { 
      value: 'tutorial', 
      label: 'Tutorial', 
      description: 'Compartilhe conhecimento passo a passo',
      icon: BookOpen,
      color: 'bg-green-500/20 text-green-300 border-green-500/30'
    }
  ];

  const availableSystems = [
    'Domínio', 'SCI', 'Fortes', 'Alterdata', 'Prosoft', 'Sage', 'Thomson Reuters',
    'Senior', 'Folhamatic', 'Mastermaq', 'Questor', 'Microsiga'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    const tags = formData.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    addPost({
      title: formData.title,
      content: formData.content,
      category: formData.category,
      type: formData.type,
      systems: formData.systems,
      tags,
      attachments,
      isAnonymous: formData.isAnonymous,
      author: {
        id: user.id,
        name: user.name,
        avatar: user.avatar
      }
    });

    navigate('/forum');
  };

  const handleSystemToggle = (system: string) => {
    setFormData(prev => ({
      ...prev,
      systems: prev.systems.includes(system)
        ? prev.systems.filter(s => s !== system)
        : [...prev.systems, system]
    }));
  };

  if (!user) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="glass-card rounded-2xl p-12 max-w-md mx-auto">
              <Zap className="h-16 w-16 text-white mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-4">
                Faça login para criar um post
              </h1>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 gradient-primary rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 gradient-accent rounded-full blur-2xl opacity-20"></div>
          
          <div className="relative p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">Criar Novo Post</h1>
              <p className="text-white">Compartilhe seu conhecimento com a comunidade</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Post Type Selection */}
              <div>
                <label className="block text-sm font-medium text-white mb-4">
                  Tipo de Post
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {postTypes.map((type) => {
                    const IconComponent = type.icon;
                    return (
                      <div
                        key={type.value}
                        className={`cursor-pointer rounded-2xl border-2 p-6 transition-all duration-300 relative ${
                          formData.type === type.value
                            ? 'glass-card border-blue-500/50 glow-blue'
                            : 'glass border-white/10 hover:border-white/20'
                        }`}
                        onClick={() => setFormData({ ...formData, type: type.value as any })}
                      >
                        {formData.type === type.value && (
                          <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                            <Check className="h-4 w-4 text-white" />
                          </div>
                        )}
                        <div className={`p-3 rounded-xl mb-3 inline-flex ${type.color} border`}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <h3 className="font-semibold text-white mb-2">{type.label}</h3>
                        <p className="text-sm text-white">{type.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Category Selection */}
              <div>
                <label className="block text-sm font-medium text-white mb-4">
                  Categoria
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {categories.map((category) => {
                    const IconComponent = category.icon;
                    return (
                      <div
                        key={category.value}
                        className={`cursor-pointer rounded-2xl border-2 p-6 text-center transition-all duration-300 relative ${
                          formData.category === category.value
                            ? 'glass-card border-blue-500/50 glow-blue'
                            : 'glass border-white/10 hover:border-white/20'
                        }`}
                        onClick={() => setFormData({ ...formData, category: category.value as any })}
                      >
                        {formData.category === category.value && (
                          <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                            <Check className="h-4 w-4 text-white" />
                          </div>
                        )}
                        <div className={`${category.color} p-3 rounded-2xl w-12 h-12 mx-auto mb-3 flex items-center justify-center`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <div className="font-medium text-white mb-1">{category.label}</div>
                        <div className="text-xs text-white">{category.description}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Digite um título claro e descritivo"
                  className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Conteúdo *
                </label>
                <textarea
                  required
                  rows={8}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder={
                    formData.type === 'tutorial'
                      ? 'Descreva o passo a passo do seu tutorial...'
                      : formData.type === 'question'
                      ? 'Descreva sua dúvida com o máximo de detalhes possível...'
                      : 'Compartilhe sua opinião ou inicie uma discussão...'
                  }
                  className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                />
              </div>

              {/* Systems */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-4">
                  Sistemas Contábeis Relacionados
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {availableSystems.map((system) => (
                    <label
                      key={system}
                      className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all ${
                        formData.systems.includes(system)
                          ? 'glass-card border border-blue-500/50'
                          : 'glass hover:glass-card'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.systems.includes(system)}
                        onChange={() => handleSystemToggle(system)}
                        className="rounded border-gray-600 text-blue-600 focus:ring-blue-500 bg-transparent"
                      />
                      <span className="text-sm text-white">{system}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Tags
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="Digite as tags separadas por vírgula (ex: SPED, apuração, ICMS)"
                  className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
                <p className="text-xs text-white mt-2">
                  Tags ajudam outros usuários a encontrar seu post
                </p>
              </div>

              {/* Opção de Anonimato */}
              {(formData.type === 'question' || formData.type === 'discussion') && (
                <div>
                  <label className="block text-sm font-medium text-white mb-4">
                    Privacidade
                  </label>
                  <div className="space-y-3">
                    <div
                      className={`cursor-pointer rounded-xl border-2 p-4 transition-all duration-300 ${
                        !formData.isAnonymous
                          ? 'glass-card border-blue-500/50 glow-blue'
                          : 'glass border-white/10 hover:border-white/20'
                      }`}
                      onClick={() => setFormData({ ...formData, isAnonymous: false })}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-5 h-5 rounded-full border-2 border-white/30 flex items-center justify-center">
                          {!formData.isAnonymous && (
                            <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-white">Identificado</div>
                          <div className="text-sm text-gray-300">Seu nome será exibido no post</div>
                        </div>
                      </div>
                    </div>
                    
                    <div
                      className={`cursor-pointer rounded-xl border-2 p-4 transition-all duration-300 ${
                        formData.isAnonymous
                          ? 'glass-card border-blue-500/50 glow-blue'
                          : 'glass border-white/10 hover:border-white/20'
                      }`}
                      onClick={() => setFormData({ ...formData, isAnonymous: true })}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-5 h-5 rounded-full border-2 border-white/30 flex items-center justify-center">
                          {formData.isAnonymous && (
                            <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <EyeOff className="h-4 w-4 text-gray-400" />
                          <div>
                            <div className="font-medium text-white">Anônimo</div>
                            <div className="text-sm text-gray-300">Ninguém saberá quem fez este post</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-3">
                    💡 Posts anônimos ajudam a fazer perguntas sensíveis sem exposição pessoal
                  </p>
                </div>
              )}

              {/* Anexos */}
              {formData.type === 'tutorial' && (
                <div>
                  <label className="block text-sm font-medium text-white mb-3">
                    Anexos do Tutorial
                  </label>
                  <FileUpload 
                    onFilesChange={setAttachments}
                    maxFiles={10}
                    maxSizePerFile={20}
                    acceptedTypes={['image/*', 'video/*', '.pdf', '.doc', '.docx', '.txt', '.xlsx', '.zip']}
                  />
                  <p className="text-xs text-white mt-2">
                    Adicione imagens, vídeos, documentos e outros arquivos para enriquecer seu tutorial
                  </p>
                </div>
              )}

              {(formData.type === 'discussion' || formData.type === 'question') && attachments.length === 0 && (
                <div>
                  <label className="block text-sm font-medium text-white mb-3">
                    Anexos (Opcional)
                  </label>
                  <FileUpload 
                    onFilesChange={setAttachments}
                    maxFiles={5}
                    maxSizePerFile={10}
                    acceptedTypes={['image/*', '.pdf', '.doc', '.docx', '.txt']}
                  />
                  <p className="text-xs text-white mt-2">
                    Adicione capturas de tela, documentos ou outros arquivos relevantes
                  </p>
                </div>
              )}

              {attachments.length > 0 && formData.type !== 'tutorial' && (
                <div>
                  <label className="block text-sm font-medium text-white mb-3">
                    Anexos
                  </label>
                  <FileUpload 
                    onFilesChange={setAttachments}
                    maxFiles={5}
                    maxSizePerFile={10}
                    acceptedTypes={['image/*', '.pdf', '.doc', '.docx', '.txt']}
                  />
                </div>
              )}

              {/* Submit Button */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => navigate('/forum')}
                  className="px-6 py-3 glass rounded-xl text-white hover:text-white hover:glass-card transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 gradient-primary text-white rounded-xl hover:shadow-lg transition-all duration-300 flex items-center space-x-2 btn-hover-scale font-medium"
                >
                  <Save className="h-4 w-4" />
                  <span>Publicar</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}