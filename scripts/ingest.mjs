import fs from "fs";
import path from "path";
import pdf from "pdf-parse";
import pkg from "pg";

const { Pool } = pkg;

const pool = new Pool({
  host: "localhost",
  port: 5433,
  user: "postgres",
  password: "postgres",
  database: "mastra_rag_db",
});

function chunkText(text, chunkSize = 700, overlap = 100) {
  const chunks = [];
  let start = 0;

  while (start < text.length) {
    chunks.push(text.slice(start, start + chunkSize));
    start += chunkSize - overlap;
  }
  return chunks;
}

async function ingestDocuments() {
  const documentsDir = path.join(
    process.cwd(),
    "src/mastra/rag/documents"
  );

  const files = fs.readdirSync(documentsDir);

  for (const file of files) {
    if (!file.endsWith(".pdf")) continue;

    const year = parseInt(file.replace(".pdf", ""), 10);
    const filePath = path.join(documentsDir, file);
    const buffer = fs.readFileSync(filePath);

    const data = await pdf(buffer);
    const text = data.text.replace(/\s+/g, " ").trim();
    const chunks = chunkText(text);

    for (const chunk of chunks) {
      await pool.query(
        `
        INSERT INTO document_chunks (year, source, content)
        VALUES ($1, $2, $3)
        `,
        [year, file, chunk]
      );
    }

    console.log(`✅ Inserted ${chunks.length} chunks from ${file}`);
  }

  await pool.end();
}

ingestDocuments()
  .then(() => console.log("🎉 INGEST COMPLETE"))
  .catch(console.error);
