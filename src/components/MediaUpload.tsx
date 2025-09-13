import React, { useState, useCallback } from 'react';
import { Upload, Video, File, Link, X } from 'lucide-react';
import type { PlaylistItem } from '../contexts/DataContext';

interface MediaUploadProps {
  onAddItem: (item: Omit<PlaylistItem, 'id' | 'addedAt' | 'addedBy' | 'order'>) => void;
  showAsForm?: boolean;
}

const MediaUpload: React.FC<MediaUploadProps> = ({ onAddItem, showAsForm = false }) => {
  const [activeTab, setActiveTab] = useState<'video' | 'document' | 'link'>('video');
  const [videoUrl, setVideoUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkTitle, setLinkTitle] = useState('');
  const [itemDescription, setItemDescription] = useState('');
  const [dragActive, setDragActive] = useState(false);
  
  // Para o modo de formulário simples (criar aulas)
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonDescription, setLessonDescription] = useState('');
  const [lessonMaterials, setLessonMaterials] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  // Extrair ID do YouTube da URL
  const extractYouTubeId = (url: string): string | null => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  // Gerar thumbnail do YouTube
  const getYouTubeThumbnail = (videoId: string): string => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  const handleVideoSubmit = () => {
    if (!videoUrl.trim()) return;

    const youtubeId = extractYouTubeId(videoUrl);
    if (youtubeId) {
      onAddItem({
        type: 'video',
        title: `Vídeo do YouTube`,
        description: itemDescription,
        url: videoUrl,
        thumbnail: getYouTubeThumbnail(youtubeId)
      });
    } else {
      onAddItem({
        type: 'video',
        title: 'Vídeo',
        description: itemDescription,
        url: videoUrl
      });
    }

    setVideoUrl('');
    setItemDescription('');
  };

  const handleLinkSubmit = () => {
    if (!linkUrl.trim() || !linkTitle.trim()) return;

    onAddItem({
      type: 'link',
      title: linkTitle,
      description: itemDescription,
      url: linkUrl
    });

    setLinkUrl('');
    setLinkTitle('');
    setItemDescription('');
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFile = (file: File) => {
    const fileUrl = URL.createObjectURL(file);
    
    onAddItem({
      type: 'document',
      title: file.name,
      description: itemDescription,
      fileUrl,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type
    });

    setItemDescription('');
  };

  // Manipular upload de arquivos
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Formulário simples para criar aulas
  const handleLessonSubmit = () => {
    if (!lessonTitle.trim()) return;

    // Criar lista de materiais incluindo arquivos
    let materialsContent = lessonMaterials;
    if (uploadedFiles.length > 0) {
      const filesList = uploadedFiles.map(file => `- Arquivo: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`).join('\n');
      materialsContent = materialsContent ? `${materialsContent}\n\nArquivos anexados:\n${filesList}` : `Arquivos anexados:\n${filesList}`;
    }

    onAddItem({
      type: 'document',
      title: lessonTitle,
      description: lessonDescription || undefined,
      content: materialsContent || undefined,
      url: lessonMaterials.includes('http') ? lessonMaterials : undefined
    });

    // Limpar formulário
    setLessonTitle('');
    setLessonDescription('');
    setLessonMaterials('');
    setUploadedFiles([]);
  };

  if (showAsForm) {
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Título da Aula *
          </label>
          <input
            type="text"
            value={lessonTitle}
            onChange={(e) => setLessonTitle(e.target.value)}
            placeholder="Ex: #1 Introdução à Contabilidade"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descrição da Aula
          </label>
          <textarea
            value={lessonDescription}
            onChange={(e) => setLessonDescription(e.target.value)}
            placeholder="Descreva o conteúdo da aula, objetivos de aprendizagem, etc."
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Materiais e Links (opcional)
          </label>
          
          {/* Upload de Arquivos */}
          <div className="mb-3">
            <div className="flex items-center gap-2 mb-2">
              <input
                type="file"
                id="file-upload"
                multiple
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.gif,.mp4,.avi,.mov"
                onChange={handleFileUpload}
                className="hidden"
              />
              <label
                htmlFor="file-upload"
                className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 cursor-pointer transition-colors flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Adicionar Arquivos
              </label>
              <span className="text-sm text-gray-500">PDF, DOC, XLS, PPT, imagens, vídeos</span>
            </div>
            
            {/* Lista de arquivos adicionados */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-2 mb-3">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded border">
                    <div className="flex items-center gap-2">
                      <File className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-medium">{file.name}</span>
                      <span className="text-xs text-gray-500">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Campo de texto para links e observações */}
          <textarea
            value={lessonMaterials}
            onChange={(e) => setLessonMaterials(e.target.value)}
            placeholder="Links para vídeos, observações sobre os materiais, etc.
Ex:
- Vídeo: https://youtube.com/watch?v=abc123
- Site de referência: https://crc.org.br
- Observações: Ler capítulos 1-3 antes da próxima aula"
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <button
          onClick={handleLessonSubmit}
          disabled={!lessonTitle.trim()}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Adicionar Aula
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Tabs para diferentes tipos de mídia */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('video')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'video'
              ? 'border-red-500 text-red-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <div className="flex items-center gap-2">
            <Video className="w-4 h-4" />
            <span>Vídeo</span>
          </div>
        </button>
        <button
          onClick={() => setActiveTab('document')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'document'
              ? 'border-green-500 text-green-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <div className="flex items-center gap-2">
            <File className="w-4 h-4" />
            <span>Documento</span>
          </div>
        </button>
        <button
          onClick={() => setActiveTab('link')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'link'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <div className="flex items-center gap-2">
            <Link className="w-4 h-4" />
            <span>Link</span>
          </div>
        </button>
      </div>

      <div className="pt-4">
        {/* Descrição comum */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descrição (opcional)
          </label>
          <textarea
            value={itemDescription}
            onChange={(e) => setItemDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Adicione uma descrição para este item..."
            rows={2}
          />
        </div>

        {activeTab === 'video' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL do Vídeo
              </label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://www.youtube.com/watch?v=..."
              />
              <p className="text-xs text-gray-500 mt-1">
                Suporta URLs do YouTube, Vimeo e outros
              </p>
            </div>
            <button
              onClick={handleVideoSubmit}
              disabled={!videoUrl.trim()}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 transition-colors"
            >
              Adicionar Vídeo
            </button>
          </div>
        )}

        {activeTab === 'document' && (
          <div
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              dragActive
                ? 'border-blue-400 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-4" />
            <p className="text-sm text-gray-600 mb-2">
              Arraste arquivos aqui ou clique para selecionar
            </p>
            <input
              type="file"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              className="hidden"
              id="file-upload"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.rar"
            />
            <label
              htmlFor="file-upload"
              className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 cursor-pointer transition-colors"
            >
              Selecionar Arquivo
            </label>
            <p className="text-xs text-gray-400 mt-2">
              PDF, DOC, XLS, PPT, TXT, ZIP até 50MB
            </p>
          </div>
        )}

        {activeTab === 'link' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título do Link *
              </label>
              <input
                type="text"
                value={linkTitle}
                onChange={(e) => setLinkTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nome do site ou recurso"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL *
              </label>
              <input
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://..."
                required
              />
            </div>
            <button
              onClick={handleLinkSubmit}
              disabled={!linkUrl.trim() || !linkTitle.trim()}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 transition-colors"
            >
              Adicionar Link
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaUpload;
