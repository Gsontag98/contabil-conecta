import React, { useState, useEffect } from 'react';
import { X, Lock, Globe, Users, Plus, Eye, EyeOff, Upload, Image } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import type { Newsletter } from '../contexts/DataContext';

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
  newsletter?: Newsletter;
  mode: 'create' | 'edit';
}

const NewsletterModal: React.FC<NewsletterModalProps> = ({ isOpen, onClose, newsletter, mode }) => {
  const { createNewsletter, editNewsletter } = useData();
  const { user } = useAuth();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [privacy, setPrivacy] = useState<'public' | 'private' | 'followers'>('public');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [coverImage, setCoverImage] = useState<string>('');

  useEffect(() => {
    if (newsletter && mode === 'edit') {
      setTitle(newsletter.title);
      setContent(newsletter.content);
      setPrivacy(newsletter.privacy);
      setTags(newsletter.tags);
      setCoverImage(newsletter.coverImage || '');
    } else {
      setTitle('');
      setContent('');
      setPrivacy('public');
      setTags([]);
      setCoverImage('');
    }
    setNewTag('');
    setShowPreview(false);
  }, [newsletter, mode, isOpen]);

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCoverImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeCoverImage = () => {
    setCoverImage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !title.trim() || !content.trim()) return;

    const newsletterData = {
      title: title.trim(),
      content: content.trim(),
      authorId: user.id,
      privacy,
      tags,
      coverImage: coverImage || undefined
    };

    if (mode === 'create') {
      createNewsletter(newsletterData);
    } else if (newsletter) {
      editNewsletter(newsletter.id, { ...newsletterData, updatedAt: new Date() });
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

  const formatContent = (text: string) => {
    return text.split('\n').map((line, index) => (
      <p key={index} className="mb-2 last:mb-0">
        {line || <br />}
      </p>
    ));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">
            {mode === 'create' ? 'Criar Nova Newsletter' : 'Editar Newsletter'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto">
            {!showPreview ? (
              // Editor
              <div className="p-6 space-y-6">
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
                      placeholder="Título da newsletter"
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

                {/* Imagem de Capa */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Imagem de Capa (opcional)
                  </label>
                  
                  {!coverImage ? (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                      <input
                        type="file"
                        id="cover-image"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <label
                        htmlFor="cover-image"
                        className="cursor-pointer flex flex-col items-center"
                      >
                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600 mb-1">Clique para fazer upload da imagem</span>
                        <span className="text-xs text-gray-400">PNG, JPG, GIF até 5MB</span>
                      </label>
                    </div>
                  ) : (
                    <div className="relative">
                      <img
                        src={coverImage}
                        alt="Capa da newsletter"
                        className="w-full h-48 object-cover rounded-lg border border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={removeCoverImage}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-2 left-2 px-2 py-1 bg-black bg-opacity-50 text-white text-xs rounded">
                        <Image className="w-3 h-3 inline mr-1" />
                        Imagem de Capa
                      </div>
                    </div>
                  )}
                </div>

                {/* Conteúdo */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Conteúdo *
                  </label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={10}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Escreva o conteúdo da sua newsletter aqui..."
                    required
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {content.length} caracteres
                  </div>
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
                        #{tag}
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
            ) : (
              // Preview
              <div className="p-6">
                <div className="max-w-2xl mx-auto">
                  {/* Imagem de Capa no Preview */}
                  {coverImage && (
                    <div className="mb-6">
                      <img
                        src={coverImage}
                        alt="Capa da newsletter"
                        className="w-full h-64 object-cover rounded-lg shadow-lg"
                      />
                    </div>
                  )}
                  
                  <div className="mb-6 pb-4 border-b border-gray-200">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{title || 'Título da Newsletter'}</h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        {getPrivacyIcon(privacy)}
                        <span>{getPrivacyLabel(privacy)}</span>
                      </div>
                      <span>Por {user?.name}</span>
                      <span>Rascunho</span>
                    </div>
                  </div>

                  {tags.length > 0 && (
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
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

                  <div className="prose prose-gray max-w-none">
                    {content ? formatContent(content) : (
                      <p className="text-gray-500 italic">O conteúdo aparecerá aqui...</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                {getPrivacyIcon(privacy)}
                <span>{getPrivacyLabel(privacy)}</span>
              </div>
              
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 px-3 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showPreview ? 'Editar' : 'Preview'}
              </button>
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
                disabled={!title.trim() || !content.trim()}
                className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {mode === 'create' ? 'Criar Newsletter' : 'Salvar Alterações'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewsletterModal;
