import { Edit, Trash2 } from 'lucide-react';

interface SimplePostActionsProps {
  isAuthor: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export default function SimplePostActions({ isAuthor, onEdit, onDelete }: SimplePostActionsProps) {
  if (!isAuthor) return null;

  return (
    <div className="flex items-center gap-2 ml-auto">
      <button
        onClick={onEdit}
        className="p-1.5 text-gray-400 hover:text-blue-400 transition-colors rounded"
        title="Editar"
      >
        <Edit className="h-4 w-4" />
      </button>
      <button
        onClick={onDelete}
        className="p-1.5 text-gray-400 hover:text-red-400 transition-colors rounded"
        title="Excluir"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
