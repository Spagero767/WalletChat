
'use server';

import { summarizeConversation } from '@/ai/flows/summarize-long-conversations';
import { decrypt } from '@/lib/crypto';
import type { Message } from '@/lib/data';
import { formatWalletAddress } from '@/lib/utils';

export async function getSummary(messages: Message[], sharedKey: string) {
  'use server';
  try {
    if (messages.length < 4) {
      return { summary: 'This conversation is too short to summarize.' };
    }

    const conversationText = messages
      .map(
        (msg) =>
          `${formatWalletAddress(msg.sender, 4)}: ${decrypt(
            msg.content,
            sharedKey
          )}`
      )
      .join('\n');

    const result = await summarizeConversation({
      conversation: conversationText,
    });
    return { summary: result.summary };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to summarize the conversation.' };
  }
}
