import { HybridRetrievalEngine } from './index.js';
export { LexicalSearchEngine } from './lexical/index.js';
export { VectorSearchEngine } from './vector/index.js';
export { KnowledgeGraphTraversalEngine } from './graph/index.js';
export { ReciprocalRankFusionEngine } from './ranking/index.js';
export { HybridRetrievalEngine } from './index.js';

export async function bootstrap() {
  // Honest status: library used in-process (via @amal/service-ai / API);
  // no standalone HTTP server exists in this package yet, so `start`
  // only verifies the module loads and then exits.
  console.log('AMAL Governed Islamic Retrieval library loaded (in-process use).');
  console.log('No standalone retrieval server exists in this package yet; exiting.');
  return true;
}

if (process.argv[1]?.endsWith('main.js') || process.argv[1]?.endsWith('main.ts')) {
  bootstrap();
}
