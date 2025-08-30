import { useState } from 'react';
import { FileUploadZone } from '@/components/FileUploadZone';
import { TextInputSection } from '@/components/TextInputSection';
import { ApiKeySection } from '@/components/ApiKeySection';
import { GenerateSection } from '@/components/GenerateSection';
import { Presentation, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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

  const canGenerate = templateFile && contentText.trim() && apiKey.trim();

  const handleGenerate = async () => {
    if (!canGenerate) return;
    
    setIsGenerating(true);
    setProgress(0);
    setError(undefined);
    setDownloadUrl(undefined);

    try {
      // Simulate progress for demo
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 95) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + Math.random() * 10;
        });
      }, 500);

      // This would be replaced with actual API call
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      clearInterval(progressInterval);
      setProgress(100);
      
      // Simulate successful generation
      setDownloadUrl('#');
      
      toast({
        title: "Presentation Generated!",
        description: "Your PowerPoint presentation is ready for download.",
      });
      
    } catch (err) {
      setError('Failed to generate presentation. Please try again.');
      toast({
        title: "Generation Failed",
        description: "There was an error generating your presentation.",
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