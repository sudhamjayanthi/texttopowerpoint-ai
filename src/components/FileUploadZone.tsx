import { useState, useCallback } from 'react';
import { Upload, FileText, CheckCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FileUploadZoneProps {
  title: string;
  description: string;
  acceptedTypes: string;
  icon: React.ComponentType<{ className?: string }>;
  onFileSelect: (file: File) => void;
  uploadedFile?: File | null;
  className?: string;
}

export const FileUploadZone = ({
  title,
  description,
  acceptedTypes,
  icon: Icon,
  onFileSelect,
  uploadedFile,
  className
}: FileUploadZoneProps) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFileSelect(files[0]);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFileSelect(files[0]);
    }
  }, [onFileSelect]);

  const removeFile = useCallback(() => {
    onFileSelect(null as any);
  }, [onFileSelect]);

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "upload-zone p-8 text-center cursor-pointer min-h-[200px] flex flex-col items-center justify-center",
          isDragOver && "dragover",
          uploadedFile && "border-success"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !uploadedFile && document.getElementById(`file-input-${title}`)?.click()}
      >
        <input
          id={`file-input-${title}`}
          type="file"
          accept={acceptedTypes}
          onChange={handleFileInput}
          className="hidden"
        />
        
        {uploadedFile ? (
          <div className="space-y-4">
            <CheckCircle className="h-12 w-12 text-success mx-auto" />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">{uploadedFile.name}</h3>
              <p className="text-sm text-muted-foreground">
                {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                removeFile();
              }}
              variant="outline"
              size="sm"
              className="glass-button"
            >
              <X className="h-4 w-4 mr-2" />
              Remove
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Icon className="h-12 w-12 text-muted-foreground mx-auto" />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">{description}</p>
              <p className="text-xs text-muted-foreground">{acceptedTypes}</p>
            </div>
            <Button variant="outline" className="glass-button glow-hover">
              <Upload className="h-4 w-4 mr-2" />
              Choose File
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};