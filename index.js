const dotenv = require("dotenv");
const fs = require("node:fs");
const path = require("node:path");

const { checkAccess, hasEnoughMemory } = require("./os");

const { hashAllPasswords } = require("./passwords");
const { processUsers } = require("./use");

const { getAllFiles } = require("./modules/fileSystem");

function configureEnvironment() {
  const envPath = path.join(__dirname, ".env");

  const personalEnv = fs.existsSync(envPath)
    ? envPath
    : path.join(__dirname, ".env.example");

  const personalConfig = dotenv.config({
    path: personalEnv,
    quiet: true,
  });

  if (personalConfig.error) {
    throw personalConfig.error;
  }

  const mode = process.argv[2] || "development";

  const allowedModes = ["development", "production", "domain"];

  if (!allowedModes.includes(mode)) {
    throw new Error("Неизвестный режим запуска");
  }

  const appConfig = {};

  const modeConfig = dotenv.config({
    path: path.join(__dirname, `.env.${mode}`),
    processEnv: appConfig,
    quiet: true,
  });

  if (modeConfig.error) {
    throw modeConfig.error;
  }

  return appConfig.MODE;
}

function showStudentInfo() {
  console.log("\n=== Информация о студенте ===");

  console.log("Имя:", process.env.FIRST_NAME);
  console.log("Фамилия:", process.env.LAST_NAME);
  console.log("Группа:", process.env.GROUP_NUMBER);
  console.log("Номер по списку:", process.env.LIST_NUMBER);
  console.log("Права доступа:", process.env.MODE);
}

async function main() {
  const currentMode = configureEnvironment();

  console.log("Режим приложения:", currentMode);

  showStudentInfo();

  console.log("\n=== Операционная система ===");

  checkAccess();

  console.log("Свободно больше 4 ГБ:", hasEnoughMemory());

  console.log("\n=== Файловая система ===");

  console.log(getAllFiles());

  console.log("\n=== Хеширование паролей ===");

  await hashAllPasswords();

  console.log("\n=== Работа с пользователями ===");

  await processUsers();

  console.log("\nПрограмма успешно завершена.");
}

main().catch((error) => {
  console.error("Ошибка:", error.message);

  process.exitCode = 1;
});
