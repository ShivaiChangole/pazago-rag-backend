import fs from "fs";
import path from "path";

const pdfParse = require("pdf-parse");

// Simple text chunker
function chunkText(text: string, chunkSize = 700, overlap = 100): string[] {
  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    const end = start + chunkSize;
    chunks.push(text.slice(start, end));
    start += chunkSize - overlap;
  }

  return chunks;
}

// ✅ THIS export keyword is REQUIRED
export async function ingestDocuments() {
  const documentsDir = path.join(
    process.cwd(),
    "src/mastra/rag/documents"
  );

  const files = fs.readdirSync(documentsDir);

  for (const file of files) {
    if (!file.endsWith(".pdf")) continue;

    const filePath = path.join(documentsDir, file);
    const dataBuffer = fs.readFileSync(filePath);

    const pdfData = await pdfParse(dataBuffer);
    const text = pdfData.text.replace(/\s+/g, " ").trim();

    const chunks = chunkText(text);

    console.log(`📘 ${file}`);
    console.log(`➡️ Total chunks: ${chunks.length}`);
  }
}
