# GSU Chatbot Assessment

## Overview of solution
A modular chatbot application enabling conversational interactions via a React UI  and a  Springboot REST API. Handles session loging, knowledge base management and uses a Retrieval Augmented Generation (RAG) based architecture to give context to an LLM (gemini-2.5-flash-lite) for responses.

## Architecture explanation
- Frontend: Single Page app (React) for chat UI and auth.
- Backend: REST API (SpringBoot) handling auth, conversations, message routing, and LLM integration.  
- LLM layer: SpringAI to handle interation with Google Gimini 2.5 Flash and Google Gemini Embedding 001 .  
- Persistence: Relational DB (PG Vector) for users, knowledge base management, session loging, vector DB for semantic search.  
- Basic Infra: Docker, Redis, Mailhog.

Flow: User -> Frontend -> Backend API -> LLM Adapter -> LLM -> Backend -> Frontend

## Technology stack
- Frontend: React, TypeScript, Tailwind/CSS, Zustand, React Tankstack Query, Axios.
- Backend: Java, Springboot, SpringAI, Spring Security (JWT).
- Database: PostgresSQL, PG Vector, Redis.
- DevOps: Docker, docker-compose  
- Auth: JWT
- LLMs: Google Gimini 2.5 flash with API token from Google AI Studio.

## Setup instructions
1. Clone repo:
    - git clone <https://github.com/marc-bhunu/gsu-chatbot-assessment.git>
    - cd gsu-chatbot-assessment
2. Local env:
    - Copy env: cp .env.example .env
    - Fill values: DATABASE_URL, JWT_SECRET, LLM_API_KEY, REDIS_URL
3. Install & run (monorepo example):
    - Backend:
      - cd backend
      - npm ci
      - npm run dev
    - Frontend:
      - cd frontend
      - npm ci
      - npm start
4. Docker:
    - docker-compose up --build

## Database setup
- Using PostgreSQL:
  - Create DB: psql -c "CREATE DATABASE gsu_chatbot;"
  - Set DATABASE_URL in .env (postgres://user:pass@host:5432/gsu_chatbot)
  - Run migrations: npm run migrate (backend)
- Seed sample data (if provided): npm run seed
- Optional vectors:
  - Populate embeddings and index into vector DB after initial import.

## API documentation
Base URL: /api

- POST /api/auth/register
  - Body: { "email":"user@example.com", "password":"..." }
  - Response: { "id","email","token" }

- POST /api/auth/login
  - Body: { "email","password" }
  - Response: { "token" }

- GET /api/conversations
  - Auth: Bearer token
  - Response: [{ "id","title","updatedAt" }]

- POST /api/conversations
  - Body: { "title" }
  - Response: { "id","title" }

- POST /api/messages
  - Body: { "conversationId","message" }
  - Response: { "id","message","reply","meta:{ model, latency } }

- GET /api/messages/:id
  - Response: { "id","conversationId","message","reply","createdAt" }

- Admin /webhook endpoints: for async job callbacks, rate-limit and auth required.

Example request (send message):
POST /api/messages
Body:
{
  "conversationId": "abc123",
  "message": "Hello, how are you?"
}
Response:
{
  "id":"msg_1",
  "reply":"Hello! I'm a chatbot. How can I help?",
  "meta":{"model":"gpt-4","latencyMs":430}
}

## Challenges faced
- Managing conversation context and token limits.  
- Latency when calling external LLMs.  
- Ensuring privacy and secure key management.  
- Cost control for API usage.  
- Scaling real-time user interactions.

## Future improvements
- Streaming responses and incremental UI updates.  
- Vector DB integration for retrieval-augmented generation.  
- Fine-tuned/small self-hosted models for lower cost.  
- Conversation summarization & long-term memory.  
- Role-based access, analytics dashboard, automated tests and CI/CD.

Contributing: open PRs, follow lint/tests, run migrations before DB changes.