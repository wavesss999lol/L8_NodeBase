const os = require("node:os");

const BYTES_IN_GB = 1024 ** 3;
const MIN_FREE_MEMORY = 4;

function showSystemInfo() {
  console.log("\nИнформация об операционной системе");

  console.log("Платформа:", os.platform());

  console.log(
    "Свободная память:",
    (os.freemem() / BYTES_IN_GB).toFixed(2),
    "ГБ",
  );

  console.log("Домашняя директория:", os.homedir());
  console.log("Имя компьютера:", os.hostname());
  console.log("Название ОС:", os.type());
  console.log("Пользователь:", os.userInfo().username);

  console.log("Сетевые интерфейсы:");
  console.dir(os.networkInterfaces(), { depth: null });
}

function hasEnoughMemory() {
  const freeMemory = os.freemem() / BYTES_IN_GB;

  return freeMemory > MIN_FREE_MEMORY;
}

function checkAccess() {
  if (process.env.MODE === "admin") {
    showSystemInfo();
  } else {
    console.log("Недостаточно прав для просмотра информации.");
  }
}

module.exports = {
  hasEnoughMemory,
  checkAccess,
};
