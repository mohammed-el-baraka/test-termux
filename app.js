/* =========================================================
   Antigravity CLI (agy) — Interactive Demos & Reference
   ========================================================= */
(() => {
  "use strict";

  document.documentElement.classList.add("js");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- 1. Terminal Demos ---------------- */
  const DEMOS = {
    interactive: {
      mode: "mode: auto",
      meta: "ctx 18k/1M · sandbox: on",
      lines: [
        '<div class="t-line"><span class="t-prompt">$</span> <span class="t-cmd">agy --mode=auto</span></div>',
        '<div class="t-line t-dim">Loaded GEMINI.md · 3 skills · 2 MCP servers</div>',
        '<div class="t-line">&nbsp;</div>',
        '<div class="t-line"><span class="t-cyan">&gt;</span> Fix the race condition in <span class="t-purple">@src/queue.ts</span> and run npm test</div>',
        '<div class="t-line t-dim">⠋ Reading src/queue.ts, tests/queue.test.ts...</div>',
        '<div class="t-line"><span class="t-amber">⚡ edit_file</span> src/queue.ts <span class="t-dim">(auto-approved in workspace)</span></div>',
        '<div class="t-line"><span class="t-amber">⚡ run_command</span> npm test <span class="t-dim">(sandboxed)</span></div>',
        '<div class="t-line t-green">✓ 24 passed, 0 failed (1.4s)</div>',
        '<div class="t-line">&nbsp;</div>',
        '<div class="t-line">Replaced the shared lock check with an atomic queue pop. All 24 tests pass.</div>'
      ]
    },
    plan: {
      mode: "mode: plan",
      meta: "read-only · artifact review",
      lines: [
        '<div class="t-line"><span class="t-cyan">&gt;</span> <span class="t-cmd">/plan</span> Migrate session store from memory to Redis</div>',
        '<div class="t-line t-dim">⠋ Exploring src/auth/ and config/env.ts...</div>',
        '<div class="t-line"><span class="t-purple">📄 Artifact</span> Implementation Plan <span class="t-dim">(press Ctrl+R to review)</span></div>',
        '<div class="t-line t-dim">  1. Add ioredis client wrapper in src/lib/redis.ts</div>',
        '<div class="t-line t-dim">  2. Swap SessionStore interface in src/auth/store.ts</div>',
        '<div class="t-line t-dim">  3. Add fallback &amp; integration tests in tests/session.test.ts</div>',
        '<div class="t-line">&nbsp;</div>',
        '<div class="t-line"><span class="t-green">Approve plan?</span> [y/n] · Press <kbd>Shift</kbd>+<kbd>Tab</kbd> to switch to auto</div>'
      ]
    },
    headless: {
      mode: "headless (-p)",
      meta: "non-interactive · json-schema",
      lines: [
        '<div class="t-line"><span class="t-prompt">$</span> <span class="t-cmd">git diff --staged | agy -p "Review for security bugs" --output-format json</span></div>',
        '<div class="t-line t-dim">Running single-turn headless evaluation...</div>',
        '<div class="t-line">{</div>',
        '<div class="t-line">  <span class="t-cyan">"status"</span>: <span class="t-green">"ok"</span>,</div>',
        '<div class="t-line">  <span class="t-cyan">"findings"</span>: [</div>',
        '<div class="t-line">    { <span class="t-cyan">"file"</span>: <span class="t-amber">"api/login.ts"</span>, <span class="t-cyan">"issue"</span>: <span class="t-amber">"Missing rate-limit header"</span> }</div>',
        '<div class="t-line">  ]</div>',
        '<div class="t-line">}</div>'
      ]
    },
    swarm: {
      mode: "swarm · 3 workers",
      meta: "Alt+S: live board",
      lines: [
        '<div class="t-line"><span class="t-cyan">&gt;</span> <span class="t-cmd">/swarm</span> Refactor all API handlers to Zod validation and verify</div>',
        '<div class="t-line t-purple">🐝 Swarm started · coordinator + 3 workers</div>',
        '<div class="t-line">  <span class="t-green">●</span> worker-auth    <span class="t-dim">working on routes/auth.ts</span></div>',
        '<div class="t-line">  <span class="t-green">●</span> worker-billing <span class="t-dim">working on routes/billing.ts</span></div>',
        '<div class="t-line">  <span class="t-cyan">●</span> verifier       <span class="t-dim">waiting to run npm run typecheck &amp;&amp; npm test</span></div>',
        '<div class="t-line">&nbsp;</div>',
        '<div class="t-line t-dim">Press Alt+S to open the full-screen Swarm Board</div>'
      ]
    }
  };

  const termBody = $("#term-body");
  const termModeBadge = $("#term-mode-badge");
  const termCtxMeta = $("#term-ctx-meta");

  function renderDemo(key) {
    const d = DEMOS[key];
    if (!d || !termBody) return;
    termBody.innerHTML = d.lines.join("");
    termModeBadge.textContent = d.mode;
    termCtxMeta.textContent = d.meta;
  }

  $$(".term-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".term-tab").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderDemo(btn.dataset.demo);
    });
  });
  renderDemo("interactive");

  /* ---------------- 2. Execution Modes ---------------- */
  const MODES = {
    auto: {
      title: "auto — Sandboxed Autonomy",
      desc: "The sweet spot for daily engineering. Approves workspace edits and reads outside the workspace automatically, runs shell commands inside the OS terminal sandbox, and evaluates out-of-sandbox commands so only risky or irreversible actions prompt you.",
      bullets: [
        "Auto-approves workspace file edits & reads",
        "Runs terminal commands inside OS containment rings",
        "Prompts only for risky or irreversible out-of-sandbox actions",
        "Launch with: agy --mode=auto"
      ]
    },
    "accept-edits": {
      title: "accept-edits — Fast File Coding",
      desc: "Automatically approves file edits inside your workspace while still asking for confirmation before executing shell commands, web requests, or MCP tools.",
      bullets: [
        "Zero friction for multi-file code edits",
        "Keeps manual approval on bash/shell commands",
        "Great when you want to run tests or deploys yourself",
        "Launch with: agy --mode=accept-edits"
      ]
    },
    plan: {
      title: "plan — Read-Only Architecture",
      desc: "Restricts the agent to exploring your codebase, clarifying requirements, and drafting a structured Implementation Plan artifact before writing a single line of code.",
      bullets: [
        "Explores files and symbols without modifying anything",
        "Produces a reviewable Implementation Plan artifact",
        "Switch to auto or accept-edits once you approve",
        "Launch with: agy --mode=plan (or type /plan)"
      ]
    },
    default: {
      title: "default — Explicit Review",
      desc: "Standard interactive mode (`request-review`). Prompts before file writes, bash commands, web calls, or MCP tools unless covered by an allow rule in your settings.",
      bullets: [
        "Step-by-step confirmation on writes and commands",
        "Respects allow/ask/deny rules in settings.json",
        "Ideal for unfamiliar repos or sensitive production configs",
        "Cycle anytime with Shift + Tab"
      ]
    }
  };

  const modeDetail = $("#mode-detail");
  function renderMode(key) {
    const m = MODES[key];
    if (!m || !modeDetail) return;
    modeDetail.innerHTML = `
      <h3>${m.title}</h3>
      <p>${m.desc}</p>
      <ul class="mode-bullets">${m.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
    `;
  }

  $$(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".mode-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderMode(btn.dataset.mode);
    });
  });
  renderMode("auto");

  /* ---------------- 3. Reference Explorer ---------------- */
  const REF_DATA = {
    slash: [
      { cmd: "/plan [task]", cat: "Planning & Reasoning", desc: "Explore the codebase, clarify requirements, and draft a reviewable Implementation Plan." },
      { cmd: "/grill-me [task]", cat: "Planning & Reasoning", desc: "Have the agent interview you one question at a time with recommended answers before starting." },
      { cmd: "/goal <objective>", cat: "Planning & Reasoning", desc: "Run autonomously until the goal is verified complete without intermediate pauses." },
      { cmd: "/boost <task>", cat: "Planning & Reasoning", desc: "Run on-demand multi-agent deep reasoning loops (paid plans)." },
      { cmd: "/swarm <task>", cat: "Planning & Reasoning", desc: "Run a swarm of named workers and a verifier coordinating on a shared board." },
      { cmd: "/swarm board", cat: "Planning & Reasoning", desc: "Open the live swarm board full screen (Alt+S)." },
      { cmd: "/teamwork <task>", cat: "Planning & Reasoning", desc: "Launch collaborative multi-agent teams for long-horizon projects (paid plans)." },
      { cmd: "/compact [message]", cat: "Conversations", desc: "Summarize earlier turns into a compaction checkpoint to free up context." },
      { cmd: "/rewind (/undo)", cat: "Conversations", desc: "Roll back your conversation history and edits to a previous message." },
      { cmd: "/fork [project_id]", cat: "Conversations", desc: "Branch the current conversation into a parallel session." },
      { cmd: "/resume (/switch)", cat: "Conversations", desc: "Open the conversation picker overlay to load previous threads." },
      { cmd: "/rename <name>", cat: "Conversations", desc: "Rename the current session thread." },
      { cmd: "/agents", cat: "Tools & Tasks", desc: "Open the Agent Manager panel to switch custom agents and monitor background subagents." },
      { cmd: "/tasks", cat: "Tools & Tasks", desc: "Open the Task Manager panel to monitor background shell execution logs." },
      { cmd: "/schedule <when> <task>", cat: "Tools & Tasks", desc: "Set a one-shot timer or recurring cron schedule that wakes the agent." },
      { cmd: "/browser <task>", cat: "Tools & Tasks", desc: "Delegate web browsing, UI verification, and in-browser debugging to the browser subagent." },
      { cmd: "/learn [instruction]", cat: "Tools & Tasks", desc: "Capture session corrections as persistent rules or skills." },
      { cmd: "/skills [reload]", cat: "Tools & Tasks", desc: "Browse loaded local and global Agent Skills or reload from disk." },
      { cmd: "/mcp", cat: "Tools & Tasks", desc: "Open the Model Context Protocol (MCP) server manager." },
      { cmd: "/hooks", cat: "Tools & Tasks", desc: "Browse active pre-flight/post-format script hooks." },
      { cmd: "/plugin (/plugins)", cat: "Tools & Tasks", desc: "Open the Plugins Manager or run install/uninstall/enable/disable." },
      { cmd: "/artifact", cat: "Tools & Tasks", desc: "Open the Artifact Review panel." },
      { cmd: "/config (/settings)", cat: "Config & Utilities", desc: "Open the interactive Settings Editor overlay." },
      { cmd: "/model [model] [prompt]", cat: "Config & Utilities", desc: "Choose your default reasoning model or run a single prompt on another model." },
      { cmd: "/effort [level]", cat: "Config & Utilities", desc: "Set or inspect the active model's reasoning effort (low through max)." },
      { cmd: "/permissions", cat: "Config & Utilities", desc: "Open the interactive tool permissions manager panel." },
      { cmd: "/diff", cat: "Config & Utilities", desc: "Open the interactive diff viewer for changes, turns, and commits." },
      { cmd: "/codesearch <query>", cat: "Config & Utilities", desc: "Open the interactive Code Search panel (/cs, /search)." },
      { cmd: "/context", cat: "Config & Utilities", desc: "Open the context usage visualization panel." },
      { cmd: "/btw <query>", cat: "Config & Utilities", desc: "Ask a side question in the background without interrupting the main conversation." },
      { cmd: "/voice", cat: "Config & Utilities", desc: "Talk with the agent by voice (/voice live) or dictate (/voice dictate)." },
      { cmd: "/remote-control [on/off]", cat: "Config & Utilities", desc: "Toggle Remote Control for the active terminal session." },
      { cmd: "/usage (/quota)", cat: "Config & Utilities", desc: "Display remaining model quota usage." },
      { cmd: "/clear (/new)", cat: "Config & Utilities", desc: "Clear the terminal and reset active conversation contexts." }
    ],
    keys: [
      { cmd: "Shift + Tab", cat: "Prompt Focus", desc: "Cycle execution modes: default → accept-edits → auto → plan." },
      { cmd: "Esc", cat: "Global", desc: "Close active panels, halt active agent streams, or clear empty prompts." },
      { cmd: "Esc twice", cat: "Global", desc: "Open transcript mode / chat-only rewind picker when prompt is empty." },
      { cmd: "Ctrl + C", cat: "Global", desc: "Interrupt the agent's current turn (press twice when idle to exit)." },
      { cmd: "Ctrl + D", cat: "Global", desc: "Exit the CLI session when the prompt box is empty." },
      { cmd: "Shift + Enter / Ctrl + J", cat: "Prompt Focus", desc: "Insert a clean newline without submitting." },
      { cmd: "Ctrl + V", cat: "Prompt Focus", desc: "Paste images, screenshots, or clipboard blocks directly into the prompt." },
      { cmd: "Ctrl + O", cat: "Prompt Focus", desc: "Expand or collapse detailed tool reasoning trajectories." },
      { cmd: "Ctrl + R", cat: "Prompt Focus", desc: "Open the Artifact Review panel." },
      { cmd: "Ctrl + G", cat: "Prompt Focus", desc: "Open your prompt in your external editor ($EDITOR)." },
      { cmd: "Alt + J", cat: "Subagents", desc: "Jump focus to the next subagent awaiting confirmation." },
      { cmd: "Ctrl + K", cat: "Subagents", desc: "Fast-approve the pending subagent action shown in the status alert." },
      { cmd: "Alt + S", cat: "Swarm", desc: "Open the live swarm board full screen." },
      { cmd: "F5 / F6 / F7", cat: "Voice", desc: "F5: toggle dictation · F6: live voice call / mute · F7: end live call." },
      { cmd: "y / n", cat: "Confirmations", desc: "Authorize (y) or reject (n) proposed tool calls, commands, or artifacts." }
    ],
    flags: [
      { cmd: "agy --mode <mode>", cat: "Startup Flag", desc: "Set execution mode for the session: auto, accept-edits, or plan." },
      { cmd: "agy --model <name>", cat: "Startup Flag", desc: "Select the model for the current CLI session (see agy models)." },
      { cmd: "agy --effort <level>", cat: "Startup Flag", desc: "Set reasoning effort (low through max, depending on model)." },
      { cmd: "agy -p \"<prompt>\"", cat: "Headless", desc: "Run a single prompt non-interactively and print the response (--print)." },
      { cmd: "--output-format <fmt>", cat: "Headless", desc: "Output format in print mode: text, json, or stream-json." },
      { cmd: "--json-schema <schema>", cat: "Headless", desc: "Enforce structured JSON output matching a schema string or file path." },
      { cmd: "agy -c / --conversation <id>", cat: "Sessions", desc: "Continue the most recent conversation (-c) or resume a specific ID." },
      { cmd: "agy --sandbox", cat: "Security", desc: "Run in a terminal sandbox with OS containment restrictions enabled." },
      { cmd: "agy --remote-control", cat: "Remote", desc: "Create a Remote Control connection for the CLI session on startup." },
      { cmd: "agy --remote-agent", cat: "Remote", desc: "Run the session's conversations on Remote Agents." },
      { cmd: "agy remote-control start", cat: "Subcommand", desc: "Start the Remote Control background daemon (also status, stop)." },
      { cmd: "agy mic-serve", cat: "Subcommand", desc: "Stream your local microphone to an Antigravity CLI session over SSH." },
      { cmd: "agy mcp <action>", cat: "Subcommand", desc: "Manage MCP servers: add, remove, list, enable, disable." },
      { cmd: "agy plugin <action>", cat: "Subcommand", desc: "Manage plugins: install, uninstall, list, enable, disable." },
      { cmd: "agy conversations <action>", cat: "Subcommand", desc: "List, clean, or compact saved conversations." },
      { cmd: "agy acp", cat: "Subcommand", desc: "Start the Agent Client Protocol (ACP) stdio server." },
      { cmd: "agy usage [--json]", cat: "Subcommand", desc: "Show your model quota without starting the TUI." },
      { cmd: "agy update", cat: "Subcommand", desc: "Update Antigravity CLI to the latest version." }
    ]
  };

  let activeRefTab = "slash";
  let activeCat = "all";
  let searchQuery = "";

  const refTbody = $("#ref-tbody");
  const refTheadRow = $("#ref-thead-row");
  const refPills = $("#ref-pills");
  const refSearch = $("#ref-search");

  function renderRefTable() {
    if (!refTbody) return;
    const rows = REF_DATA[activeRefTab] || [];
    const q = searchQuery.trim().toLowerCase();

    if (refTheadRow) {
      const firstCol = activeRefTab === "slash" ? "Command" : activeRefTab === "keys" ? "Shortcut" : "Flag / Subcommand";
      refTheadRow.innerHTML = `<th>${firstCol}</th><th>Category</th><th>Purpose</th>`;
    }
    if (refPills) {
      refPills.style.display = activeRefTab === "slash" ? "flex" : "none";
    }

    const filtered = rows.filter((r) => {
      const catOk = activeRefTab !== "slash" || activeCat === "all" || r.cat === activeCat;
      const qOk = !q || r.cmd.toLowerCase().includes(q) || r.cat.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (!filtered.length) {
      refTbody.innerHTML = `<tr><td colspan="3" style="color:var(--muted);text-align:center;padding:2rem;">No matching entries found.</td></tr>`;
      return;
    }

    refTbody.innerHTML = filtered
      .map(
        (r) => `<tr>
          <td><code>${r.cmd}</code></td>
          <td><span class="cat-tag">${r.cat}</span></td>
          <td style="color:var(--muted)">${r.desc}</td>
        </tr>`
      )
      .join("");
  }

  $$(".ref-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".ref-tab").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeRefTab = btn.dataset.ref;
      renderRefTable();
    });
  });

  $$(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      renderRefTable();
    });
  });

  if (refSearch) {
    refSearch.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderRefTable();
    });
  }
  renderRefTable();

  /* ---------------- 4. Config Presets ---------------- */
  const PRESETS = {
    balanced: {
      $schema: "https://antigravity.google/schemas/v1/settings.json",
      agentMode: "auto",
      toolPermission: "proceed-in-sandbox",
      enableTerminalSandbox: true,
      colorScheme: "tokyo night",
      usageIndicators: ["context", "quota"],
      notifications: true
    },
    strict: {
      $schema: "https://antigravity.google/schemas/v1/settings.json",
      agentMode: "plan",
      toolPermission: "strict",
      enableTerminalSandbox: true,
      allowNonWorkspaceAccess: false,
      artifactReviewPolicy: "asks-for-review",
      colorScheme: "adaptive",
      lightColorScheme: "light",
      darkColorScheme: "tokyo night"
    },
    power: {
      $schema: "https://antigravity.google/schemas/v1/settings.json",
      agentMode: "auto",
      toolPermission: "proceed-in-sandbox",
      enableTerminalSandbox: true,
      editorMode: "vim",
      vimInsertFirst: true,
      altScreenMode: "always",
      queuedMessages: "send-immediately",
      verbosity: "medium",
      usageIndicators: ["context", "quota", "reset"],
      colorScheme: "tokyo night"
    }
  };

  const jsonPreview = $("#json-preview");
  const copyJsonBtn = $("#copy-json-btn");
  let currentJsonText = "";

  function renderPreset(key) {
    const obj = PRESETS[key];
    if (!obj || !jsonPreview) return;
    currentJsonText = JSON.stringify(obj, null, 2);
    jsonPreview.textContent = currentJsonText;
  }

  $$(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".preset-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderPreset(btn.dataset.preset);
    });
  });
  renderPreset("balanced");

  /* ---------------- 5. Copy Buttons ---------------- */
  function flashCopied(btn, original = "Copy") {
    btn.textContent = "Copied!";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("copied");
    }, 1500);
  }

  $$(".copy-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      navigator.clipboard?.writeText(btn.dataset.copy).then(() => flashCopied(btn, "Copy"));
    });
  });

  if (copyJsonBtn) {
    copyJsonBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(currentJsonText).then(() => flashCopied(copyJsonBtn, "Copy JSON"));
    });
  }

  /* ---------------- 6. Nav, Subnav & Reveal ---------------- */
  const burger = $("#burger");
  const navLinks = $("#gnav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    $$("a", navLinks).forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  const subnav = $("#subnav");
  if (subnav) {
    window.addEventListener(
      "scroll",
      () => {
        subnav.classList.toggle("show", window.scrollY > 360);
      },
      { passive: true }
    );
  }

  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
