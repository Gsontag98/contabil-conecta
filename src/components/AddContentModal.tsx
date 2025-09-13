import React from 'react';
import { X } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import MediaUpload from './MediaUpload';
import type { Playlist, PlaylistItem } from '../contexts/DataContext';

interface AddContentModalProps {
  playlist: Playlist;
  isOpen: boolean;
  onClose: () => void;
}

const AddContentModal: React.FC<AddContentModalProps> = ({ playlist, isOpen, onClose }) => {
  const { user } = useAuth();
  const { editPlaylist } = useData();

  const handleAddItem = (item: Omit<PlaylistItem, 'id' | 'addedAt' | 'addedBy' | 'order'>) => {
    if (!user) return;

    const currentItems = playlist.items || [];
    const newItem: PlaylistItem = {
      ...item,
      id: Date.now().toString(),
      addedAt: new Date().toISOString(),
      addedBy: user.name,
      order: currentItems.length
    };

    editPlaylist(playlist.id, {
      items: [...currentItems, newItem]
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Adicionar Conteúdo</h2>
            <p className="text-sm text-gray-600 mt-1">
              Adicionando à playlist: <span className="font-medium">{playlist.title}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-6 max-h-[calc(90vh-120px)] overflow-y-auto">
          <MediaUpload onAddItem={handleAddItem} showAsForm={true} />
        </div>
      </div>
    </div>
  );
};

export default AddContentModal;
