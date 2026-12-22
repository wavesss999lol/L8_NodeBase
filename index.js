require("dotenv").config();

console.log("Информация о студенте");

console.log("Имя:", process.env.FIRST_NAME);
console.log("Фамилия:", process.env.LAST_NAME);
console.log("Группа:", process.env.GROUP_NUMBER);
console.log("Номер по списку:", process.env.LIST_NUMBER);

const { hasEnoughMemory, checkAccess } = require("./os");

checkAccess();

console.log("Свободно больше 4 ГБ:", hasEnoughMemory());
