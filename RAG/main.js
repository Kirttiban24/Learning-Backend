import "dotenv/config"
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"

const loader = new PDFLoader("./short-stories-for-children.pdf")
const docs = await loader.load()

// Map each page into a clean object for easy RAG lookup
const pages = docs.map((doc) => ({
    page: doc.metadata.loc.pageNumber,
    content: doc.pageContent,
}))

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 300,
    chunkOverlap: 0,
})

// Split per page, keep page number attached to each chunk
const chunks = []
for (const p of pages) {
    const pageChunks = await splitter.splitText(p.content)
    pageChunks.forEach((chunk) => chunks.push({ page: p.page, chunk }))
}

console.log(chunks, chunks.length)
