
'use client';
import type { Conversation, User } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { cn, formatWalletAddress } from '@/lib/utils';
import { decrypt } from '@/lib/crypto';

interface ConversationListProps {
  conversations: Conversation[];
  selectedConversationId: string | null;
  onSelectConversation: (conversationId: string) => void;
  currentUser: User;
}

export function ConversationList({
  conversations,
  selectedConversationId,
  onSelectConversation,
  currentUser,
}: ConversationListProps) {
  return (
    <div className="flex flex-col gap-1">
      {conversations.map((convo) => {
        const contact = convo.participants.find(
          (p) => p.id !== currentUser.id
        )!;
        const lastMessage = convo.messages[convo.messages.length - 1];
        const lastMessageContent = lastMessage
          ? decrypt(lastMessage.content, convo.sharedKey)
          : 'No messages yet';

        return (
          <Button
            key={convo.id}
            variant="ghost"
            className={cn(
              'h-auto w-full justify-start gap-3 p-2 text-left',
              selectedConversationId === convo.id && 'bg-sidebar-accent'
            )}
            onClick={() => onSelectConversation(convo.id)}
          >
            <Avatar>
              <AvatarImage src={contact.avatar} alt={contact.name} />
              <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="truncate font-semibold">{contact.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {lastMessageContent}
              </p>
            </div>
          </Button>
        );
      })}
    </div>
  );
}
