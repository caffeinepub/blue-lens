import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Droplet, AlertTriangle, HelpCircle } from 'lucide-react';
import type { Region } from '@/backend';

interface SuggestedPromptsProps {
  onPromptSelect: (prompt: string) => void;
  regions: Region[];
}

export default function SuggestedPrompts({ onPromptSelect, regions }: SuggestedPromptsProps) {
  // Use actual region name if available
  const exampleRegion = regions.length > 0 ? regions[0].name : 'my area';
  
  const prompts = [
    {
      icon: Droplet,
      text: 'Is my tap water safe today?',
      color: 'text-primary',
    },
    {
      icon: AlertTriangle,
      text: `Any violations in ${exampleRegion}?`,
      color: 'text-warning',
    },
    {
      icon: HelpCircle,
      text: 'What does E. coli contamination mean?',
      color: 'text-accent',
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {prompts.map((prompt, index) => (
        <Card
          key={index}
          className="cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => onPromptSelect(prompt.text)}
        >
          <CardContent className="pt-6 text-center">
            <prompt.icon className={`w-10 h-10 mx-auto mb-3 ${prompt.color}`} />
            <p className="font-medium text-sm">{prompt.text}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
