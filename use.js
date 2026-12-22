const { loadData } = require("./modules/loadData");

const { sortStrings } = require("./modules/sortStrings");

const { createFolder, writeFile } = require("./modules/fileSystemAsync");

const USERS_URL = "https://jsonplaceholder.typicode.com/users";

async function processUsers() {
  console.log("\nНачало загрузки пользователей");

  const result = loadData(USERS_URL);

  console.log("Загрузка:", result.isLoading);

  await result.ready;

  console.log("Загрузка:", result.isLoading);

  if (result.error) {
    throw result.error;
  }

  const sortedUsers = sortStrings(result.data, (user) => user.name);

  const names = sortedUsers.map((user) => user.name);

  const emails = sortedUsers.map((user) => user.email);

  await createFolder("users");

  await Promise.all([
    writeFile("users/names.txt", names.join("\n")),

    writeFile("users/emails.txt", emails.join("\n")),
  ]);

  console.log("\nОтсортированные пользователи:");

  console.table(
    sortedUsers.map((user) => ({
      name: user.name,
      email: user.email,
    })),
  );

  console.log("Файлы успешно созданы.");
}

if (require.main === module) {
  processUsers().catch((error) => {
    console.error("Ошибка:", error.message);
    process.exitCode = 1;
  });
}

module.exports = { processUsers };
