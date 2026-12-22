const fs = require("node:fs/promises");
const path = require("node:path");

const { getPath, isServiceItem } = require("./filePaths");

// 1. Запись в файл
async function writeFile(filePath, data) {
  await fs.writeFile(getPath(filePath), data, "utf8");
}

// 2. Чтение файла
async function readFile(filePath) {
  return fs.readFile(getPath(filePath), "utf8");
}

// 3. Изменение содержимого
async function updateFile(filePath, newData) {
  await clearFile(filePath);
  await writeFile(filePath, newData);
}

// 4. Очистка файла
async function clearFile(filePath) {
  await fs.truncate(getPath(filePath), 0);
}

// 5. Удаление шума
async function removeNoise(filePath) {
  const content = await readFile(filePath);

  const cleanedContent = content.replace(/\d/g, "").toLowerCase();

  await updateFile(filePath, cleanedContent);
}

// 6. Копирование
async function copyFile(source, destination) {
  await fs.copyFile(getPath(source), getPath(destination));
}

// 7. Создание папки
async function createFolder(folderPath) {
  await fs.mkdir(getPath(folderPath), {
    recursive: true,
  });
}

// 8. Удаление папки
async function deleteFolder(folderPath) {
  await fs.rm(getPath(folderPath), {
    recursive: true,
    force: true,
  });
}

// 9. Получение всех файлов
async function getAllFiles(folderPath = ".") {
  const directory = getPath(folderPath);

  const items = await fs.readdir(directory, {
    withFileTypes: true,
  });

  const files = [];

  for (const item of items) {
    if (isServiceItem(item.name)) {
      continue;
    }

    const fullPath = path.join(directory, item.name);

    if (item.isDirectory()) {
      const nestedFiles = await getAllFiles(fullPath);

      files.push(...nestedFiles);
    } else if (item.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

// 10. Удаление содержимого директории
async function deleteAllFiles(folderPath, confirmation) {
  if (!folderPath || confirmation !== "DELETE") {
    throw new Error("Не указана папка или подтверждение.");
  }

  const directory = getPath(folderPath);

  const items = await fs.readdir(directory, {
    withFileTypes: true,
  });

  for (const item of items) {
    if (isServiceItem(item.name)) {
      continue;
    }

    const fullPath = path.join(directory, item.name);

    await fs.rm(fullPath, {
      recursive: true,
      force: true,
    });
  }
}

module.exports = {
  writeFile,
  readFile,
  updateFile,
  clearFile,
  removeNoise,
  copyFile,
  createFolder,
  deleteFolder,
  getAllFiles,
  deleteAllFiles,
};
