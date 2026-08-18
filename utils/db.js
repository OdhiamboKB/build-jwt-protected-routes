import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "users.json");

export function readUsers() {
  try {
    const data = fs.readFileSync(DB_PATH, "utf-8").trim();
    if (!data) return [];
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function writeUsers(users) {
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
}

export function findByEmail(email) {
  return readUsers().find((u) => u.email === email) || null;
}

export function findById(id) {
  return readUsers().find((u) => u.id === id) || null;
}