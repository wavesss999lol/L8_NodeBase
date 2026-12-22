const syncFiles = require("./modules/fileSystem");
const asyncFiles = require("./modules/fileSystemAsync");

async function testFileSystem(files, folder) {
  const file = `${folder}/example.txt`;
  const copy = `${folder}/copy.txt`;

  console.log(`\nПроверка директории ${folder}`);

  // Создание папки
  await files.createFolder(folder);

  // Запись
  await files.writeFile(file, "Hello123 WORLD456");

  // Чтение
  console.log("Исходный текст:", await files.readFile(file));

  // Удаление шума
  await files.removeNoise(file);

  console.log("После обработки:", await files.readFile(file));

  // Копирование
  await files.copyFile(file, copy);

  console.log("Копия:", await files.readFile(copy));

  // Изменение
  await files.updateFile(file, "Новый текст");

  console.log("После изменения:", await files.readFile(file));

  // Очистка
  await files.clearFile(file);

  console.log("После очистки:", JSON.stringify(await files.readFile(file)));

  // Работа с JSON
  await files.writeFile(
    `${folder}/data.json`,
    JSON.stringify({ name: "Ivan", age: 18 }, null, 2),
  );

  // Работа с RTF
  await files.writeFile(`${folder}/document.rtf`, "{\\rtf1\\ansi Hello World}");

  // Создание вложенной папки
  await files.createFolder(`${folder}/nested`);

  // Получение списка файлов
  console.log("Список файлов:");
  console.log(await files.getAllFiles(folder));

  // Удаление вложенной папки
  await files.deleteFolder(`${folder}/nested`);

  // Очистка только тестовой директории
  await files.deleteAllFiles(folder, "DELETE");

  console.log("Осталось файлов:", await files.getAllFiles(folder));
}

async function main() {
  await testFileSystem(syncFiles, "sandbox/sync");

  await testFileSystem(asyncFiles, "sandbox/async");

  console.log("\nВсе файлы проекта:");
  console.log(syncFiles.getAllFiles());
}

main().catch((error) => {
  console.error("Ошибка:", error.message);
  process.exitCode = 1;
});
