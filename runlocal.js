const { spawn } = require("child_process");

const c = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  white: "\x1b[37m"
};

const ts = () => {
  const d = new Date();
  return `[${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}]`;
};

console.log(`\n${c.cyan}${c.bright}┌────────────────────────────────────────────────────────┐${c.reset}`);
console.log(`${c.cyan}${c.bright}│${c.reset}  ${c.green}${c.bright}⚡ INITIALIZING LOCAL SERVER ENVIRONMENT${c.reset}              ${c.cyan}${c.bright}│${c.reset}`);
console.log(`${c.cyan}${c.bright}│${c.reset}  ${c.dim}System: Node.js | Shell: Cross-Platform${c.reset}             ${c.cyan}${c.bright}│${c.reset}`);
console.log(`${c.cyan}${c.bright}└────────────────────────────────────────────────────────┘${c.reset}\n`);

const processes = [
  { name: "Web Server  ", port: 8080, cmd: "npx", args: ["serve", "-p", "8080", "."], cwd: ".", color: c.magenta },
  { name: "Discord Bot ", port: 3000, cmd: "npm", args: ["start"], cwd: "./Public/Discord", color: c.blue },
  { name: "Webhooks API", port: 3001, cmd: "npm", args: ["start"], cwd: "./Public/Discord-WebHooks", color: c.yellow }
];

const children = [];

processes.forEach((proc) => {
  const child = spawn(proc.cmd, proc.args, {
    cwd: proc.cwd,
    shell: true,
    stdio: "pipe" 
  });

  children.push(child);

  child.stdout.on("data", (data) => {
    const lines = data.toString().trim().split('\n');
    lines.forEach(line => {
      if (line.trim() !== '') {
        console.log(`${c.dim}${ts()}${c.reset} ${proc.color}${c.bright}[${proc.name}]${c.reset} ${line}`);
      }
    });
  });

  child.stderr.on("data", (data) => {
    const lines = data.toString().trim().split('\n');
    lines.forEach(line => {
      if (line.trim() !== '') {
        console.log(`${c.dim}${ts()}${c.reset} ${c.red}[${proc.name} ERR]${c.reset} ${c.red}${line}${c.reset}`);
      }
    });
  });

  child.on("spawn", () => {
    setTimeout(() => {
      console.log(`${c.dim}${ts()}${c.reset} ${c.green}● ${c.bright}[ONLINE]${c.reset}  ${proc.name} (Port ${proc.port})`);
    }, 500); 
  });

  child.on("close", (code) => {
    console.log(`${c.dim}${ts()}${c.reset} ${c.red}○ ${c.bright}[OFFLINE]${c.reset} ${proc.name} (Berhenti)`);
  });
});

// Tampilan bawah
setTimeout(() => {
  console.log(`\n${c.cyan}${c.bright}──────────────────────────────────────────────────────────${c.reset}`);
  console.log(`${c.cyan}${c.bright}» ${c.reset}${c.white}Buka browser: ${c.green}${c.bright}http://localhost:8080${c.reset}`);
  console.log(`${c.cyan}${c.bright}» ${c.reset}${c.white}Hentikan semua: ${c.red}${c.bright}Ctrl + C${c.reset}`);
  console.log(`${c.cyan}${c.bright}──────────────────────────────────────────────────────────${c.reset}\n`);
}, 1500);

// Handle Ctrl + C
process.on("SIGINT", () => {
  console.log(`\n${c.yellow}${c.bright}[!] Menerima perintah terminasi...${c.reset}`);
  children.forEach((child) => child.kill());
  setTimeout(() => {
    console.log(`${c.red}${c.bright}[X] Server Local Off. Sistem dimatikan.${c.reset}\n`);
    process.exit();
  }, 500);
});