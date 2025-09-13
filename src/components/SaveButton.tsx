import { Bookmark, BookmarkCheck } from 'lucide-react';

interface SaveButtonProps {
  postId: string;
  isSaved: boolean;
  onSave: (postId: string) => void;
  compact?: boolean;
}

export default function SaveButton({ postId, isSaved, onSave, compact = false }: SaveButtonProps) {
  return (
    <button
      onClick={() => onSave(postId)}
      className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
        isSaved 
          ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 hover:bg-yellow-500/30' 
          : 'glass text-gray-400 hover:text-yellow-400 hover:bg-yellow-500/10'
      } ${compact ? 'px-2 py-1 text-sm' : ''}`}
      title={isSaved ? 'Remover dos salvos' : 'Salvar post'}
    >
      {isSaved ? (
        <BookmarkCheck className={compact ? 'h-3 w-3' : 'h-4 w-4'} />
      ) : (
        <Bookmark className={compact ? 'h-3 w-3' : 'h-4 w-4'} />
      )}
      {!compact && (
        <span className="font-medium">
          {isSaved ? 'Salvo' : 'Salvar'}
        </span>
      )}
    </button>
  );
}
