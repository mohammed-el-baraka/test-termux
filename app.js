const cpuVal = document.getElementById("cpu-val");
const cpuBar = document.getElementById("cpu-bar");
const memVal = document.getElementById("mem-val");
const memBar = document.getElementById("mem-bar");
const tempVal = document.getElementById("temp-val");
const refreshBtn = document.getElementById("refresh-btn");
const serviceList = document.getElementById("service-list");
const terminalOutput = document.getElementById("terminal-output");
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");

function updateMetrics() {
  const cpu = Math.floor(14 + Math.random() * 48);
  const memGb = (2.6 + Math.random() * 2.2).toFixed(1);
  const memPct = Math.round((parseFloat(memGb) / 8.0) * 100);
  const temp = Math.floor(32 + Math.random() * 9);

  cpuVal.textContent = `${cpu}%`;
  cpuBar.style.width = `${cpu}%`;
  memVal.textContent = `${memGb} / 8.0 GB`;
  memBar.style.width = `${memPct}%`;
  tempVal.textContent = `87% • ${temp}°C`;
}

refreshBtn.addEventListener("click", updateMetrics);

serviceList.addEventListener("click", (event) => {
  const btn = event.target.closest(".toggle-btn");
  if (!btn) return;
  const isActive = btn.classList.toggle("active");
  btn.textContent = isActive ? "active" : "stopped";
});

const commands = {
  help: "Available commands: help, neofetch, ps, df, date, clear",
  neofetch:
    "OS: Linux Mobile Lab (aarch64)\nKernel: 6.6.18-mobile\nShell: zsh 5.9\nMemory: 3.1GiB / 8.0GiB",
  ps: "PID   TTY      TIME CMD\n  102 ?        00:01:12 sshd\n  244 ?        00:03:45 dockerd\n  418 pts/0    00:00:01 zsh",
  df: "Filesystem      Size  Used Avail Use% Mounted on\n/dev/root       128G   42G   86G  33% /",
  date: () => new Date().toUTCString(),
};

function appendLine(text, className) {
  const div = document.createElement("div");
  div.className = className;
  div.textContent = text;
  terminalOutput.appendChild(div);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const raw = terminalInput.value.trim();
  if (!raw) return;

  const cmd = raw.toLowerCase();
  const line = document.createElement("div");
  line.className = "term-line";
  line.innerHTML = `<span class="prompt">lab@mobile:~$</span> `;
  line.appendChild(document.createTextNode(raw));
  terminalOutput.appendChild(line);

  if (cmd === "clear") {
    terminalOutput.innerHTML = "";
  } else if (commands[cmd]) {
    const out = typeof commands[cmd] === "function" ? commands[cmd]() : commands[cmd];
    appendLine(out, "term-out");
  } else {
    appendLine(`zsh: command not found: ${raw}`, "term-out");
  }

  terminalInput.value = "";
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
});
