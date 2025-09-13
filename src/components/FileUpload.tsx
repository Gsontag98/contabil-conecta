import React, { useState, useRef } from 'react';
import { Upload, X, FileText, Image, Video, File } from 'lucide-react';
import { Attachment } from '../contexts/DataContext';

interface FileUploadProps {
  onFilesChange: (files: Attachment[]) => void;
  maxFiles?: number;
  maxSizePerFile?: number; // em MB
  acceptedTypes?: string[];
  showPreview?: boolean;
}

export default function FileUpload({ 
  onFilesChange, 
  maxFiles = 5, 
  maxSizePerFile = 10,
  acceptedTypes = ['image/*', 'video/*', '.pdf', '.doc', '.docx', '.txt'],
  showPreview = true 
}: FileUploadProps) {
  const [files, setFiles] = useState<Attachment[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getFileType = (mimeType: string): 'image' | 'video' | 'document' => {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('video/')) return 'video';
    return 'document';
  };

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

  const processFiles = async (fileList: FileList) => {
    const newFiles: Attachment[] = [];
    
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      
      // Verificar número máximo de arquivos
      if (files.length + newFiles.length >= maxFiles) {
        alert(`Máximo de ${maxFiles} arquivos permitidos.`);
        break;
      }

      // Verificar tamanho do arquivo
      if (file.size > maxSizePerFile * 1024 * 1024) {
        alert(`${file.name} é muito grande. Máximo ${maxSizePerFile}MB por arquivo.`);
        continue;
      }

      // Converter arquivo para base64
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      });

      const attachment: Attachment = {
        id: Date.now().toString() + i,
        name: file.name,
        type: getFileType(file.type),
        url: base64,
        size: file.size,
        mimeType: file.type
      };

      newFiles.push(attachment);
    }

    const updatedFiles = [...files, ...newFiles];
    setFiles(updatedFiles);
    onFilesChange(updatedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const removeFile = (fileId: string) => {
    const updatedFiles = files.filter(f => f.id !== fileId);
    setFiles(updatedFiles);
    onFilesChange(updatedFiles);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      {/* Área de Upload */}
      <div
        className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
          isDragging 
            ? 'border-blue-400 bg-blue-500/10' 
            : 'border-gray-600 hover:border-gray-500 glass-card'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={openFileDialog}
      >
        <Upload className={`h-8 w-8 mx-auto mb-3 ${isDragging ? 'text-blue-400' : 'text-gray-400'}`} />
        <p className="text-white mb-2">
          {isDragging ? 'Solte os arquivos aqui' : 'Clique ou arraste arquivos aqui'}
        </p>
        <p className="text-xs text-gray-400">
          Imagens, vídeos, PDF, DOC. Máximo {maxSizePerFile}MB por arquivo
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {files.length}/{maxFiles} arquivos
        </p>
      </div>

      {/* Input file oculto */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedTypes.join(',')}
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Lista de arquivos */}
      {showPreview && files.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-white">Arquivos Anexados:</h4>
          <div className="space-y-2">
            {files.map((file) => {
              const IconComponent = getFileIcon(file.type);
              return (
                <div key={file.id} className="flex items-center space-x-3 glass-card rounded-lg p-3">
                  <div className="flex-shrink-0">
                    {file.type === 'image' ? (
                      <img 
                        src={file.url} 
                        alt={file.name}
                        className="w-10 h-10 object-cover rounded"
                      />
                    ) : (
                      <div className="w-10 h-10 glass rounded flex items-center justify-center">
                        <IconComponent className="h-5 w-5 text-gray-400" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{file.name}</p>
                    <p className="text-xs text-gray-400">{formatFileSize(file.size)}</p>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(file.id);
                    }}
                    className="flex-shrink-0 p-1 hover:bg-red-500/20 rounded text-red-400 hover:text-red-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
