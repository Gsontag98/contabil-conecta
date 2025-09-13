import React, { useState } from 'react';
import { Download, Eye, FileText, Image, Video, File, X } from 'lucide-react';
import { Attachment } from '../contexts/DataContext';

interface AttachmentViewerProps {
  attachments: Attachment[];
  showDownload?: boolean;
  compact?: boolean;
}

export default function AttachmentViewer({ attachments, showDownload = true, compact = false }: AttachmentViewerProps) {
  const [previewFile, setPreviewFile] = useState<Attachment | null>(null);

  if (!attachments || attachments.length === 0) return null;

  const getFileIcon = (type: 'image' | 'video' | 'document') => {
    switch (type) {
      case 'image': return Image;
      case 'video': return Video;
      case 'document': return FileText;
      default: return File;
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handlePreview = (file: Attachment) => {
    if (file.type === 'image' || file.type === 'video') {
      setPreviewFile(file);
    } else {
      // Para documentos, tentamos abrir em nova aba
      const link = document.createElement('a');
      link.href = file.url;
      link.target = '_blank';
      link.download = file.name;
      link.click();
    }
  };

  const handleDownload = (file: Attachment) => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    link.click();
  };

  if (compact) {
    return (
      <>
        <div className="flex flex-wrap gap-2 mt-3">
          {attachments.map((file) => {
            const IconComponent = getFileIcon(file.type);
            return (
              <button
                key={file.id}
                onClick={() => handlePreview(file)}
                className="flex items-center space-x-2 px-3 py-2 glass rounded-lg hover:glass-card transition-all text-sm"
              >
                {file.type === 'image' ? (
                  <img 
                    src={file.url} 
                    alt={file.name}
                    className="w-5 h-5 object-cover rounded"
                  />
                ) : (
                  <IconComponent className="h-4 w-4 text-gray-400" />
                )}
                <span className="text-white truncate max-w-24">{file.name}</span>
              </button>
            );
          })}
        </div>

        {/* Modal de Preview */}
        {previewFile && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="relative max-w-4xl max-h-[90vh] w-full">
              <button
                onClick={() => setPreviewFile(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              
              {previewFile.type === 'image' ? (
                <img 
                  src={previewFile.url} 
                  alt={previewFile.name}
                  className="max-w-full max-h-full object-contain mx-auto rounded-lg"
                />
              ) : previewFile.type === 'video' ? (
                <video 
                  src={previewFile.url} 
                  controls
                  className="max-w-full max-h-full mx-auto rounded-lg"
                >
                  Seu navegador não suporta reprodução de vídeo.
                </video>
              ) : null}
              
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 rounded-lg p-3">
                <p className="text-white font-medium">{previewFile.name}</p>
                <p className="text-gray-300 text-sm">{formatFileSize(previewFile.size)}</p>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-white">Anexos ({attachments.length})</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {attachments.map((file) => {
            const IconComponent = getFileIcon(file.type);
            return (
              <div key={file.id} className="glass-card rounded-lg p-4 hover:glass transition-all">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {file.type === 'image' ? (
                      <img 
                        src={file.url} 
                        alt={file.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                    ) : (
                      <div className="w-12 h-12 glass rounded flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{file.name}</p>
                    <p className="text-xs text-gray-400">{formatFileSize(file.size)}</p>
                    
                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() => handlePreview(file)}
                        className="flex items-center space-x-1 px-2 py-1 text-xs glass rounded hover:glass-card transition-all text-blue-400"
                      >
                        <Eye className="h-3 w-3" />
                        <span>Visualizar</span>
                      </button>
                      
                      {showDownload && (
                        <button
                          onClick={() => handleDownload(file)}
                          className="flex items-center space-x-1 px-2 py-1 text-xs glass rounded hover:glass-card transition-all text-green-400"
                        >
                          <Download className="h-3 w-3" />
                          <span>Download</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal de Preview */}
      {previewFile && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <button
              onClick={() => setPreviewFile(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            
            {previewFile.type === 'image' ? (
              <img 
                src={previewFile.url} 
                alt={previewFile.name}
                className="max-w-full max-h-full object-contain mx-auto rounded-lg"
              />
            ) : previewFile.type === 'video' ? (
              <video 
                src={previewFile.url} 
                controls
                className="max-w-full max-h-full mx-auto rounded-lg"
              >
                Seu navegador não suporta reprodução de vídeo.
              </video>
            ) : null}
            
            <div className="absolute bottom-4 left-4 right-4 bg-black/70 rounded-lg p-3">
              <p className="text-white font-medium">{previewFile.name}</p>
              <p className="text-gray-300 text-sm">{formatFileSize(previewFile.size)}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
