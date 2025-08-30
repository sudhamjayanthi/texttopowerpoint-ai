import { useState, useEffect } from 'react';
import { FileUploadZone } from '@/components/FileUploadZone';
import { TextInputSection } from '@/components/TextInputSection';
import { ApiKeySection } from '@/components/ApiKeySection';
import { GenerateSection } from '@/components/GenerateSection';
import { Presentation, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generatePowerPoint, processContentToSlides } from '@/lib/pptxGenerator';

const Index = () => {
  const { toast } = useToast();
  const [templateFile, setTemplateFile] = useState<File | null>(null);
  const [contentText, setContentText] = useState('');
  const [guidance, setGuidance] = useState('');
  const [provider, setProvider] = useState('openai');
  const [apiKey, setApiKey] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string>();
  const [downloadUrl, setDownloadUrl] = useState<string>();

  const canGenerate = templateFile && contentText.trim().length > 10 && apiKey.trim();

  // Cleanup blob URL when component unmounts
  useEffect(() => {
    return () => {
      if (downloadUrl && downloadUrl.startsWith('blob:')) {
        URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  const handleGenerate = async () => {
    if (!canGenerate) return;
    
    setIsGenerating(true);
    setProgress(0);
    setError(undefined);
    
    // Cleanup previous blob URL
    if (downloadUrl && downloadUrl.startsWith('blob:')) {
      URL.revokeObjectURL(downloadUrl);
    }
    setDownloadUrl(undefined);

    try {
      // Update progress
      setProgress(20);
      
      // Process content into slides
      const presentationData = processContentToSlides(contentText, guidance);
      setProgress(40);
      
      // Generate PowerPoint
      const pptxBlob = await generatePowerPoint(presentationData, templateFile);
      setProgress(80);
      
      // Create download URL
      const url = URL.createObjectURL(pptxBlob);
      setDownloadUrl(url);
      setProgress(100);
      
      toast({
        title: "Presentation Generated!",
        description: "Your PowerPoint presentation is ready for download.",
      });
      
    } catch (err) {
      console.error('PowerPoint generation error:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate presentation. Please try again.';
      setError(errorMessage);
      toast({
        title: "Generation Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 py-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text">
            PowerPoint AI Generator
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Transform your text into professional PowerPoint presentations using AI. 
            Upload your template, paste your content, and let AI create beautiful slides.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Template Upload */}
            <FileUploadZone
              title="Upload PowerPoint Template"
              description="Upload a .pptx or .potx file to use as your design template. The AI will inherit all styles, layouts, and assets."
              acceptedTypes=".pptx,.potx"
              icon={Presentation}
              onFileSelect={setTemplateFile}
              uploadedFile={templateFile}
            />

            {/* API Configuration */}
            <ApiKeySection
              provider={provider}
              apiKey={apiKey}
              onProviderChange={setProvider}
              onApiKeyChange={setApiKey}
            />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Text Input */}
            <TextInputSection
              text={contentText}
              guidance={guidance}
              onTextChange={setContentText}
              onGuidanceChange={setGuidance}
            />

            {/* Generate Section */}
            <GenerateSection
              canGenerate={!!canGenerate}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              progress={progress}
              error={error}
              downloadUrl={downloadUrl}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            Your API keys are never stored. All processing happens securely in your browser session.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;