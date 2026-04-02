# GSU Chatbot Assessment

## Overview of solution
A modular chatbot application enabling conversational interactions via a React UI  and a  Springboot REST API. Handles session loging, knowledge base management and uses a Retrieval Augmented Generation (RAG) based architecture to give context to an LLM (gemini-2.5-flash-lite) for responses.

## Architecture explanation
- Frontend: Single Page app (React) for chat UI and auth.
- Backend: REST API (SpringBoot) handling auth, conversations, message routing, and LLM integration.  
- LLM layer: SpringAI to handle interation with Google Gimini 2.5 Flash and Google Gemini Embedding 001 .  
- Persistence: Relational DB (PG Vector) for users, knowledge base management, session loging, vector DB for semantic search.  
- Database migrations: Flyway manages schema creation and versioned updates for the relational database.
- Basic Infra: Docker, Redis, Mailhog.
- API protection: Redis-backed rate limiting is applied to chat endpoints to prevent abuse and help control LLM usage costs.

Flow: User -> Frontend -> Backend API -> LLM Adapter -> LLM -> Backend -> Frontend

## Technology stack
- Frontend: React, TypeScript, Tailwind/CSS, Zustand, React Tankstack Query, Axios.
- Backend: Java, Springboot, SpringAI, Spring Security (JWT).
- Database: PostgresSQL, PG Vector, Redis.
- DevOps: Docker, docker-compose  
- Auth: JWT
- LLMs: Google Gimini 2.5 flash with API token from Google AI Studio.

## Simple Docker setup
This project can now be started from the repository root with Docker only.

1. Clone repo:
   - `git clone https://github.com/marc-bhunu/gsu-chatbot-assessment.git`
   - `cd gsu-chatbot-assessment`
2. Create a root `.env` file from the example:
   - `rename .env.example to .env and replace your_google_gemini_api_key_here with the actual api key from gemini`
   - Set `GEMINI_API_KEY` to your Google Gemini API key. From Google AI Studio dashboard. Click Generate API Key on the bottom left, and create a new project from the modal prompt and then generate the key.
   - If you already have a `backend/.env`, Docker Compose will also read that automatically.
3. Start everything:
   - `docker compose up --build`

That single command starts:
- Frontend on `http://localhost:5173`
- Mailhog on `http://localhost:8026`
- Backend, PostgreSQL with pgvector, Redis, and SMTP are connected internally through Docker Compose

If you only want to stop the stack later:
- `docker compose down`

## Local development without Docker
- Backend: run the Spring Boot app from the `backend` folder.
- Frontend: run `npm ci` and `npm run dev` from the `frontend` folder.
- The frontend dev server proxies `/api` requests to `http://localhost:8080`, so local dev still works without changing code.

## Database setup
- Docker Compose creates PostgreSQL and Redis automatically.
- Flyway migrations run when the backend starts.
- Mail is routed to Mailhog for local testing at `http://localhost:8026`.
- Chat and vector-based features require a valid `GEMINI_API_KEY`.

## API documentation
Detailed endpoint documentation is available in [docs/api-documentation.md](D:/code/gsu-chatbot-assessment/docs/api-documentation.md).

## Challenges faced
- Managing conversation context and token limits.  
- Latency when calling external LLMs.
- Cost control for API usage.  

## Future improvements
- Multiple language integration  
- Fine-tuned/small self-hosted models for lower cost.  
