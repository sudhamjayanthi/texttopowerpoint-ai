import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { FileText, Lightbulb } from 'lucide-react';

interface TextInputSectionProps {
  text: string;
  guidance: string;
  onTextChange: (text: string) => void;
  onGuidanceChange: (guidance: string) => void;
}

export const TextInputSection = ({
  text,
  guidance,
  onTextChange,
  onGuidanceChange
}: TextInputSectionProps) => {
  const [wordCount, setWordCount] = useState(0);

  const handleTextChange = (value: string) => {
    onTextChange(value);
    setWordCount(value.trim().split(/\s+/).filter(word => word.length > 0).length);
  };

  return (
    <Card className="glass-card p-6 space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <Label htmlFor="text-input" className="text-lg font-semibold">
            Your Content
          </Label>
        </div>
        <p className="text-sm text-muted-foreground">
          Paste your text, markdown, or prose here. The AI will intelligently break it into slides.
        </p>
      </div>

      <div className="space-y-4">
        <Textarea
          id="text-input"
          placeholder="Paste your content here... 

You can include:
• Plain text paragraphs
• Markdown formatting
• Bullet points
• Headers and sections

The AI will automatically structure this into presentation slides with appropriate layouts."
          value={text}
          onChange={(e) => handleTextChange(e.target.value)}
          className="min-h-[300px] bg-muted/20 border-muted-foreground/20 focus:border-primary/50 resize-none"
        />
        
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <span>{wordCount} words</span>
          <span>~{Math.ceil(wordCount / 150)} estimated slides</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-warning" />
          <Label htmlFor="guidance-input" className="font-medium">
            Guidance (Optional)
          </Label>
        </div>
        <Input
          id="guidance-input"
          placeholder="e.g., 'Create an investor pitch deck' or 'Academic research presentation'"
          value={guidance}
          onChange={(e) => onGuidanceChange(e.target.value)}
          className="bg-muted/20 border-muted-foreground/20 focus:border-primary/50"
        />
        <p className="text-xs text-muted-foreground">
          Provide context about your presentation style or use case for better AI structuring.
        </p>
      </div>
    </Card>
  );
};