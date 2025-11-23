
import { encrypt } from './crypto';

export interface User {
  id: string; // Wallet address
  name: string;
  avatar: string;
}

export interface Message {
  id: string;
  sender: string; // Wallet address
  content: string; // Encrypted
  timestamp: number;
}

export interface Conversation {
  id: string;
  participants: User[];
  messages: Message[];
  sharedKey: string; // MOCK shared secret for encryption
}

const users: User[] = [
  {
    id: '0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B',
    name: 'You',
    avatar: 'https://picsum.photos/seed/10/100/100',
  },
  {
    id: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    name: 'Alice',
    avatar: 'https://picsum.photos/seed/11/100/100',
  },
  {
    id: '0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0',
    name: 'Bob',
    avatar: 'https://picsum.photos/seed/12/100/100',
  },
  {
    id: '0x4Fabb145d64652a948d72533023f6E7A623C7C53',
    name: 'Charlie',
    avatar: 'https://picsum.photos/seed/13/100/100',
  },
];

const sharedKeys = {
  convo1: 'secret-key-for-alice',
  convo2: 'secret-key-for-bob',
  convo3: 'secret-key-for-charlie',
};

const conversations: Conversation[] = [
  {
    id: 'convo1',
    participants: [users[0], users[1]],
    sharedKey: sharedKeys.convo1,
    messages: [
      {
        id: 'msg1',
        sender: users[1].id,
        content: encrypt(
          'Hey! Did you see the latest proposal in the DAO?',
          sharedKeys.convo1
        ),
        timestamp: Date.now() - 1000 * 60 * 10,
      },
      {
        id: 'msg2',
        sender: users[0].id,
        content: encrypt('Yeah, I just read it. Looks promising!', sharedKeys.convo1),
        timestamp: Date.now() - 1000 * 60 * 9,
      },
      {
        id: 'msg3',
        sender: users[1].id,
        content: encrypt(
          'I agree. I think the new staking rewards are well-balanced.',
          sharedKeys.convo1
        ),
        timestamp: Date.now() - 1000 * 60 * 8,
      },
    ],
  },
  {
    id: 'convo2',
    participants: [users[0], users[2]],
    sharedKey: sharedKeys.convo2,
    messages: [
      {
        id: 'msg4',
        sender: users[2].id,
        content: encrypt('Are you free to trade that NFT we talked about?', sharedKeys.convo2),
        timestamp: Date.now() - 1000 * 60 * 60 * 2,
      },
      {
        id: 'msg5',
        sender: users[0].id,
        content: encrypt('Sure, I can do it now. What was the offer again?', sharedKeys.convo2),
        timestamp: Date.now() - 1000 * 60 * 60 * 1,
      },
    ],
  },
  {
    id: 'convo3',
    participants: [users[0], users[3]],
    sharedKey: sharedKeys.convo3,
    messages: [
        {
            id: 'msg6',
            sender: users[3].id,
            content: encrypt('This is a much longer conversation to test the summary feature. We need to discuss the quarterly budget for the project. I have prepared a preliminary draft and would like your feedback. The main points are the allocation for development, marketing, and community outreach.', sharedKeys.convo3),
            timestamp: Date.now() - 1000 * 60 * 30
        },
        {
            id: 'msg7',
            sender: users[0].id,
            content: encrypt("Thanks, Charlie. I've taken a look. The development budget seems reasonable, but I think we should increase the marketing allocation by 15%. We need a stronger push for the next release.", sharedKeys.convo3),
            timestamp: Date.now() - 1000 * 60 * 25
        },
        {
            id: 'msg8',
            sender: users[3].id,
            content: encrypt("A 15% increase is significant. Where do you suggest we pull those funds from? Should we reduce the community outreach budget, or perhaps dip into the contingency fund?", sharedKeys.convo3),
            timestamp: Date.now() - 1000 * 60 * 20
        },
        {
            id: 'msg9',
            sender: users[0].id,
            content: encrypt("Let's avoid touching the contingency fund. I think we can re-allocate 10% from the community budget for now. We can focus on organic growth and ambassador programs which are more cost-effective. The other 5% can be a stretch goal for the marketing team to achieve with their current budget, proving efficiency.", sharedKeys.convo3),
            timestamp: Date.now() - 1000 * 60 * 15
        },
        {
            id: 'msg10',
            sender: users[3].id,
            content: encrypt("That sounds like a fair compromise. I will update the draft to reflect a 10% shift from community to marketing and we can re-evaluate after the first month of the quarter. Thanks for the input.", sharedKeys.convo3),
            timestamp: Date.now() - 1000 * 60 * 10
        }
    ],
  },
];

export const getCurrentUser = (): User => users[0];

export const getConversations = (): Conversation[] => conversations;

export const getContacts = (): User[] => users.slice(1);
