import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';
import { readJson, writeJson } from '../utils/storage.js';

const USERS_FILE = 'users.json';
const TOKEN_TTL = '7d';
const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'admin@shanzubeachfront.com';
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'Admin@123';

function getSecret() {
  if (!process.env.JWT_SECRET) {
    console.warn('JWT_SECRET not set. Falling back to development default.');
  }
  return process.env.JWT_SECRET ?? 'development-secret-change-me';
}

async function loadUsers() {
  return readJson(USERS_FILE, []);
}

async function saveUsers(users) {
  await writeJson(USERS_FILE, users);
}

export async function ensureAdminSeed() {
  const users = await loadUsers();
  const hasAdmin = users.some((user) => user.email === DEFAULT_ADMIN_EMAIL);
  if (!hasAdmin) {
    const passwordHash = await bcrypt.hash(DEFAULT_ADMIN_PASSWORD, 12);
    users.push({
      id: uuid(),
      email: DEFAULT_ADMIN_EMAIL,
      passwordHash,
      role: 'admin',
      createdAt: new Date().toISOString(),
    });
    await saveUsers(users);
    console.info('Seeded default admin account for Shanzu backend.');
  }
}

export async function registerUser(email, password) {
  const normalisedEmail = email.trim().toLowerCase();
  if (!normalisedEmail || !password) {
    throw new Error('Email and password are required.');
  }

  const users = await loadUsers();
  const exists = users.some((user) => user.email === normalisedEmail);
  if (exists) {
    const error = new Error('An account with that email already exists.');
    error.status = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = {
    id: uuid(),
    email: normalisedEmail,
    passwordHash,
    role: 'staff',
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  await saveUsers(users);
  return { id: user.id, email: user.email, role: user.role };
}

export async function loginUser(email, password) {
  const normalisedEmail = email.trim().toLowerCase();
  const users = await loadUsers();
  const user = users.find((item) => item.email === normalisedEmail);
  if (!user) {
    const error = new Error('Invalid email or password.');
    error.status = 401;
    throw error;
  }

  const matches = await bcrypt.compare(password, user.passwordHash);
  if (!matches) {
    const error = new Error('Invalid email or password.');
    error.status = 401;
    throw error;
  }

  const token = jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    getSecret(),
    { expiresIn: TOKEN_TTL },
  );

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  };
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, getSecret());
  } catch (error) {
    return null;
  }
}
