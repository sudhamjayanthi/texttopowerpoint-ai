import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Wand2, Download, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface GenerateSectionProps {
  canGenerate: boolean;
  onGenerate: () => void;
  isGenerating: boolean;
  progress: number;
  error?: string;
  downloadUrl?: string;
}

export const GenerateSection = ({
  canGenerate,
  onGenerate,
  isGenerating,
  progress,
  error,
  downloadUrl
}: GenerateSectionProps) => {
  const getStatusBadge = () => {
    if (error) {
      return <Badge variant="destructive" className="gap-1">
        <AlertCircle className="h-3 w-3" />
        Error
      </Badge>;
    }
    
    if (downloadUrl) {
      return <Badge variant="secondary" className="gap-1 bg-success/20 text-success">
        <CheckCircle2 className="h-3 w-3" />
        Ready
      </Badge>;
    }
    
    if (isGenerating) {
      return <Badge variant="secondary" className="gap-1">
        <Loader2 className="h-3 w-3 animate-spin" />
        Generating
      </Badge>;
    }
    
    return <Badge variant="outline">Waiting</Badge>;
  };

  const getProgressText = () => {
    if (progress === 0) return "Preparing...";
    if (progress < 30) return "Processing content...";
    if (progress < 60) return "Generating slides...";
    if (progress < 90) return "Creating presentation...";
    return "Finalizing...";
  };

  return (
    <Card className="glass-card p-6 space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Generate Presentation</h3>
          {getStatusBadge()}
        </div>
        <p className="text-sm text-muted-foreground">
          Transform your content into a professional PowerPoint presentation.
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isGenerating && (
        <div className="space-y-3">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground text-center">
            {getProgressText()}
          </p>
        </div>
      )}

      <div className="flex gap-3">
        <Button
          onClick={onGenerate}
          disabled={!canGenerate || isGenerating}
          variant="hero"
          size="lg"
          className="flex-1"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="h-4 w-4" />
              Generate Presentation
            </>
          )}
        </Button>

        {downloadUrl && (
          <Button
            asChild
            variant="success"
            size="lg"
            className="glow-hover"
          >
            <a href={downloadUrl} download="presentation.pptx">
              <Download className="h-4 w-4" />
              Download
            </a>
          </Button>
        )}
      </div>

      {!canGenerate && !isGenerating && (
        <div className="text-sm text-muted-foreground space-y-1">
          <p className="font-medium">Required to generate:</p>
          <ul className="space-y-1 ml-4">
            <li>• PowerPoint template file</li>
            <li>• Content text (minimum 10 characters)</li>
            <li>• Valid API key</li>
          </ul>
        </div>
      )}
    </Card>
  );
};