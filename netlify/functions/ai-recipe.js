import process from 'node:process';
import { handleAiRecipeRequest } from '../../server/aiRecipe.js';

export default async function aiRecipe(request) {
  return handleAiRecipeRequest(request, process.env);
}
