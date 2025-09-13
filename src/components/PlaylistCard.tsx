import React from 'react';
import { Lock, Globe, Users, MoreVertical, Edit, Trash2, Play } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import type { Playlist } from '../contexts/DataContext';

interface PlaylistCardProps {
  playlist: Playlist;
  onEdit: (playlist: Playlist) => void;
  onDelete: (playlistId: string) => void;
  onView: (playlist: Playlist) => void;
  showActions?: boolean;
}

const PlaylistCard: React.FC<PlaylistCardProps> = ({ 
  playlist, 
  onEdit, 
  onDelete, 
  onView, 
  showActions = true 
}) => {
  const { posts } = useData();
  const { user } = useAuth();
  
  const playlistPosts = posts.filter(post => 
    playlist.items?.some(item => item.type === 'post' && item.postId === post.id)
  );
  const isOwner = user?.id === playlist.authorId;

  const getPrivacyIcon = () => {
    switch (playlist.privacy) {
      case 'private': return <Lock className="w-4 h-4 text-gray-500" />;
      case 'followers': return <Users className="w-4 h-4 text-blue-500" />;
      default: return <Globe className="w-4 h-4 text-green-500" />;
    }
  };

  const getPrivacyLabel = () => {
    switch (playlist.privacy) {
      case 'private': return 'Privada';
      case 'followers': return 'Seguidores';
      default: return 'Pública';
    }
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date(dateString));
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Header com imagem de capa ou gradiente */}
      <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600 relative">
        <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600" />
        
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
                  onClick={() => onEdit(playlist)}
                  className="flex items-center gap-2 w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  Editar
                </button>
                <button
                  onClick={() => onDelete(playlist.id)}
                  className="flex items-center gap-2 w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Excluir
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Botão play */}
        <button
          onClick={() => onView(playlist)}
          className="absolute bottom-2 right-2 p-3 bg-white rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          <Play className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Conteúdo */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-lg line-clamp-1">
            {playlist.title}
          </h3>
          <div className="flex items-center gap-1 text-xs">
            {getPrivacyIcon()}
            <span className="text-gray-500">{getPrivacyLabel()}</span>
          </div>
        </div>

        {playlist.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {playlist.description}
          </p>
        )}

        {/* Estatísticas */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <span>{playlist.items?.length || 0} itens</span>
          <span>Criada em {formatDate(playlist.createdAt)}</span>
        </div>

        {/* Tags */}
        {playlist.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {playlist.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
              >
                #{tag}
              </span>
            ))}
            {playlist.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                +{playlist.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Preview dos primeiros posts */}
        {playlistPosts.length > 0 && (
          <div className="border-t border-gray-100 pt-3">
            <div className="space-y-1">
              {playlistPosts.slice(0, 2).map((post) => (
                <div key={post.id} className="text-xs text-gray-600 line-clamp-1">
                  • {post.title}
                </div>
              ))}
              {playlistPosts.length > 2 && (
                <div className="text-xs text-gray-500">
                  e mais {playlistPosts.length - 2} posts...
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaylistCard;
