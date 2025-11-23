
'use client';

import type { Conversation, User, Message } from '@/lib/data';
import { useState } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from './icons';
import { ConversationList } from './conversation-list';
import { ChatView } from './chat-view';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { formatWalletAddress } from '@/lib/utils';
import { encrypt } from '@/lib/crypto';

type ChatContainerProps = {
  initialConversations: Conversation[];
  currentUser: User;
};

export function ChatContainer({
  initialConversations,
  currentUser,
}: ChatContainerProps) {
  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations);
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);

  const selectedConversation = conversations.find(
    (c) => c.id === selectedConversationId
  );

  const handleSelectConversation = (conversationId: string) => {
    setSelectedConversationId(conversationId);
  };

  const handleSendMessage = (content: string) => {
    if (!selectedConversation) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: currentUser.id,
      content: encrypt(content, selectedConversation.sharedKey),
      timestamp: Date.now(),
    };

    const updatedConversations = conversations.map((convo) => {
      if (convo.id === selectedConversation.id) {
        return {
          ...convo,
          messages: [...convo.messages, newMessage],
        };
      }
      return convo;
    });

    setConversations(updatedConversations);
  };

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="size-8" />
            <h1 className="text-lg font-semibold">WalletChat</h1>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <ConversationList
            conversations={conversations}
            selectedConversationId={selectedConversationId}
            onSelectConversation={handleSelectConversation}
            currentUser={currentUser}
          />
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-3 p-2">
            <Avatar className="size-8">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>
                {currentUser.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{currentUser.name}</span>
              <span className="text-xs text-muted-foreground">
                {formatWalletAddress(currentUser.id)}
              </span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        {selectedConversation ? (
          <ChatView
            key={selectedConversation.id}
            conversation={selectedConversation}
            currentUser={currentUser}
            onSendMessage={handleSendMessage}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
            <div className="rounded-full bg-primary/10 p-4">
              <Logo className="size-16 text-primary" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              Welcome to WalletChat
            </h2>
            <p className="max-w-md text-muted-foreground">
              Select a conversation from the sidebar to start messaging. All
              communications are securely encrypted.
            </p>
          </div>
        )}
      </SidebarInset>
    </SidebarProvider>
  );
}
