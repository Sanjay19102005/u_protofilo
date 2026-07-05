# Messaging Feature

## Overview
This project includes a complete React messaging experience with a reusable chat UI, message input, send button, Enter-to-send support, timestamp display, loading state, and backend API integration.

## Features
- React frontend with reusable components
- Message input and send button
- Enter key submission
- Empty-message prevention
- Instant message display
- Timestamps for each message
- Loading and error states
- Express backend with REST endpoints

## Project Structure
- src/components/messages/MessageBubble.tsx
- src/components/messages/MessageComposer.tsx
- src/components/messages/ChatPanel.tsx
- src/components/messages/types.ts
- server.js

## Setup
1. Install dependencies:
   ```bash
   npm install
   npm install express cors axios
   ```
2. Start the backend:
   ```bash
   node server.js
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173

## API
- GET /api/messages
- POST /api/messages
