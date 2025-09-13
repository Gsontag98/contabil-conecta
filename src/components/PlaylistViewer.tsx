import React, { useState } from 'react';
import { X, Lock, Globe, Users, Calendar, Tag, ExternalLink, Plus, Play, Download, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import AddContentModal from './AddContentModal';
import MediaPlayer from './MediaPlayer';
import type { Playlist, PlaylistItem } from '../contexts/DataContext';

interface PlaylistViewerProps {
  playlist: Playlist;
  isOpen: boolean;
  onClose: () => void;
}

const PlaylistViewer: React.FC<PlaylistViewerProps> = ({ playlist, isOpen, onClose }) => {
  const { posts } = useData();
  const { user } = useAuth();
  const [showAddContentModal, setShowAddContentModal] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<PlaylistItem | null>(null);
  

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
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString));
  };

  const extractYouTubeId = (url: string): string | null => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/).*[?&]v=|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const getYouTubeEmbedUrl = (url: string): string | null => {
    const videoId = extractYouTubeId(url);
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  };

  const isYouTubeVideo = (item: PlaylistItem): boolean => {
    return item.type === 'video' && !!item.url && (item.url.includes('youtube.com') || item.url.includes('youtu.be'));
  };

  // Verificar se o usuário pode acessar a playlist
  const canAccessPlaylist = () => {
    if (playlist.privacy === 'public') return true;
    if (playlist.authorId === user?.id) return true;
    if (playlist.privacy === 'followers') {
      // Simular verificação de seguidor - implementar lógica real depois
      return false; // Por enquanto não permitir
    }
    return false;
  };

  // Verificar se pode acessar item específico
  const canAccessItem = () => {
    return canAccessPlaylist();
  };

  const isImage = (item: PlaylistItem) => {
    return item.fileType?.startsWith('image/') || 
           (item.url && item.url.match(/\.(jpg|jpeg|png|gif|webp)$/i));
  };

  const isVideo = (item: PlaylistItem) => {
    return item.fileType?.startsWith('video/') || 
           item.type === 'video' || 
           (item.url && (item.url.includes('youtube.com') || item.url.includes('youtu.be')));
  };

  const isDocument = (item: PlaylistItem) => {
    return item.type === 'document' && !isImage(item) && !isVideo(item);
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleMediaClick = (item: PlaylistItem) => {
    if (isImage(item) || isVideo(item) || isDocument(item)) {
      setSelectedMedia(item);
    } else if (item.url) {
      window.open(item.url, '_blank');
    }
  };

  if (!isOpen) return null;

  if (!canAccessPlaylist()) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
          <div className="text-gray-400 mb-4 text-4xl">🔒</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Playlist Privada</h3>
          <p className="text-gray-600 mb-4">
            Esta playlist é privada. Apenas seguidores do autor podem visualizá-la.
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="relative">
          {/* Cover Image ou Gradiente */}
          <div className="h-40 bg-gradient-to-r from-blue-500 to-purple-600">
              <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600" />
          </div>
          
          {/* Botões de ação */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => setShowAddContentModal(true)}
              className="p-2 bg-black bg-opacity-20 rounded-full text-white hover:bg-opacity-30 transition-all"
              title="Adicionar conteúdo"
            >
              <Plus className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-black bg-opacity-20 rounded-full text-white hover:bg-opacity-30 transition-all"
              title="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Informações da playlist */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
            <h1 className="text-2xl font-bold text-white mb-2">{playlist.title}</h1>
            <div className="flex items-center gap-4 text-white text-sm">
              <div className="flex items-center gap-1">
                {getPrivacyIcon()}
                <span>{getPrivacyLabel()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Criada em {formatDate(playlist.createdAt)}</span>
              </div>
              <span>{playlist.items?.length || 0} itens</span>
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-6 max-h-[calc(90vh-200px)] overflow-y-auto">
          {/* Descrição */}
          {playlist.description && (
            <div className="mb-6">
              <p className="text-gray-700 leading-relaxed">{playlist.description}</p>
            </div>
          )}

          {/* Tags */}
          {playlist.tags?.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Tag className="w-4 h-4 text-gray-500" />
                <span className="font-medium text-gray-700">Tags</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {playlist.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Lista de posts */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-800">
                Conteúdo da Playlist ({playlist.items?.length || 0} {playlist.items?.length === 1 ? 'aula' : 'aulas'})
              </h2>
              <button
                onClick={() => setShowAddContentModal(true)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Adicionar Aula
              </button>
            </div>
            
            {(!playlist.items || playlist.items.length === 0) ? (
              <div className="text-center py-8">
                <div className="text-gray-400 mb-4">🎥</div>
                <p className="text-gray-500 mb-4">Esta playlist ainda não possui conteúdo.</p>
                <button
                  onClick={() => setShowAddContentModal(true)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Adicionar Primeira Aula
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {playlist.items?.map((item, index) => {
                  return (
                    <div
                      key={item.id}
                      className="border border-gray-200 rounded-lg p-6 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                            Aula #{index + 1}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            item.type === 'video' ? 'bg-red-100 text-red-800' :
                            item.type === 'document' ? 'bg-green-100 text-green-800' :
                            item.type === 'link' ? 'bg-blue-100 text-blue-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {item.type === 'video' ? 'Vídeo' :
                             item.type === 'document' ? 'Aula' : 
                             item.type === 'link' ? 'Link' : 'Post'}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(item.addedAt).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      
                      <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                      
                      {item.description && (
                        <div className="mb-3">
                          <h4 className="text-sm font-medium text-gray-700 mb-1">Descrição:</h4>
                          <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                        </div>
                      )}
                      
                      {/* Player de vídeo inline para YouTube */}
                      {isYouTubeVideo(item) && item.url && (
                        <div className="mb-4">
                          <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                            <iframe
                              src={getYouTubeEmbedUrl(item.url) || ''}
                              title={item.title}
                              className="absolute inset-0 w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        </div>
                      )}

                      {/* Imagem inline para visualização */}
                      {isImage(item) && item.url && (
                        <div className="mb-4">
                          <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                            <img
                              src={item.url}
                              alt={item.title}
                              className="w-full max-h-80 object-contain"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          </div>
                        </div>
                      )}

                      {item.content && (
                        <div className="mb-3">
                          <h4 className="text-sm font-medium text-gray-700 mb-1">Materiais:</h4>
                          <div className="bg-gray-50 p-3 rounded border text-sm text-gray-600 whitespace-pre-line">
                            {item.content}
                          </div>
                        </div>
                      )}
                      
                      {/* Botões de ação baseados no tipo de mídia */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {/* Botão apenas para vídeos não-YouTube ou imagens que queiram abrir em modal */}
                        {(isImage(item) || (isVideo(item) && !isYouTubeVideo(item))) && (
                          <button
                            onClick={() => handleMediaClick(item)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
                          >
                            <Play className="w-4 h-4" />
                            {isImage(item) ? 'Ampliar Imagem' : 'Reproduzir'}
                          </button>
                        )}
                        
                        {/* Botão para abrir YouTube em nova aba */}
                        {isYouTubeVideo(item) && item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Abrir no YouTube
                          </a>
                        )}
                        
                        {isDocument(item) && (
                          <>
                            <button
                              onClick={() => handleMediaClick(item)}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                            >
                              <Eye className="w-4 h-4" />
                              Visualizar
                            </button>
                            {item.fileUrl && (
                              <button
                                onClick={() => {
                                  const link = document.createElement('a');
                                  link.href = item.fileUrl!;
                                  link.download = item.fileName || 'arquivo';
                                  link.click();
                                }}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
                              >
                                <Download className="w-4 h-4" />
                                Download {item.fileSize && `(${formatFileSize(item.fileSize)})`}
                              </button>
                            )}
                          </>
                        )}
                        
                        {item.type === 'link' && item.url && !isImage(item) && !isVideo(item) && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Abrir Link
                          </a>
                        )}
                      </div>
                      
                      {item.type === 'post' && item.postId && (() => {
                        const post = posts.find(p => p.id === item.postId);
                        if (!post) return null;
                        return (
                          <div className="mt-3">
                            <Link
                              to={`/forum/${post.id}`}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
                            >
                              Ver Post no Fórum
                            </Link>
                          </div>
                        );
                      })()}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Modal para adicionar conteúdo */}
      {showAddContentModal && (
        <AddContentModal
          playlist={playlist}
          isOpen={showAddContentModal}
          onClose={() => setShowAddContentModal(false)}
        />
      )}
      
      {/* Media Player */}
      {selectedMedia && (
        <MediaPlayer
          item={selectedMedia}
          isOpen={!!selectedMedia}
          onClose={() => setSelectedMedia(null)}
          canAccess={canAccessItem()}
        />
      )}
    </div>
  );
};

export default PlaylistViewer;
