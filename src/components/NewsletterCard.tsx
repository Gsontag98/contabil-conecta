import React from 'react';
import { Lock, Globe, Users, MoreVertical, Edit, Trash2, Eye, Send, Mail } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import type { Newsletter } from '../contexts/DataContext';

interface NewsletterCardProps {
  newsletter: Newsletter;
  onEdit: (newsletter: Newsletter) => void;
  onDelete: (newsletterId: string) => void;
  onView: (newsletter: Newsletter) => void;
  onPublish: (newsletterId: string) => void;
  showActions?: boolean;
}

const NewsletterCard: React.FC<NewsletterCardProps> = ({ 
  newsletter, 
  onEdit, 
  onDelete, 
  onView, 
  onPublish,
  showActions = true 
}) => {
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
      year: 'numeric'
    }).format(new Date(date));
  };

  const getStatusColor = () => {
    if (!newsletter.isPublished) return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

  const getStatusLabel = () => {
    if (!newsletter.isPublished) return 'Rascunho';
    return 'Publicada';
  };

  const handleSubscribeToggle = () => {
    if (!user) return;
    
    if (isSubscribed) {
      unsubscribeFromNewsletter(newsletter.id);
    } else {
      subscribeToNewsletter(newsletter.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Header com gradiente */}
      <div className="h-32 bg-gradient-to-r from-purple-500 to-pink-600 relative">
        {newsletter.coverImage ? (
          <img 
            src={newsletter.coverImage} 
            alt={newsletter.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
            <Mail className="w-12 h-12 text-white opacity-60" />
          </div>
        )}
        
        {/* Ações no canto superior direito */}
        {showActions && isOwner && (
          <div className="absolute top-2 right-2">
            <div className="relative group">
              <button className="p-2 bg-black bg-opacity-20 rounded-full text-white hover:bg-opacity-30 transition-all">
                <MoreVertical className="w-4 h-4" />
              </button>
              
              {/* Menu dropdown */}
              <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-gray-200 py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                <button
                  onClick={() => onEdit(newsletter)}
                  className="flex items-center gap-2 w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  Editar
                </button>
                {!newsletter.isPublished && (
                  <button
                    onClick={() => onPublish(newsletter.id)}
                    className="flex items-center gap-2 w-full px-4 py-2 text-left text-green-600 hover:bg-green-50 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Publicar
                  </button>
                )}
                <button
                  onClick={() => onDelete(newsletter.id)}
                  className="flex items-center gap-2 w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Excluir
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Status da newsletter */}
        <div className="absolute bottom-2 left-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
            {getStatusLabel()}
          </span>
        </div>

        {/* Botão de visualizar */}
        <button
          onClick={() => onView(newsletter)}
          className="absolute bottom-2 right-2 p-3 bg-white rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          <Eye className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Conteúdo */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-lg line-clamp-1">
            {newsletter.title}
          </h3>
          <div className="flex items-center gap-1 text-xs">
            {getPrivacyIcon()}
            <span className="text-gray-500">{getPrivacyLabel()}</span>
          </div>
        </div>

        {/* Preview do conteúdo */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">
          {newsletter.content}
        </p>

        {/* Estatísticas */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <span>{newsletter.subscriberIds.length} assinantes</span>
          <span>Criada em {formatDate(newsletter.createdAt)}</span>
        </div>

        {/* Tags */}
        {newsletter.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {newsletter.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-purple-100 text-purple-600 rounded-full text-xs"
              >
                #{tag}
              </span>
            ))}
            {newsletter.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                +{newsletter.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Ações do usuário */}
        {newsletter.isPublished && !isOwner && user && (
          <div className="border-t border-gray-100 pt-3">
            <button
              onClick={handleSubscribeToggle}
              className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                isSubscribed
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              {isSubscribed ? 'Cancelar Assinatura' : 'Assinar Newsletter'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsletterCard;
