
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Sparkles, Loader2 } from 'lucide-react';
import type { Message } from '@/lib/data';
import { getSummary } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

interface SummarizeDialogProps {
  messages: Message[];
  sharedKey: string;
}

export function SummarizeDialog({ messages, sharedKey }: SummarizeDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    setIsLoading(true);
    setSummary('');
    const result = await getSummary(messages, sharedKey);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Summarization Failed',
        description: result.error,
      });
      setIsOpen(false);
    } else if (result.summary) {
      setSummary(result.summary);
    }
    setIsLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" onClick={handleSummarize}>
          <Sparkles className="size-4" />
          <span className="sr-only">Summarize Conversation</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Conversation Summary</DialogTitle>
          <DialogDescription>
            An AI-powered summary of your conversation.
          </DialogDescription>
        </DialogHeader>
        {isLoading ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="text-sm text-foreground">{summary}</div>
        )}
      </DialogContent>
    </Dialog>
  );
}
