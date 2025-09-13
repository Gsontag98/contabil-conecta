import React from 'react';
import { X, Download, Eye } from 'lucide-react';

interface MediaPlayerProps {
  item: {
    id: string;
    type: 'video' | 'document' | 'link' | 'post';
    title: string;
    url?: string;
    fileUrl?: string;
    fileName?: string;
    fileSize?: number;
    fileType?: string;
    thumbnail?: string;
  };
  isOpen: boolean;
  onClose: () => void;
  canAccess: boolean;
}

const MediaPlayer: React.FC<MediaPlayerProps> = ({ item, isOpen, onClose, canAccess }) => {

  if (!isOpen) return null;

  const isImage = item.fileType?.startsWith('image/') || item.type === 'link' && item.url?.match(/\.(jpg|jpeg|png|gif|webp)$/i);
  const isVideo = item.fileType?.startsWith('video/') || item.type === 'video';
  const isYouTube = item.url?.includes('youtube.com') || item.url?.includes('youtu.be');
  const isDocument = item.type === 'document' && !isImage && !isVideo;

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleDownload = () => {
    if (item.fileUrl) {
      const link = document.createElement('a');
      link.href = item.fileUrl;
      link.download = item.fileName || 'arquivo';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (item.url) {
      window.open(item.url, '_blank');
    }
  };

  const getYouTubeEmbedUrl = (url: string) => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=0&rel=0`;
    }
    return url;
  };

  if (!canAccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
          <div className="text-gray-400 mb-4">
            🔒
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Conteúdo Privado</h3>
          <p className="text-gray-600 mb-4">
            Este conteúdo é privado. Apenas seguidores do autor podem visualizá-lo.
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
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
      <div className="relative w-full h-full max-w-6xl max-h-[90vh] flex items-center justify-center">
        {/* Header com título e controles */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <div className="text-white">
            <h3 className="font-semibold text-lg">{item.title}</h3>
            {item.fileName && (
              <p className="text-sm text-gray-300">
                {item.fileName} {item.fileSize && `(${formatFileSize(item.fileSize)})`}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {isDocument && (
              <button
                onClick={handleDownload}
                className="p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70 transition-all"
                title="Download"
              >
                <Download className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70 transition-all"
              title="Fechar"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="w-full h-full flex items-center justify-center">
          {isImage && (
            <div className="relative max-w-full max-h-full">
              <img
                src={item.fileUrl || item.url}
                alt={item.title}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                onError={(e) => {
                  e.currentTarget.src = '/placeholder-image.jpg';
                }}
              />
            </div>
          )}

          {isVideo && !isYouTube && (
            <div className="relative max-w-full max-h-full">
              <video
                src={item.fileUrl || item.url}
                className="max-w-full max-h-full rounded-lg shadow-2xl"
                controls
                playsInline
              >
                Seu navegador não suporta o elemento de vídeo.
              </video>
            </div>
          )}

          {isYouTube && item.url && (
            <div className="relative w-full max-w-4xl aspect-video">
              <iframe
                src={getYouTubeEmbedUrl(item.url)}
                className="w-full h-full rounded-lg shadow-2xl"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={item.title}
              />
            </div>
          )}

          {isDocument && (
            <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
              <div className="text-gray-400 mb-4 text-6xl">
                📄
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              {item.fileName && (
                <p className="text-gray-600 mb-2">{item.fileName}</p>
              )}
              {item.fileSize && (
                <p className="text-sm text-gray-500 mb-4">{formatFileSize(item.fileSize)}</p>
              )}
              
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
                
                {item.fileType?.includes('pdf') && (
                  <button
                    onClick={() => window.open(item.fileUrl || item.url, '_blank')}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    Visualizar
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Instruções de navegação */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black bg-opacity-50 px-3 py-1 rounded">
          Pressione ESC para fechar
        </div>
      </div>
    </div>
  );
};

export default MediaPlayer;
