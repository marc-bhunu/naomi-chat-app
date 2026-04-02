# API Reference

This document describes the backend HTTP API implemented in the Spring Boot application.

## Base URLs

- Docker Compose from the project root: `http://localhost:5173/api/v1`
- Backend running directly on port 8080: `http://localhost:8080/api/v1`

## Authentication Model

- Access tokens are returned in the JSON response body as `token`.
- Refresh tokens are stored in an `HttpOnly` cookie named `refreshToken`.
- Protected endpoints expect `Authorization: Bearer <access-token>`.
- In the browser-based frontend, the refresh-token cookie is sent automatically with `withCredentials: true`.

## Access Rules

Current security behavior from the application configuration:

- Public:
  - `POST /auth/register`
  - `POST /auth/authenticate`
  - `POST /auth/refresh-token`
  - `POST /auth/verify`
  - `POST /auth/forgot-password`
  - `POST /auth/reset-password`
  - `POST /chat/{sessionId}`
- `ADMIN` only:
  - `GET /faqs`
  - `POST /faqs/admin`
  - `PUT /faqs/admin/{id}`
  - `DELETE /faqs/admin/{id}`
- Authenticated:
  - `POST /auth/resend-verification-code`
  - `GET /auth/verification-status/{email}`
  - `POST /auth/logout`
  - `GET /chat-session`
  - `GET /chat-session/{sessionId}`

## Common Error Format

Many validation and business-rule errors use this shape:

```json
{
  "status": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Email must not be blank"
    }
  ]
}
```

The chat rate limiter uses:

```json
{
  "statusCode": 429,
  "message": "Too many requests."
}
```

## Enums

### Role

```json
"ADMIN"
```

### SenderType

```json
"USER"
```

Possible values:

- `USER`
- `BOT`

### Category

Possible values:

- `ADMISSIONS`
- `PROGRAMMES`
- `FEES`
- `ACADEMIC_CALENDAR`
- `LIBRARY_SERVICES`
- `ICT_SUPPORT`
- `GENERAL_ENQUIRES`

## Auth Endpoints

### POST `/auth/register`

Registers a new user and returns an access token. The account is created as disabled until email verification is completed.

Request body:

```json
{
  "firstName": "Marc",
  "lastName": "Bhunu",
  "email": "marc@example.com",
  "password": "StrongPassword123!",
  "role": "ADMIN"
}
```

Response `201 Created`:

```json
{
  "token": "jwt-access-token",
  "refreshToken": null,
  "tokenExpiry": "900000",
  "user": {
    "firstName": "Marc",
    "lastName": "Bhunu",
    "email": "marc@example.com",
    "enabled": false,
    "role": null
  }
}
```

Notes:

- A verification email is sent through Mailhog in local Docker.
- `role` currently supports `ADMIN`.

### POST `/auth/authenticate`

Authenticates a user and sets the refresh-token cookie.

Request body:

```json
{
  "email": "marc@example.com",
  "password": "StrongPassword123!"
}
```

Response `200 OK`:

```json
{
  "token": "jwt-access-token",
  "tokenExpiry": "900000",
  "user": {
    "firstName": "Marc",
    "lastName": "Bhunu",
    "email": "marc@example.com",
    "enabled": true,
    "role": "ADMIN"
  }
}
```

Cookie set:

- `refreshToken` as an `HttpOnly` cookie

### POST `/auth/refresh-token`

Rotates the refresh token and returns a fresh access token.

Request body:

- Empty body

Required:

- `refreshToken` cookie

Response `200 OK`:

```json
{
  "token": "new-jwt-access-token",
  "tokenExpiry": "900000",
  "user": {
    "firstName": "Marc",
    "lastName": "Bhunu",
    "email": "marc@example.com",
    "enabled": true,
    "role": "ADMIN"
  }
}
```

Response `401 Unauthorized`:

- Returned when the cookie is missing

### POST `/auth/verify`

Verifies the email OTP code.

Request body:

```json
{
  "email": "marc@example.com",
  "verificationCode": "123456"
}
```

Response `200 OK`:

```json
{
  "email": "marc@example.com",
  "verified": true,
  "message": "Email verified successfully"
}
```

### POST `/auth/resend-verification-code`

Resends the verification code for a user who is not yet enabled.

Current access requirement:

- Bearer token required by the current security configuration

Request body:

```json
{
  "email": "marc@example.com"
}
```

Response `200 OK`:

```json
{
  "email": "marc@example.com",
  "verified": false,
  "message": "Verification code resent successfully"
}
```

### GET `/auth/verification-status/{email}`

Checks whether a user account is enabled.

Current access requirement:

- Bearer token required by the current security configuration

Response `200 OK`:

```json
{
  "enabled": true
}
```

### POST `/auth/forgot-password`

Sends a password reset link to the user email.

Request body:

```json
{
  "email": "marc@example.com"
}
```

