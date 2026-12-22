const bcrypt = require("bcrypt");

const { performance } = require("node:perf_hooks");
const { randomBytes } = require("node:crypto");

const PASSWORD_COUNT = 13;
const SALT_ROUNDS = 10;

async function hashPassword(password, index) {
  const startTime = performance.now();

  const hash = await bcrypt.hash(password, SALT_ROUNDS);

  const endTime = performance.now();

  const duration = endTime - startTime;

  console.log(`Пароль №${index + 1}: ${duration.toFixed(2)} мс`);

  return {
    number: index + 1,
    hash,
    duration,
  };
}

async function hashAllPasswords() {
  const passwords = Array.from({ length: PASSWORD_COUNT }, () =>
    randomBytes(16).toString("hex"),
  );

  const startTime = performance.now();

  const tasks = passwords.map((password, index) => {
    return hashPassword(password, index);
  });

  const results = await Promise.all(tasks);

  const totalTime = performance.now() - startTime;

  console.log("\nРезультаты хеширования:");

  console.table(
    results.map((result) => ({
      number: result.number,
      time: result.duration.toFixed(2),
      hash: result.hash,
    })),
  );

  console.log(`Общее время: ${totalTime.toFixed(2)} мс`);

  console.log(
    "\nВывод: все 13 задач были запущены без ожидания " +
      "завершения предыдущих. Асинхронный bcrypt использует " +
      "пул рабочих потоков libuv. При стандартном размере " +
      "пула 4 задачи могут завершаться группами. " +
      "Остальные задачи ожидают освобождения потоков, " +
      "поэтому время их выполнения различается.",
  );

  return results;
}

if (require.main === module) {
  hashAllPasswords().catch((error) => {
    console.error("Ошибка:", error.message);
    process.exitCode = 1;
  });
}

module.exports = { hashAllPasswords };
