#!/usr/bin/env node
import { hash } from "bcryptjs";

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error("Usage: node scripts/hash-password.mjs <password-min-8-chars>");
  process.exit(1);
}

const hashed = await hash(password, 12);
console.log(hashed);
