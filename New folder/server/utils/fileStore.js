const fs = require("fs/promises");
const path = require("path");

async function ensureFile(filePath, fallbackData = []) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });

  try {
    await fs.access(filePath);
  } catch (error) {
    await fs.writeFile(filePath, JSON.stringify(fallbackData, null, 2));
  }
}

async function readJson(filePath, fallbackData = []) {
  await ensureFile(filePath, fallbackData);
  const file = await fs.readFile(filePath, "utf8");

  if (!file.trim()) {
    return fallbackData;
  }

  return JSON.parse(file);
}

async function writeJson(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

module.exports = {
  readJson,
  writeJson,
};
