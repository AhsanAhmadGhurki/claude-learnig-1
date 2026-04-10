# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies, generate Prisma client, and run migrations
npm run setup

# Development server (with Node.js compatibility shim)
NODE_OPTIONS='--require ./node-compat.cjs' next dev --turbopack

# Build
NODE_OPTIONS='--require ./node-compat.cjs' next build

# Lint
npm run lint

# Tests
npm test

# Run a single test file
npm test -- src/components/chat/__tests__/ChatInterface.test.tsx

# Reset database
npx prisma migrate reset --force
```

Set `ANTHROPIC_API_KEY` in `.env` to use real Claude generation; omit it to use the mock provider.

## Architecture

**UIGen** is an AI-powered React component generator with live preview. Users describe components in natural language; the AI generates/edits them in a virtual file system; a live preview renders the result.

### Data Flow

1. User sends a chat message → `ChatContext` queues it
2. Frontend POSTs to `/api/chat` with messages + current virtual FS state
3. Backend selects a model via `lib/provider.ts` (real Claude or mock)
4. The AI uses two tools: `str_replace_editor` (`lib/tools/str-replace.ts`) and `file_manager` (`lib/tools/file-manager.ts`) to create/modify files
5. Response streams back; client updates `FileSystemContext` and re-renders the preview
6. If the user is authenticated, the project (messages + file data) is persisted to SQLite via Prisma

### Key Abstractions

- **Virtual File System** (`lib/file-system.ts`) — in-memory `VirtualFileSystem` class; no disk writes during generation
- **FileSystemContext** (`lib/contexts/file-system-context.tsx`) — React context wrapping the VFS; drives the editor and preview
- **ChatContext** (`lib/contexts/chat-context.tsx`) — manages message list and streaming state
- **AI Provider** (`lib/provider.ts`) — returns a `LanguageModel`; switches between Anthropic Claude and mock based on env
- **JSX Transformer** (`lib/transform/jsx-transformer.ts`) — transforms generated JSX into ES modules for live preview in the browser

### Route Structure

- `app/page.tsx` — home/landing page
- `app/[projectId]/page.tsx` — loads a saved project and hydrates contexts
- `app/api/chat/route.ts` — streaming AI endpoint; runs tool calls in a loop until the model stops
- `app/main-content.tsx` — three-panel layout (chat | file tree + Monaco editor | preview)

### Auth

Server actions in `actions/index.ts` handle sign-up/sign-in/sign-out using bcrypt + JWT (via `jose`). `middleware.ts` validates the JWT cookie on protected routes. Auth utilities in `lib/auth.ts` are marked `server-only`.

### Database

Prisma with SQLite (`prisma/dev.db`). The schema is defined in `prisma/schema.prisma` — reference it whenever you need to understand the structure of data stored in the database. Run `npx prisma studio` to inspect data.

### Testing

Vitest with jsdom + `@testing-library/react`. Tests live alongside source in `__tests__/` subdirectories. The vitest config is `vitest.config.mts`.
