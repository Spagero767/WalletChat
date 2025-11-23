import { getConversations, getCurrentUser } from '@/lib/data';
import { ChatContainer } from '@/components/chat-container';

export default function Home() {
  const initialConversations = getConversations();
  const currentUser = getCurrentUser();

  return (
    <ChatContainer
      initialConversations={initialConversations}
      currentUser={currentUser}
    />
  );
}
