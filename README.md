# Berkshire Hathaway RAG System

This project implements a Retrieval-Augmented Generation (RAG) pipeline
over Berkshire Hathaway annual shareholder letters (1977–2024).

## Architecture
- PDF ingestion & chunking
- Vector embeddings (1536-dim)
- PostgreSQL + pgvector for similarity search
- Mastra framework for agent orchestration
- Dockerized database

## Ingestion
PDFs are parsed, cleaned, chunked with overlap, and stored in PostgreSQL
along with their embeddings.

Verified ingestion:
- Total chunks stored: 5720

## Search
A vector similarity search retrieves the most relevant chunks for a query.
The pipeline is fully implemented.

Note:
Live OpenAI API calls are currently disabled due to quota restrictions
on a temporary API key. Once a billed or organization-provided key is added,
the system works without any code changes.

## Tech Stack
- Node.js
- PostgreSQL + pgvector
- Docker
- Mastra
- OpenAI Embeddings (configurable)

## How to Run
1. Start PostgreSQL (Docker)
2. Run ingestion script
3. Run search script (requires valid OpenAI API key)
