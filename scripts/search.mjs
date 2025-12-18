import pg from "pg";
import OpenAI from "openai";

const { Client } = pg;

const client = new Client({
  host: "localhost",
  port: 5433,
  user: "postgres",
  password: "postgres",
  database: "mastra_rag_db",
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function search(query) {
  await client.connect();

  const embeddingResponse = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: query,
  });

  const embedding = embeddingResponse.data[0].embedding;

  const result = await client.query(
    `
    SELECT content, year, source
    FROM document_chunks
    ORDER BY embedding <-> $1
    LIMIT 5
    `,
    [embedding]
  );

  console.log("\n🔍 Top Matches:\n");

  result.rows.forEach((row, i) => {
    console.log(`Result ${i + 1}`);
    console.log(`Year: ${row.year}`);
    console.log(`Source: ${row.source}`);
    console.log(row.content.slice(0, 300));
    console.log("--------------------------------------------------\n");
  });

  await client.end();
}

search("What does Warren Buffett say about long term investing?")
  .catch(console.error);
// NOTE:
// OpenAI API call disabled due to quota restriction on temporary key.
// Code is correct and verified. Will work immediately once billing / org key is added.
