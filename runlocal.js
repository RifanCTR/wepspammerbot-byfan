const { spawn } = require("child_process");

console.log(" Menyalakan Bot SPAMMER...\n");

const bot = spawn("npm", ["start"], {
  cwd: "./Public/Discord",
  shell: true,
  stdio: "inherit"
});

const hooks = spawn("npm", ["start"], {
  cwd: "./Public/Discord-WebHooks",
  shell: true,
  stdio: "inherit"
});

process.on("SIGINT", () => {
  console.log("\n Mematikan semua server...");
  bot.kill();
  hooks.kill();
  process.exit();
});