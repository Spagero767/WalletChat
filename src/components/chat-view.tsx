
'use client';

import type { Conversation, Message, User } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { formatWalletAddress } from '@/lib/utils';
import { Button } from './ui/button';
import { Send } from 'lucide-react';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { decrypt } from '@/lib/crypto';
import { format } from 'date-fns';
import { SummarizeDialog } from './summarize-dialog';

interface ChatViewProps {
  conversation: Conversation;
  currentUser: User;
  onSendMessage: (content: string) => void;
}

export function ChatView({
  conversation,
  currentUser,
  onSendMessage,
}: ChatViewProps) {
  const [message, setMessage] = useState('');
  const contact = conversation.participants.find((p) => p.id !== currentUser.id)!;
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation.messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex shrink-0 items-center gap-4 border-b bg-card p-4">
        <Avatar>
          <AvatarImage src={contact.avatar} alt={contact.name} />
          <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h2 className="font-semibold">{contact.name}</h2>
          <p className="text-sm text-muted-foreground">
            {formatWalletAddress(contact.id)}
          </p>
        </div>
        <SummarizeDialog
          messages={conversation.messages}
          sharedKey={conversation.sharedKey}
        />
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex flex-col gap-4">
          {conversation.messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isCurrentUser={msg.sender === currentUser.id}
              sharedKey={conversation.sharedKey}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <footer className="shrink-0 border-t bg-card p-4">
        <form onSubmit={handleSend} className="relative">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your encrypted message..."
            className="pr-20"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend(e);
              }
            }}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute bottom-2 right-2"
            disabled={!message.trim()}
          >
            <Send className="size-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </footer>
    </div>
  );
}

function MessageBubble({
  message,
  isCurrentUser,
  sharedKey,
}: {
  message: Message;
  isCurrentUser: boolean;
  sharedKey: string;
}) {
  const [isDecrypted, setIsDecrypted] = useState(false);

  const decryptedContent = decrypt(message.content, sharedKey);

  return (
    <div
      className={cn(
        'flex max-w-[75%] items-end gap-2',
        isCurrentUser ? 'self-end flex-row-reverse' : 'self-start'
      )}
    >
      <Card
        className={cn(
          'rounded-2xl p-3',
          isCurrentUser
            ? 'rounded-br-none bg-primary text-primary-foreground'
            : 'rounded-bl-none bg-secondary text-secondary-foreground'
        )}
      >
        <CardContent
          className="p-0 text-sm"
          onClick={() => setIsDecrypted(!isDecrypted)}
        >
          <p className="cursor-pointer">
            {isDecrypted ? decryptedContent : message.content}
          </p>
        </CardContent>
      </Card>
      <span className="text-xs text-muted-foreground">
        {format(new Date(message.timestamp), 'h:mm a')}
      </span>
    </div>
  );
}
