import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';
import SuggestedPrompts from '@/components/assistant/SuggestedPrompts';
import ChatPanel from '@/components/assistant/ChatPanel';
import { useRegions } from '@/queries/regions';
import { useWaterQualityScores } from '@/queries/waterQuality';
import { useAllViolations } from '@/queries/violations';
import { QueryState } from '@/components/state/QueryState';

export default function AssistantPage() {
  const regions = useRegions();
  const scores = useWaterQualityScores();
  const violations = useAllViolations();

  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);

  const handlePromptSelect = (prompt: string) => {
    setMessages((prev) => [...prev, { role: 'user', content: prompt }]);
  };

  const isLoading = regions.isLoading || scores.isLoading || violations.isLoading;
  const error = regions.error || scores.error || violations.error;

  return (
    <div className="container py-8 px-4 max-w-4xl">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <MessageSquare className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-2">AI Water Quality Assistant</h1>
        <p className="text-xl text-primary font-semibold mb-2">
          Just ask a question and get instant answers from the AI
        </p>
        <p className="text-muted-foreground">
          Get clear, simple answers about water safety, violations, and what they mean for you
        </p>
      </div>

      <QueryState
        isLoading={isLoading}
        error={error as Error | null}
        isEmpty={false}
        onRetry={() => {
          regions.refetch();
          scores.refetch();
          violations.refetch();
        }}
      >
        <div className="space-y-6">
          {/* Suggested Prompts */}
          {messages.length === 0 && (
            <SuggestedPrompts 
              onPromptSelect={handlePromptSelect}
              regions={regions.data || []}
            />
          )}

          {/* Chat Panel */}
          <Card>
            <CardHeader>
              <CardTitle>Ask About Water Quality</CardTitle>
            </CardHeader>
            <CardContent>
              <ChatPanel
                messages={messages}
                onMessagesChange={setMessages}
                regions={regions.data || []}
                scores={scores.data || []}
                violations={violations.data || []}
                isDataLoading={isLoading}
              />
            </CardContent>
          </Card>
        </div>
      </QueryState>
    </div>
  );
}
