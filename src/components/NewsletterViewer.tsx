import React from 'react';
import { X, Lock, Globe, Users, Calendar, Tag, Mail, Heart } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import type { Newsletter } from '../contexts/DataContext';

interface NewsletterViewerProps {
  newsletter: Newsletter;
  isOpen: boolean;
  onClose: () => void;
}

const NewsletterViewer: React.FC<NewsletterViewerProps> = ({ newsletter, isOpen, onClose }) => {
  const { subscribeToNewsletter, unsubscribeFromNewsletter } = useData();
  const { user } = useAuth();
  
  const isOwner = user?.id === newsletter.authorId;
  const isSubscribed = user ? newsletter.subscriberIds.includes(user.id) : false;

  const getPrivacyIcon = () => {
    switch (newsletter.privacy) {
      case 'private': return <Lock className="w-4 h-4 text-gray-500" />;
      case 'followers': return <Users className="w-4 h-4 text-blue-500" />;
      default: return <Globe className="w-4 h-4 text-green-500" />;
    }
  };

  const getPrivacyLabel = () => {
    switch (newsletter.privacy) {
      case 'private': return 'Privada';
      case 'followers': return 'Seguidores';
      default: return 'Pública';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const formatContent = (text: string) => {
    return text.split('\n').map((line, index) => (
      <p key={index} className="mb-4 last:mb-0 text-gray-700 leading-relaxed">
        {line || <br />}
      </p>
    ));
  };

  const handleSubscribeToggle = () => {
    if (!user) return;
    
    if (isSubscribed) {
      unsubscribeFromNewsletter(newsletter.id);
    } else {
      subscribeToNewsletter(newsletter.id);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="relative">
          {/* Cover Image ou Gradiente */}
          <div className="h-40 bg-gradient-to-r from-purple-500 to-pink-600">
            {newsletter.coverImage ? (
              <img 
                src={newsletter.coverImage} 
                alt={newsletter.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
                <Mail className="w-16 h-16 text-white opacity-60" />
              </div>
            )}
          </div>
          
          {/* Botão fechar */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black bg-opacity-20 rounded-full text-white hover:bg-opacity-30 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Status da newsletter */}
          {!newsletter.isPublished && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-sm font-medium">
                Rascunho
              </span>
            </div>
          )}

          {/* Informações da newsletter */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
            <h1 className="text-2xl font-bold text-white mb-2">{newsletter.title}</h1>
            <div className="flex items-center gap-4 text-white text-sm">
              <div className="flex items-center gap-1">
                {getPrivacyIcon()}
                <span>{getPrivacyLabel()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>
                  {newsletter.isPublished 
                    ? `Publicada em ${formatDate(newsletter.updatedAt)}`
                    : `Criada em ${formatDate(newsletter.createdAt)}`
                  }
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="w-4 h-4" />
                <span>{newsletter.subscriberIds.length} assinantes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-6 max-h-[calc(90vh-200px)] overflow-y-auto">
          <div className="max-w-3xl mx-auto">
            {/* Tags */}
            {newsletter.tags.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-gray-500" />
                  <span className="font-medium text-gray-700">Tags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {newsletter.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Botão de assinatura para não-proprietários */}
            {newsletter.isPublished && !isOwner && user && (
              <div className="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-purple-900 mb-1">
                      {isSubscribed ? 'Você está assinando esta newsletter' : 'Assine esta newsletter'}
                    </h3>
                    <p className="text-purple-700 text-sm">
                      {isSubscribed 
                        ? 'Você receberá as próximas edições desta newsletter.'
                        : 'Receba as próximas edições diretamente.'
                      }
                    </p>
                  </div>
                  <button
                    onClick={handleSubscribeToggle}
                    className={`px-4 py-2 rounded-md font-medium transition-colors ${
                      isSubscribed
                        ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        : 'bg-purple-600 text-white hover:bg-purple-700'
                    }`}
                  >
                    {isSubscribed ? 'Cancelar Assinatura' : 'Assinar'}
                  </button>
                </div>
              </div>
            )}

            {/* Conteúdo da newsletter */}
            <div className="prose prose-gray max-w-none">
              <div className="text-lg leading-relaxed">
                {formatContent(newsletter.content)}
              </div>
            </div>

            {/* Informações do autor */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg border-l-4 border-purple-500">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {newsletter.authorId === '1' ? 'MA' : 'U'}
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    {newsletter.authorId === '1' ? 'Maria Contadora' : 'Usuário'}
                  </div>
                  <div className="text-sm text-gray-600">Autor da newsletter</div>
                </div>
              </div>
            </div>

            {/* Estatísticas para o proprietário */}
            {isOwner && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Estatísticas da Newsletter</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-blue-700">Assinantes:</span>
                    <span className="font-medium ml-2">{newsletter.subscriberIds.length}</span>
                  </div>
                  <div>
                    <span className="text-blue-700">Status:</span>
                    <span className="font-medium ml-2">
                      {newsletter.isPublished ? 'Publicada' : 'Rascunho'}
                    </span>
                  </div>
                  <div>
                    <span className="text-blue-700">Criada:</span>
                    <span className="font-medium ml-2">{formatDate(newsletter.createdAt)}</span>
                  </div>
                  <div>
                    <span className="text-blue-700">Última atualização:</span>
                    <span className="font-medium ml-2">{formatDate(newsletter.updatedAt)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterViewer;
