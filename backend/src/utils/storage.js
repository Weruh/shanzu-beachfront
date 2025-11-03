import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '..', 'data');

const defaultIndent = process.env.NODE_ENV === 'production' ? 0 : 2;

async function ensureDirExists(targetPath) {
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
}

export async function readJson(fileName, fallback) {
  const filePath = path.join(dataDir, fileName);
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return fallback;
    }
    throw error;
  }
}

export async function writeJson(fileName, payload) {
  const filePath = path.join(dataDir, fileName);
  await ensureDirExists(filePath);
  await fs.writeFile(filePath, JSON.stringify(payload, null, defaultIndent), 'utf-8');
}

export async function updateJson(fileName, updater, fallback) {
  const current = await readJson(fileName, fallback);
  const next = await updater(current);
  await writeJson(fileName, next);
  return next;
}
