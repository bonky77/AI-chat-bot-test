# Test AI Chat

A React + Express chat application that integrates with Hugging Face AI models.

## Features

- 🤖 Chat interface with Hugging Face AI models
- 🔒 Server-side API key security
- ⚡ Concurrent development servers
- 🎨 Modern, responsive UI
- 🔄 Real-time chat with loading states

## Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/bonky77/AI-chat-bot-test.git
   cd AI-chat-bot-test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Copy the example files and add your Hugging Face API key:
   ```bash
   cp .env.example .env
   cp .env.local.example .env.local
   ```
   
   Edit `.env` (server-side):
   ```
   HF_API_KEY=your_actual_huggingface_api_key_here
   HF_MODEL=HuggingFaceH4/zephyr-7b-beta
   PORT=8787
   ```
   
   Edit `.env.local` (client-side):
   ```
   VITE_HF_API_KEY=your_actual_huggingface_api_key_here
   VITE_HF_MODEL=HuggingFaceH4/zephyr-7b-beta
   ```

4. **Start development servers**
   ```bash
   npm run dev
   ```
   
   This starts both:
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8787

## Available Scripts

- `npm run dev` - Start both frontend and backend servers
- `npm run web` - Start only the frontend server
- `npm run api` - Start only the backend server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Security

⚠️ **Important**: Never commit your actual API keys to the repository. The `.env` and `.env.local` files are already in `.gitignore` to prevent accidental commits.

## API Endpoints

- `GET /healthz` - Server health check
- `POST /api/chat` - Chat completion endpoint

## Technologies Used

- **Frontend**: React + Vite
- **Backend**: Express.js
- **AI**: Hugging Face Inference API
- **Development**: Concurrently for running multiple servers
