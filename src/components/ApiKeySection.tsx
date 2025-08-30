import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Key, Shield, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ApiKeySectionProps {
  provider: string;
  apiKey: string;
  onProviderChange: (provider: string) => void;
  onApiKeyChange: (apiKey: string) => void;
}

export const ApiKeySection = ({
  provider,
  apiKey,
  onProviderChange,
  onApiKeyChange
}: ApiKeySectionProps) => {
  const [showKey, setShowKey] = useState(false);

  const providers = [
    { value: 'openai', label: 'OpenAI (GPT-4)', placeholder: 'sk-...' },
    { value: 'anthropic', label: 'Anthropic (Claude)', placeholder: 'sk-ant-api...' },
    { value: 'google', label: 'Google (Gemini)', placeholder: 'AIza...' }
  ];

  const selectedProvider = providers.find(p => p.value === provider);

  return (
    <Card className="glass-card p-6 space-y-4">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Key className="h-5 w-5 text-primary" />
          <Label className="text-lg font-semibold">LLM API Configuration</Label>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Shield className="h-4 w-4 text-success" />
          <span>Your API key is never stored or logged - used only for this session</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="provider-select">AI Provider</Label>
          <Select value={provider} onValueChange={onProviderChange}>
            <SelectTrigger className="bg-muted/20 border-muted-foreground/20">
              <SelectValue placeholder="Select AI provider" />
            </SelectTrigger>
            <SelectContent>
              {providers.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="api-key-input">API Key</Label>
          <div className="relative">
            <Input
              id="api-key-input"
              type={showKey ? 'text' : 'password'}
              placeholder={selectedProvider?.placeholder || 'Enter your API key'}
              value={apiKey}
              onChange={(e) => onApiKeyChange(e.target.value)}
              className="bg-muted/20 border-muted-foreground/20 focus:border-primary/50 pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowKey(!showKey)}
            >
              {showKey ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="text-xs text-muted-foreground space-y-1">
        <p>• Get OpenAI API key: <span className="text-primary">platform.openai.com</span></p>
        <p>• Get Anthropic API key: <span className="text-primary">console.anthropic.com</span></p>
        <p>• Get Google API key: <span className="text-primary">ai.google.dev</span></p>
      </div>
    </Card>
  );
};