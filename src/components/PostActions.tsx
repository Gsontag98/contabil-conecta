import { Edit, Trash2, MoreHorizontal } from 'lucide-react';
import { useState } from 'react';

interface PostActionsProps {
  isAuthor: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export default function PostActions({ isAuthor, onEdit, onDelete }: PostActionsProps) {
  const [showMenu, setShowMenu] = useState(false);

  if (!isAuthor) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/10"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>

      {showMenu && (
        <>
          {/* Overlay para fechar o menu */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowMenu(false)}
          />
          
          {/* Menu */}
          <div className="absolute right-0 top-full mt-1 bg-gray-800 rounded-lg shadow-lg border border-gray-700 py-1 z-20 min-w-[120px]">
            <button
              onClick={() => {
                onEdit();
                setShowMenu(false);
              }}
              className="w-full px-4 py-2 text-left text-gray-300 hover:text-white hover:bg-gray-700 flex items-center gap-2"
            >
              <Edit className="h-4 w-4" />
              Editar
            </button>
            <button
              onClick={() => {
                onDelete();
                setShowMenu(false);
              }}
              className="w-full px-4 py-2 text-left text-red-400 hover:text-red-300 hover:bg-gray-700 flex items-center gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Excluir
            </button>
          </div>
        </>
      )}
    </div>
  );
}
