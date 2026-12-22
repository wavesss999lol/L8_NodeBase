require("dotenv").config();

console.log("Информация о студенте");

console.log("Имя:", process.env.FIRST_NAME);
console.log("Фамилия:", process.env.LAST_NAME);
console.log("Группа:", process.env.GROUP_NUMBER);
console.log("Номер по списку:", process.env.LIST_NUMBER);

const { hasEnoughMemory, checkAccess } = require("./os");

checkAccess();

console.log("Свободно больше 4 ГБ:", hasEnoughMemory());

const dotenv = require("dotenv");

const mode = process.argv[2] || "development";

const appConfig = {};

dotenv.config({
  path: `.env.${mode}`,
  processEnv: appConfig,
});

console.log("Текущий режим работы:", appConfig.MODE);
