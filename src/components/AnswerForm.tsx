import React, { useState } from 'react';
import { Send, BookOpen } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData, Attachment } from '../contexts/DataContext';
import FileUpload from './FileUpload';

interface AnswerFormProps {
  postId: string;
  onClose?: () => void;
  showCreateTutorial?: boolean;
  onCreateTutorial?: () => void;
}

export default function AnswerForm({ postId, onClose, showCreateTutorial = false, onCreateTutorial }: AnswerFormProps) {
  const { user } = useAuth();
  const { addAnswer } = useData();
  const [content, setContent] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  if (!user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    addAnswer(postId, content.trim());

    setContent('');
    setAttachments([]);
    if (onClose) onClose();
  };

  return (
    <div className="glass-card rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Sua Resposta</h3>
        {showCreateTutorial && (
          <button
            type="button"
            onClick={onCreateTutorial}
            className="flex items-center space-x-2 px-3 py-2 gradient-accent text-white rounded-lg hover:shadow-lg transition-all text-sm"
          >
            <BookOpen className="h-4 w-4" />
            <span>Criar Tutorial</span>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Compartilhe sua experiência, conhecimento ou solução..."
            rows={4}
            className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
            required
          />
        </div>

        {/* Upload de arquivos */}
        <div>
          <FileUpload 
            onFilesChange={setAttachments}
            maxFiles={3}
            maxSizePerFile={5}
            acceptedTypes={['image/*', '.pdf', '.doc', '.docx', '.txt']}
            showPreview={true}
          />
          <p className="text-xs text-gray-400 mt-2">
            Adicione capturas de tela, documentos ou outros arquivos que possam ajudar
          </p>
        </div>

        <div className="flex justify-end space-x-3">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 glass rounded-lg text-white hover:glass-card transition-all"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            disabled={!content.trim()}
            className="flex items-center space-x-2 px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
            <span>Enviar Resposta</span>
          </button>
        </div>
      </form>
    </div>
  );
}
