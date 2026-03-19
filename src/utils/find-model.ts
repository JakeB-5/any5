import { models } from '../data/models.js';
import { AIModel } from '../types.js';

export function findModel(query: string): AIModel | undefined {
  const q = query.toLowerCase();
  const exact = models.find(m => m.id.toLowerCase() === q || m.name.toLowerCase() === q);
  if (exact) return exact;
  return models.find(m => m.id.toLowerCase().includes(q) || m.name.toLowerCase().includes(q));
}
