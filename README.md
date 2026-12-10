
# ClipsGeniusAI

An AI-powered application that converts long-form videos
into engaging vertical short-form videos.

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js

### AI and Video Processing
- Google Gemini API
- FFmpeg
- FFprobe

### Future Infrastructure
- MongoDB
- Redis
- BullMQ
- Socket.IO

## Project Structure

```text
ai-shorts-generator/
├── client/
├── server/
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Installation

Clone or download the project.

Install frontend dependencies:

```bash
cd client
npm install
```

Install backend dependencies:

```bash
cd ../server
npm install
```

Install root dependencies:

```bash
cd ..
npm install
```

## Environment Configuration

Create a `.env` file in the root directory.

Configure:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=
GEMINI_API_KEY=
```

## Running the Application

From the root directory:

```bash
npm run dev
```

Frontend:
http://localhost:5173

Backend:
http://localhost:5000

Backend health check:
http://localhost:5000/api/health

## Development Roadmap

1. Project Initialization
2. Frontend Development
3. Backend and Video Upload
4. FFmpeg Integration
5. Gemini Integration
6. Complete AI Pipeline
7. Subtitles and Editing
8. Database and Background Processing
9. Testing and Optimization
10. Deployment

## Important Notes

- Gemini API keys must remain on the backend.
- Only authorized source videos should be processed.
- YouTube URLs do not automatically grant permission
  to download or edit videos.
- Uploaded and generated videos are stored locally
  during development.

## Project Status

Phase 1: Project Initialization

Development is ongoing.