Response `200 OK`:

```json
{
  "message": "Reset link sent successfully to "
}
```

### POST `/auth/reset-password`

Resets the password using the reset token from the email link.

Request body:

```json
{
  "token": "550e8400-e29b-41d4-a716-446655440000",
  "password": "NewStrongPassword123!"
}
```

Response `200 OK`:

```json
{
  "message": "Password reset link sent successfully"
}
```

### POST `/auth/logout`

Revokes refresh tokens for the authenticated user and clears the cookie.

Required:

- Bearer token

Response `200 OK`:

```json
"Logged out"
```

## Chat Endpoints

### POST `/chat/{sessionId}`

Sends a user message for a chat session and returns the bot reply.

Current access:

- Public
- Rate-limited by client IP

Path parameters:

- `sessionId`: chat session identifier

Request body:

```json
{
  "sender": "USER",
  "content": "What programmes does GSU offer?"
}
```

Response `200 OK`:

```json
{
  "sender": "BOT",
  "content": "GSU offers several academic programmes..."
}
```

Response `429 Too Many Requests`:

```json
{
  "statusCode": 429,
  "message": "Too many requests."
}
```

## Chat Session Endpoints

### GET `/chat-session`

Returns all chat sessions for the authenticated context.

Required:

- Bearer token

Response `200 OK`:

```json
[
  {
    "sessionId": "session-123",
    "createdAt": "2026-04-02T20:10:11.123",
    "updatedAt": "2026-04-02T20:15:27.456",
    "messages": [
      {
        "sender": "USER",
        "content": "Hello"
      },
      {
        "sender": "BOT",
        "content": "Hi, how can I help?"
      }
    ]
  }
]
```

### GET `/chat-session/{sessionId}`

Returns a single chat session and its messages.

Required:

- Bearer token

Response `200 OK`:

```json
{
  "sessionId": "session-123",
  "createdAt": "2026-04-02T20:10:11.123",
  "updatedAt": "2026-04-02T20:15:27.456",
  "messages": [
    {
      "sender": "USER",
      "content": "Hello"
    },
    {
      "sender": "BOT",
      "content": "Hi, how can I help?"
    }
  ]
}
```

Response `404 Not Found`:

```json
{
  "status": 404,
  "message": "The chat session you are looking for has not been found yet",
  "errors": [
    {
      "field": "sessionId",
      "message": "..."
    }
  ]
}
```

## Knowledge Base / FAQ Endpoints

All FAQ routes currently require `ROLE_ADMIN`.

### GET `/faqs?pageNo={pageNo}&pageSize={pageSize}`

Returns a paginated Spring Data `Page` of FAQ entries.

Required:

- Bearer token with `ADMIN` role

Example response `200 OK`:

```json
{
  "content": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "category": "ADMISSIONS",
      "question": "How do I apply?",
      "response": "Apply online through the admissions portal.",
      "keywords": "apply, admissions, application"
    }
  ],
  "totalElements": 1,
  "totalPages": 1,
  "size": 10,
  "number": 0,
  "first": true,
  "last": true,
  "empty": false
}
```

Note:

- The endpoint accepts 1-based `pageNo`, but the service converts it internally to a zero-based page index.

### POST `/faqs/admin`

Creates a knowledge-base question.

Required:

- Bearer token with `ADMIN` role

Request body:

```json
{
  "category": "ADMISSIONS",
  "question": "How do I apply?",
  "response": "Apply online through the admissions portal.",
  "keywords": "apply, admissions, application"
}
```

Response `201 Created`:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "category": "ADMISSIONS",
  "question": "How do I apply?",
  "response": "Apply online through the admissions portal.",
  "keywords": "apply, admissions, application"
}
```

### PUT `/faqs/admin/{id}`

Updates an existing knowledge-base question.

Required:

- Bearer token with `ADMIN` role

Path parameters:

- `id`: question UUID

Request body:

```json
{
  "category": "ADMISSIONS",
  "question": "How do I apply to GSU?",
  "response": "Apply online through the admissions portal.",
  "keywords": "apply, admissions, online"
}
```

Response `200 OK`:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "category": "ADMISSIONS",
  "question": "How do I apply to GSU?",
  "response": "Apply online through the admissions portal.",
  "keywords": "apply, admissions, online"
}
```

### DELETE `/faqs/admin/{id}`

Deletes a knowledge-base question.

Required:

- Bearer token with `ADMIN` role

Path parameters:

- `id`: question UUID

Response `204 No Content`

## Suggested Testing Flow

1. Register a user with `POST /auth/register`.
2. Read the verification email from Mailhog.
3. Verify with `POST /auth/verify`.
4. Log in with `POST /auth/authenticate`.
5. Use the returned bearer token for protected endpoints.
6. Let the browser send the `refreshToken` cookie for `POST /auth/refresh-token`.
