import React, { useState, useEffect } from 'react';
import { X, Lock, Globe, Users, Plus } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import type { Playlist, PlaylistItem } from '../contexts/DataContext';

// CSS para scrollbar funcional e visível - força scroll sempre
const scrollbarStyles = `
  .playlist-scroll-container {
    overflow-y: scroll !important;
    scrollbar-width: thin !important;
    scrollbar-color: #9ca3af #f3f4f6 !important;
  }
  
  .playlist-scroll-container::-webkit-scrollbar {
    width: 12px !important;
    background: #f3f4f6 !important;
  }
  
  .playlist-scroll-container::-webkit-scrollbar-track {
    background: #f3f4f6 !important;
    border-radius: 6px !important;
  }
  
  .playlist-scroll-container::-webkit-scrollbar-thumb {
    background: #9ca3af !important;
    border-radius: 6px !important;
    border: 2px solid #f3f4f6 !important;
    min-height: 30px !important;
  }
  
  .playlist-scroll-container::-webkit-scrollbar-thumb:hover {
    background: #6b7280 !important;
  }
  
  .playlist-scroll-container::-webkit-scrollbar-thumb:active {
    background: #4b5563 !important;
  }
`;

interface PlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  playlist?: Playlist;
  mode: 'create' | 'edit';
}

const PlaylistModal: React.FC<PlaylistModalProps> = ({ isOpen, onClose, playlist, mode }) => {
  const { user } = useAuth();
  const { createPlaylist } = useData();
  
  const [title, setTitle] = useState(playlist?.title || '');
  const [description, setDescription] = useState(playlist?.description || '');
  const [privacy, setPrivacy] = useState<'public' | 'private' | 'followers'>(playlist?.privacy || 'public');
  const [tags, setTags] = useState<string[]>(playlist?.tags || []);
  const [newTag, setNewTag] = useState('');
  // Simplificado: apenas metadados da playlist

  useEffect(() => {
    if (playlist && mode === 'edit') {
      setTitle(playlist.title);
      setDescription(playlist.description);
      setPrivacy(playlist.privacy);
      setTags(playlist.tags);
      // Carregando apenas metadados
    } else {
      setTitle('');
      setDescription('');
      setPrivacy('public');
      setTags([]);
      // Resetando apenas metadados
    }
    setNewTag('');
  }, [playlist, mode]);

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  // Removidas funções de gerenciamento de itens

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    // Criar playlist apenas com metadados (sem conteúdo inicial)
    const allItems: PlaylistItem[] = [];

    if (mode === 'create') {
      createPlaylist({
        title,
        description,
        author: user.name,
        authorId: user.id,
        items: allItems,
        privacy,
        tags
      });
    }

    onClose();
  };

  const getPrivacyIcon = (privacyLevel: string) => {
    switch (privacyLevel) {
      case 'private': return <Lock className="w-4 h-4" />;
      case 'followers': return <Users className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  const getPrivacyLabel = (privacyLevel: string) => {
    switch (privacyLevel) {
      case 'private': return 'Privada';
      case 'followers': return 'Seguidores';
      default: return 'Pública';
    }
  };

  // Inject styles - DEVE estar antes do early return para seguir Rules of Hooks
  useEffect(() => {
    if (!isOpen) return;
    
    const styleElement = document.createElement('style');
    styleElement.textContent = scrollbarStyles;
    document.head.appendChild(styleElement);
    
    return () => {
      document.head.removeChild(styleElement);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
            <h2 className="text-xl font-semibold text-gray-800">
              {mode === 'create' ? 'Criar Nova Playlist' : 'Editar Playlist'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
            <div 
              className="flex-1 p-6 space-y-6 overflow-y-auto playlist-scroll-container"
              style={{ maxHeight: 'calc(85vh - 140px)' }}
            >
            {/* Informações básicas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nome da playlist"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Privacidade
                </label>
                <select
                  value={privacy}
                  onChange={(e) => setPrivacy(e.target.value as 'public' | 'private' | 'followers')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="public">🌍 Pública</option>
                  <option value="followers">👥 Seguidores</option>
                  <option value="private">🔒 Privada</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Descreva sua playlist..."
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags
              </label>
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Adicionar tag"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>


            </div>
            
          {/* Footer */}
          <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-gray-50 flex-shrink-0">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {getPrivacyIcon(privacy)}
              <span>{getPrivacyLabel(privacy)}</span>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!title.trim()}
                className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {mode === 'create' ? 'Criar Playlist' : 'Salvar Alterações'}
              </button>
            </div>
          </div>
        </form>
        </div>
      </div>
  );
};

export default PlaylistModal;
