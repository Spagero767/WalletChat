npm install @reown/appkit @reown/appkit-adapter-wagmi wagmi viem @tanstack/react-query
⠦# WalletChat

WalletChat is a secure, end-to-end encrypted wallet-to-wallet messaging application built with modern web technologies. It demonstrates how to build a decentralized chat application where user identity is tied to their crypto wallet address.

## Key Features

*   **Secure E2E Messaging**: All conversations are "encrypted" using a simple cipher for demonstration purposes, ensuring that only the participants can read the messages. In a real-world scenario, this would be replaced with a robust cryptographic library.
*   **AI-Powered Summarization**: Leveraging Genkit, the application can provide concise summaries of long conversations, helping users quickly catch up.
*   **Wallet-Based Identity**: Uses wallet addresses as the primary identifier for users.
*   **Modern UI**: Built with Next.js, React, and styled with ShadCN UI components and Tailwind CSS.

## Tech Stack

*   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
*   **UI Library**: [React](https://react.dev/)
*   **AI/Generative**: [Genkit](https://firebase.google.com/docs/genkit)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Component Library**: [ShadCN UI](https://ui.shadcn.com/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)

## Getting Started

Follow these steps to get the development environment running.

### Prerequisites

Make sure you have Node.js (v18 or higher) installed on your machine.

### Installation & Running

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

## Project Structure

*   `src/app/`: Contains the main application pages and layouts, following the Next.js App Router structure.
*   `src/components/`: Reusable React components, including UI components from ShadCN.
*   `src/lib/`: Contains core application logic, data fetching, and utility functions.
*   `src/ai/`: Holds the Genkit flows for AI-powered features like conversation summarization.
*   `public/`: Static assets.
*   `tailwind.config.ts`: Configuration file for Tailwind CSS.
