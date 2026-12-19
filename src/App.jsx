// src/App.jsx
import { useEffect, useState } from "react";

/* ============ 1. YOUR CONTENT (edit here) ============ */

const GITHUB_URL = "https://github.com/Sharitah-Nanteza";
const LINKEDIN_URL = "https://www.linkedin.com/in/sharitah-nanteza-3754713a3/";
const EMAIL = "nantezasharitah@gmail.com";

// Phone / WhatsApp. Replace the X's with your number and the buttons appear.
// Example: for 0772 123 456 use "+256 772 123 456" and "256772123456".
const PHONE_DISPLAY = "+256 7XX XXX XXX"; // how the number is shown on the page
const WHATSAPP_NUMBER = "2567XXXXXXXX"; // digits only: 256, then your number without the first 0
const HAS_PHONE = !WHATSAPP_NUMBER.includes("X");

// Get a free key at https://web3forms.com (it is emailed to you).
// Paste it between the quotes. It is safe to keep in this file.
const WEB3FORMS_KEY = "PASTE_YOUR_ACCESS_KEY_HERE";

// How your photo is cropped. Change these three numbers to adjust it.
const PHOTO_ZOOM = 1; // 1 = no zoom, bigger = closer
const PHOTO_FOCUS_X = 50; // where your face is, left to right (0 to 100)
const PHOTO_FOCUS_Y = 50; // where your face is, top to bottom (0 to 100)

const roles = [
  "front-end interfaces people enjoy using.",
  "AI-powered tools for real problems.",
  "systems that work even without internet.",
];

// The hackathon record strip under the hero.
const awards = [
  {
    medal: "🥇",
    place: "1st place",
    project: "bagga",
    note: "Hackathon winner", // add the hackathon's name here
    tone: "gold",
  },
  {
    medal: "🥉",
    place: "3rd place",
    project: "Bridge",
    note: "Hackathon podium", // add the hackathon's name here
    tone: "bronze",
  },
  {
    medal: "💚",
    place: "Competed",
    project: "Sukaalife",
    note: "Girl Code Hackathon · front-end developer",
    tone: "emerald",
  },
];

// Only list skills a project backs up. The skill map shows exactly which ones.
const skills = [
  { name: "Python", group: "Backend & AI" },
  { name: "AI integration", group: "Backend & AI" },
  { name: "Node.js", group: "Backend & AI" },
  { name: "Express", group: "Backend & AI" },
  { name: "MongoDB", group: "Backend & AI" },
  { name: "Africa's Talking APIs", group: "Backend & AI" },
  { name: "USSD, SMS & Voice", group: "Backend & AI" },
  { name: "JavaScript", group: "Front-end" },
  { name: "React", group: "Front-end" },
  { name: "Vue.js", group: "Front-end" },
  { name: "TypeScript", group: "Front-end" },
  { name: "HTML & CSS", group: "Front-end" },
  { name: "Tailwind CSS", group: "Front-end" },
];

// tone can be "gold", "bronze", "emerald" or "" (plain).
// badge, hard and live are optional. Fill them in and they appear on the card.
const projects = [
  {
    title: "bagga",
    badge: "🥇 1st place · Hackathon",
    tone: "gold",
    blurb:
      "A multi-channel event operations and real-time attendee engagement platform, using USSD, SMS, voice and airtime, with AI. It won first place at a recent hackathon.",
    hard: "",
    skills: [
      "AI integration",
      "Africa's Talking APIs",
      "USSD, SMS & Voice",
      "HTML & CSS",
    ],
    link: `${GITHUB_URL}/bagga`,
    live: "",
  },
  {
    title: "Bridge",
    badge: "🥉 3rd place · Hackathon",
    tone: "bronze",
    blurb:
      "An offline digital safety and legal policy helpline. People reach it through USSD, voice and SMS, so it works without internet. It placed third at its hackathon.",
    hard: "",
    skills: ["Python", "Africa's Talking APIs", "USSD, SMS & Voice"],
    link: `${GITHUB_URL}/Bridge`,
    live: "",
  },
  {
    title: "Sukaalife",
    badge: "Girl Code Hackathon · Team project",
    tone: "emerald",
    blurb:
      "A one-stop web app for diabetic care, built with a team at the Girl Code hackathon. I built the front end.",
    hard: "",
    skills: ["TypeScript"], // add the front-end tools you used here
    link: "https://github.com/Zion-Naluwooza/sukaalife",
    live: "",
  },
  {
    title: "Nyondo Stock",
    badge: "",
    tone: "",
    blurb:
      "A hardware stock and sales management system with a Node.js and Express backend, a MongoDB database and Pug views.",
    hard: "",
    skills: ["Node.js", "Express", "MongoDB", "JavaScript"],
    link: `${GITHUB_URL}/Nyondo-stock-project`,
    live: "",
  },
  {
    title: "WeBuy",
    badge: "",
    tone: "",
    blurb:
      "A modern web app interface built with Vue.js, with single-page routing and dynamic components.",
    hard: "",
    skills: ["Vue.js", "JavaScript"],
    link: `${GITHUB_URL}/WeBuy`,
    live: "",
  },
  {
    title: "Codveda Internship Projects",
    badge: "Internship",
    tone: "",
    blurb:
      "Front-end projects from my internship, focused on responsive layouts, clean CSS and user-friendly interfaces.",
    hard: "",
    skills: ["HTML & CSS"],
    link: `${GITHUB_URL}/codevedaInternship`,
    live: "",
  },
  {
    title: "This Portfolio",
    badge: "You're looking at it",
    tone: "emerald",
    blurb:
      "Built with React and Tailwind CSS, including the USSD phone simulator in the hero and the Ask box.",
    hard: "",
    skills: ["React", "JavaScript", "Tailwind CSS"],
    link: `${GITHUB_URL}/portfolio`,
    live: "", // add your Vercel link here after deploying
  },
];

// Add dates when you have them.
const experience = [
  {
    role: "Front-End Development Intern",
    org: "Codveda Technologies",
    detail:
      "Built responsive, user-friendly web interfaces and strengthened my practical development skills.",
  },
  {
    role: "Software Engineering & AI Program",
    org: "Turing College",
    detail:
      "Building practical projects with Python, APIs and LLMs while sharpening problem-solving skills.",
  },
];

const suggestions = [
  "Did she win any hackathons?",
  "What has she built?",
  "What are her skills?",
  "Is she open to internships?",
  "Tell me about bagga",
];

/* ============ 2. LOOK & FEEL HELPERS ============ */

const badgeStyle = {
  gold: "bg-amber-400/15 text-amber-300 border-amber-400/40",
  bronze: "bg-orange-400/15 text-orange-300 border-orange-400/40",
  emerald: "bg-emerald-400/15 text-emerald-300 border-emerald-400/40",
  "": "bg-white/5 text-slate-300 border-white/10",
};

const cardStyle = {
  gold: "border-amber-400/50 shadow-lg shadow-amber-500/10",
  bronze: "border-orange-400/50 shadow-lg shadow-orange-500/10",
  emerald: "border-emerald-400/30",
  "": "border-white/10",
};

const awardStyle = {
  gold: "from-amber-500/25 to-amber-500/5 border-amber-400/40",
  bronze: "from-orange-500/25 to-orange-500/5 border-orange-400/40",
  emerald: "from-emerald-500/25 to-teal-500/5 border-emerald-400/40",
};

function useTypewriter(words) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const delay = deleting ? 30 : 70;
    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setTimeout(() => setDeleting(true), 1400);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % words.length);
        return;
      }
      setText(
        deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)
      );
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        <span className="bg-linear-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      <div className="mt-3 h-1 w-16 rounded-full bg-amber-400" />
      {subtitle && <p className="mt-4 text-slate-400">{subtitle}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Photo({ className = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative shrink-0 ${className}`}>
      <div className="absolute -inset-1.5 rounded-full bg-linear-to-tr from-emerald-400 via-teal-300 to-amber-300 opacity-90 blur-md" />
      {failed ? (
        <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-white/20 bg-slate-900 text-4xl font-bold text-emerald-300">
          SN
        </div>
      ) : (
        <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/30">
          <img
            src="/profile.jpg"
            alt="Sharitah Nanteza"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
            style={{
              transform: `scale(${PHOTO_ZOOM}) translate(${50 - PHOTO_FOCUS_X}%, ${50 - PHOTO_FOCUS_Y}%)`,
            }}
          />
        </div>
      )}
    </div>
  );
}

/* ============ 3. THE USSD PHONE ============ */

// Turns the current path (like ["1", "2"]) into what the phone screen shows.
function buildScreen(path) {
  const [a, b] = path;

  if (!a) {
    return {
      title: "SHARITAH NANTEZA",
      lines: [
        "Aspiring Software & AI Engineer",
        "",
        "1. Projects",
        "2. Skills",
        "3. Experience",
        "4. Contact",
      ],
      max: 4,
    };
  }

  if (a === "1") {
    if (!b) {
      return {
        title: "PROJECTS",
        lines: projects.map((p, i) => `${i + 1}. ${p.title}`),
        max: projects.length,
      };
    }
    const p = projects[Number(b) - 1];
    return {
      title: p.title.toUpperCase(),
      lines: [p.blurb, "", `Built with: ${p.skills.join(", ")}`],
      max: 0,
    };
  }

  if (a === "2") {
    const groups = [...new Set(skills.map((s) => s.group))];
    const lines = [];
    groups.forEach((g) => {
      lines.push(
        `${g}: ${skills
          .filter((s) => s.group === g)
          .map((s) => s.name)
          .join(", ")}`
      );
      lines.push("");
    });
    return { title: "SKILLS", lines, max: 0 };
  }

  if (a === "3") {
    const lines = [];
    experience.forEach((e) => {
      lines.push(`${e.role}, ${e.org}`);
      lines.push("");
    });
    return { title: "EXPERIENCE", lines, max: 0 };
  }

  const contactLines = [`Email: ${EMAIL}`];
  if (HAS_PHONE) contactLines.push("", `WhatsApp: ${PHONE_DISPLAY}`);
  contactLines.push("", "GitHub: github.com/Sharitah-Nanteza");
  return { title: "CONTACT", lines: contactLines, max: 0 };
}

function UssdPhone() {
  const [path, setPath] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const screen = buildScreen(path);

  function choose(raw) {
    const v = String(raw).trim();
    if (!v) return;
    setInput("");
    if (v === "0") {
      setError("");
      setPath((p) => p.slice(0, -1));
      return;
    }
    const n = Number(v);
    if (Number.isInteger(n) && n >= 1 && n <= screen.max) {
      setError("");
      setPath((p) => [...p, String(n)]);
    } else {
      setError("Invalid choice. Try again.");
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-xs">
      <div className="absolute -inset-4 rounded-[3rem] bg-linear-to-br from-emerald-500/30 via-teal-400/10 to-amber-400/20 blur-2xl" />
      <div className="relative rounded-[2.5rem] border-4 border-slate-600 bg-slate-900 p-4 shadow-2xl">
        <div className="mb-2 flex items-center justify-between px-2 text-[10px] text-slate-400">
          <span>USSD demo</span>
          <span>no internet needed</span>
        </div>

        <div className="min-h-[17rem] rounded-xl border border-emerald-500/40 bg-emerald-950 p-4 font-mono text-sm leading-relaxed text-emerald-300 shadow-inner">
          <p className="mb-2 font-bold text-emerald-200">{screen.title}</p>
          {screen.lines.map((line, i) => (
            <p key={i} className={line === "" ? "h-3" : ""}>
              {line}
            </p>
          ))}
          {path.length > 0 && <p className="mt-3 text-emerald-500">0. Back</p>}
          {error && <p className="mt-2 text-amber-300">{error}</p>}
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {Array.from({ length: screen.max }, (_, i) => (
            <button
              key={i}
              onClick={() => choose(i + 1)}
              className="h-9 w-9 rounded-full border border-emerald-400/50 bg-emerald-500/10 text-sm font-semibold hover:bg-emerald-400 hover:text-slate-950"
            >
              {i + 1}
            </button>
          ))}
          {path.length > 0 && (
            <button
              onClick={() => choose(0)}
              className="h-9 rounded-full border border-amber-400/50 bg-amber-500/10 px-3 text-sm font-semibold hover:bg-amber-400 hover:text-slate-950"
            >
              Back
            </button>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            choose(input);
          }}
          className="mt-3 flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            inputMode="numeric"
            placeholder="Reply with a number"
            className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400"
          />
          <button
            type="submit"
            className="rounded-lg bg-emerald-400 px-3 py-2 text-sm font-bold text-slate-950 hover:bg-emerald-300"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

/* ============ 4. ASK MY PORTFOLIO ============ */

const tokensOf = (text) => text.toLowerCase().match(/[a-z0-9]+/g) || [];
const has = (tokens, keys) => keys.some((k) => tokens.includes(k));

// Answers are built from the lists at the top of this file,
// so when you edit your projects, the answers update too.
function getAnswer(question) {
  const t = tokensOf(question);

  // a specific project, like "bagga" or "Bridge"
  const proj = projects.find((p) => {
    const key = p.title.toLowerCase().split(/\s+/)[0];
    return key !== "this" && t.includes(key);
  });
  if (proj) {
    return {
      text: `${proj.title}${proj.badge ? ` (${proj.badge})` : ""}\n${proj.blurb}\nBuilt with: ${proj.skills.join(", ")}.`,
    };
  }

  // a specific skill, like "python" or "react"
  const skill = skills.find((s) =>
    t.includes(s.name.toLowerCase().split(/[^a-z0-9]+/)[0])
  );
  if (skill) {
    const used = projects
      .filter((p) => p.skills.includes(skill.name))
      .map((p) => p.title);
    return { text: `${skill.name}: used in ${used.join(", ")}.` };
  }

  if (has(t, ["hello", "hi", "hey", "greetings"])) {
    return {
      text: "Hi! Ask me about Sharitah's projects, skills, hackathons or experience.",
    };
  }

  if (
    has(t, [
      "win", "won", "winner", "hackathon", "hackathons", "award", "awards",
      "prize", "place", "placed", "first", "third", "competition",
    ])
  ) {
    return {
      text:
        "Her hackathon record:\n" +
        awards
          .map((a) => `${a.medal} ${a.place}: ${a.project} (${a.note})`)
          .join("\n"),
    };
  }

  const wantsRole =
    has(t, [
      "hire", "hiring", "available", "availability", "opportunity",
      "opportunities", "freelance", "collaborate", "collaboration", "roles",
    ]) ||
    (has(t, ["internship", "internships", "job", "jobs"]) &&
      has(t, ["open", "looking", "available", "seeking", "want", "wants"]));
  if (wantsRole) {
    return {
      text: "Yes, she's open to internships, junior roles and collaboration. Send her a message with the form at the bottom of the page, or download her resume from the top.",
    };
  }

  if (has(t, ["resume", "cv"])) {
    return {
      text: "You can download her resume with the Resume button at the top of the page.",
    };
  }

  if (
    has(t, ["experience", "experiences", "intern", "internship", "codveda"]) &&
    !has(t, ["project", "projects", "built", "build", "made"])
  ) {
    return {
      text:
        "Her experience:\n" +
        experience.map((e) => `• ${e.role}, ${e.org}`).join("\n"),
    };
  }

  if (
    has(t, [
      "education", "study", "studying", "student", "college", "turing",
      "school", "learning", "degree", "university",
    ])
  ) {
    return {
      text: "She's in the Software Engineering & AI program at Turing College, building practical projects with Python, APIs and LLMs, on top of her front-end internship at Codveda Technologies.",
    };
  }

  // questions like "can she work as a frontend developer?"
  if (
    has(t, [
      "frontend", "front", "backend", "fullstack", "developer", "engineer",
      "programmer", "coder",
    ])
  ) {
    const front = skills
      .filter((s) => s.group === "Front-end")
      .map((s) => s.name)
      .join(", ");
    const back = skills
      .filter((s) => s.group === "Backend & AI")
      .map((s) => s.name)
      .join(", ");
    return {
      text: `Yes. She has front-end experience from her internship at Codveda Technologies and built the front end of Sukaalife.\nFront-end: ${front}\nBackend & AI: ${back}\nShe's open to internships, junior roles and collaboration.`,
    };
  }

  if (has(t, ["project", "projects", "built", "build", "made"])) {
    return {
      text:
        "Her projects:\n" +
        projects
          .filter((p) => p.title !== "This Portfolio")
          .map((p) => `• ${p.title}${p.badge ? ` (${p.badge})` : ""}`)
          .join("\n") +
        "\nAsk about any of them by name.",
    };
  }

  if (
    has(t, [
      "skill", "skills", "stack", "tech", "technologies", "languages",
      "language", "tools", "know",
    ])
  ) {
    const groups = [...new Set(skills.map((s) => s.group))];
    return {
      text: groups
        .map(
          (g) =>
            `${g}: ${skills
              .filter((s) => s.group === g)
              .map((s) => s.name)
              .join(", ")}`
        )
        .join("\n"),
    };
  }

  if (has(t, ["where", "location", "based", "kampala", "uganda", "live"])) {
    return { text: "She's based in Kampala, Uganda." };
  }

  if (
    has(t, [
      "contact", "email", "reach", "linkedin", "github", "message", "talk",
      "whatsapp", "phone", "call", "number",
    ])
  ) {
    return {
      text: `Use the contact form at the bottom of the page, or email ${EMAIL}.${
        HAS_PHONE ? ` You can also reach her on WhatsApp: ${PHONE_DISPLAY}.` : ""
      }`,
    };
  }

  if (has(t, ["who", "introduce", "summary", "overview"])) {
    return {
      text: "Sharitah Nanteza is an aspiring software and AI engineer from Kampala, Uganda. She won first place at a hackathon, builds USSD tools that work without internet, and has front-end internship experience.",
    };
  }

  return {
    text: "I don't have an answer to that yet. I can send your question to Sharitah, and she'll reply by email.",
    fallback: true,
  };
}

function AskAI({ onSendQuestion }) {
  const [messages, setMessages] = useState([
    {
      from: "ai",
      text: "Hi! I'm Sharitah's portfolio assistant. Ask me about her projects, skills, hackathons or experience.",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [boxEl, setBoxEl] = useState(null);

  useEffect(() => {
    if (boxEl) boxEl.scrollTop = boxEl.scrollHeight;
  }, [messages, thinking, boxEl]);

  function send(question) {
    const q = question.trim();
    if (!q || thinking) return;
    setMessages((m) => [...m, { from: "you", text: q }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMessages((m) => [...m, { from: "ai", question: q, ...getAnswer(q) }]);
      setThinking(false);
    }, 500);
  }

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-emerald-400/30 bg-white/[0.04] p-5 shadow-2xl shadow-emerald-900/20 backdrop-blur sm:p-6">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-emerald-300">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
        Ask Sharitah's portfolio
      </div>

      <div ref={setBoxEl} className="h-72 space-y-3 overflow-y-auto pr-1">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              m.from === "you"
                ? "ml-auto bg-emerald-400 text-slate-950"
                : "bg-white/10 text-slate-100"
            }`}
          >
            <p className="whitespace-pre-line">{m.text}</p>
            {m.fallback && (
              <button
                onClick={() => onSendQuestion(m.question)}
                className="mt-3 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
              >
                Send my question to Sharitah
              </button>
            )}
          </div>
        ))}
        {thinking && (
          <div className="w-fit rounded-2xl bg-white/10 px-4 py-3 text-sm text-slate-400">
            typing...
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-300 hover:border-emerald-400 hover:text-emerald-300"
          >
            {s}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mt-4 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm outline-none focus:border-emerald-400"
        />
        <button
          type="submit"
          className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-300"
        >
          Ask
        </button>
      </form>
    </div>
  );
}

/* ============ 5. SKILLS & PROJECTS ============ */

function SkillMap({ selected, setSelected }) {
  const groups = [...new Set(skills.map((s) => s.group))];
  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <div key={group}>
          <p className="mb-3 font-mono text-sm uppercase tracking-widest text-amber-300">
            {group}
          </p>
          <div className="flex flex-wrap gap-3">
            {skills
              .filter((s) => s.group === group)
              .map((s) => {
                const count = projects.filter((p) =>
                  p.skills.includes(s.name)
                ).length;
                const active = selected === s.name;
                return (
                  <button
                    key={s.name}
                    onClick={() => setSelected(active ? null : s.name)}
                    className={`rounded-xl border px-4 py-2.5 text-left font-semibold transition ${
                      active
                        ? "border-emerald-300 bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/30"
                        : "border-white/10 bg-white/5 hover:border-emerald-400 hover:bg-emerald-500/10"
                    }`}
                  >
                    {s.name}
                    <span
                      className={`ml-2 text-xs font-normal ${
                        active ? "text-slate-800" : "text-slate-400"
                      }`}
                    >
                      {count} {count === 1 ? "project" : "projects"}
                    </span>
                  </button>
                );
              })}
          </div>
        </div>
      ))}
      <p className="text-sm text-slate-400">
        {selected
          ? `Showing projects that use ${selected}. Click it again to reset.`
          : "Tip: click a skill to see the projects that prove it."}
      </p>
    </div>
  );
}

function Projects({ selected }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => {
        const match = !selected || p.skills.includes(selected);
        return (
          <article
            key={p.title}
            className={`flex flex-col rounded-2xl border bg-white/[0.04] p-6 backdrop-blur transition duration-300 ${
              cardStyle[p.tone || ""]
            } ${match ? "hover:-translate-y-1 hover:bg-white/[0.08]" : "opacity-25"} ${
              selected && match ? "ring-2 ring-emerald-400" : ""
            }`}
          >
            {p.badge && (
              <span
                className={`mb-3 w-fit rounded-full border px-3 py-1 text-xs font-semibold ${
                  badgeStyle[p.tone || ""]
                }`}
              >
                {p.badge}
              </span>
            )}
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p className="mt-3 text-slate-300">{p.blurb}</p>
            {p.hard && (
              <p className="mt-3 text-sm text-slate-300">
                <span className="font-semibold text-amber-300">
                  Hardest part:{" "}
                </span>
                {p.hard}
              </p>
            )}
            <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
              {p.skills.map((s) => (
                <li
                  key={s}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    s === selected
                      ? "bg-emerald-400 text-slate-950"
                      : "bg-emerald-500/15 text-emerald-200"
                  }`}
                >
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-4 text-sm font-semibold">
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-300 hover:underline"
              >
                Code →
              </a>
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-300 hover:underline"
                >
                  Live demo →
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ============ 6. CONTACT FORM ============ */

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }
  return (
    <button
      onClick={copy}
      className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold hover:border-emerald-400 hover:text-emerald-300"
    >
      {copied ? "Copied!" : "Copy email"}
    </button>
  );
}

function ContactForm({ prefill }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [note, setNote] = useState("");

  useEffect(() => {
    if (prefill) setForm((f) => ({ ...f, message: prefill }));
  }, [prefill]);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    if (WEB3FORMS_KEY.startsWith("PASTE")) {
      setStatus("error");
      setNote(`The form isn't connected yet. Please email ${EMAIL} for now.`);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "New message from your portfolio",
          from_name: "Portfolio contact form",
          ...form,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setNote(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setNote("Couldn't send. Check your connection and try again.");
    }
  }

  const field =
    "w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm outline-none focus:border-emerald-400";

  return (
    <form onSubmit={submit} className="space-y-4">
      <input
        name="name"
        value={form.name}
        onChange={update}
        required
        placeholder="Your name"
        className={field}
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={update}
        required
        placeholder="Your email (so I can reply)"
        className={field}
      />
      <textarea
        name="message"
        value={form.message}
        onChange={update}
        required
        rows={5}
        placeholder="Your question or message"
        className={field}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-xl bg-emerald-400 px-6 py-3 font-bold text-slate-950 hover:bg-emerald-300 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      {status === "sent" && (
        <p className="text-sm font-semibold text-emerald-300">
          Thank you! Your message was sent. I'll reply by email soon.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm font-semibold text-amber-300">{note}</p>
      )}
    </form>
  );
}

/* ============ 7. THE APP ============ */

export default function App() {
  const typed = useTypewriter(roles);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [prefill, setPrefill] = useState("");

  useEffect(() => {
    document.documentElement.classList.add("scroll-smooth");
  }, []);

  function sendQuestion(question) {
    setPrefill(question);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#070b0d] text-slate-100">
      <style>{`
        @keyframes blink { 50% { opacity: 0; } }
        .cursor { animation: blink 1s step-end infinite; }
        @keyframes drift { 0%,100% { transform: translateY(0); } 50% { transform: translateY(30px); } }
        .drift { animation: drift 9s ease-in-out infinite; }
      `}</style>

      {/* soft colour glow behind everything */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="drift absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-600/25 blur-3xl" />
        <div className="drift absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-teal-500/15 blur-3xl" />
        <div className="drift absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* NAVBAR */}
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#070b0d]/70 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a href="#top" className="font-mono text-lg font-bold">
              sharitah<span className="text-emerald-300">.dev</span>
            </a>
            <ul className="hidden gap-6 text-sm md:flex">
              {["ask", "about", "skills", "projects", "experience", "contact"].map(
                (l) => (
                  <li key={l}>
                    <a
                      href={`#${l}`}
                      className="capitalize text-slate-300 hover:text-emerald-300"
                    >
                      {l}
                    </a>
                  </li>
                )
              )}
            </ul>
            <a
              href="/resume.pdf"
              download="Sharitah_Nanteza_Resume.pdf"
              className="rounded-lg bg-emerald-400 px-4 py-1.5 text-sm font-bold text-slate-950 hover:bg-emerald-300"
            >
              Resume
            </a>
          </nav>
        </header>

        <main id="top">
          {/* HERO */}
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div>
              <div className="flex items-center gap-5">
                <Photo className="h-28 w-28 sm:h-36 sm:w-36" />
                <div>
                  <p className="font-mono text-emerald-300">Hi, I'm</p>
                  <p className="mt-1 w-fit rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200 sm:text-sm">
                    Aspiring Software & AI Engineer
                  </p>
                </div>
              </div>

              <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight sm:text-7xl">
                <span className="bg-linear-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                  Sharitah
                </span>
                <br />
                <span className="bg-linear-to-r from-emerald-300 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
                  Nanteza
                </span>
              </h1>

              <p className="mt-5 min-h-[4.5rem] text-2xl font-semibold text-slate-200 sm:text-3xl">
                I build {typed}
                <span className="cursor text-emerald-300">|</span>
              </p>
              <p className="mt-4 max-w-md text-slate-400">
                Kampala, Uganda. Hackathon winner. I'm drawn to practical
                problems in health, finance and safety, and to tools that reach
                people on any device, even without internet.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-xl bg-emerald-400 px-7 py-3 font-bold text-slate-950 shadow-lg shadow-emerald-500/30 hover:bg-emerald-300"
                >
                  See my work
                </a>
                <a
                  href="#ask"
                  className="rounded-xl bg-amber-400 px-7 py-3 font-bold text-slate-950 hover:bg-amber-300"
                >
                  Ask me anything
                </a>
                <a
                  href="/resume.pdf"
                  download="Sharitah_Nanteza_Resume.pdf"
                  className="rounded-xl border border-white/20 bg-white/5 px-7 py-3 font-semibold hover:border-emerald-300 hover:text-emerald-300"
                >
                  Download resume
                </a>
              </div>
            </div>

            <div>
              <p className="mb-4 text-center font-mono text-sm text-slate-300">
                Try my USSD demo: tap a number to explore
              </p>
              <UssdPhone />
              <p className="mx-auto mt-5 max-w-xs text-center text-xs leading-relaxed text-slate-400">
                USSD is how people use services on any phone with no internet:
                you dial a short code like *123# and reply to menus with
                numbers. I build these with Africa's Talking. This menu is a
                demo of that style.
              </p>
            </div>
          </div>

          {/* HACKATHON RECORD */}
          <div className="mx-auto max-w-6xl px-6">
            <p className="mb-4 font-mono text-sm uppercase tracking-widest text-slate-400">
              Hackathon record
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {awards.map((a) => (
                <div
                  key={a.project}
                  className={`rounded-2xl border bg-linear-to-br p-5 ${awardStyle[a.tone]}`}
                >
                  <p className="text-3xl">{a.medal}</p>
                  <p className="mt-2 text-xl font-bold">{a.place}</p>
                  <p className="font-semibold text-slate-100">{a.project}</p>
                  <p className="mt-1 text-sm text-slate-300">{a.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ASK */}
          <Section
            id="ask"
            title="Ask my portfolio"
            subtitle="Type a question and get an instant answer. If I can't answer it, send it straight to me."
          >
            <AskAI onSendQuestion={sendQuestion} />
          </Section>

          {/* ABOUT */}
          <Section id="about" title="About me">
            <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
              <Photo className="mx-auto h-56 w-56" />
              <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-slate-300">
                <p>
                  I'm a software developer with hands-on front-end experience
                  from my internship at Codveda Technologies, where I built
                  responsive, user-friendly interfaces. I'm now going deeper
                  into backend work and AI through the Software Engineering and
                  AI program at Turing College.
                </p>
                <p>
                  My favorite projects solve problems for real people: a
                  helpline that works without internet, an event platform that
                  talks to attendees by SMS and voice, and a care app for people
                  living with diabetes.
                </p>
              </div>
            </div>
          </Section>

          {/* SKILLS */}
          <Section
            id="skills"
            title="Skills, with proof"
            subtitle="Every skill here is backed by something I built."
          >
            <SkillMap selected={selectedSkill} setSelected={setSelectedSkill} />
          </Section>

          {/* PROJECTS */}
          <Section id="projects" title="Projects">
            <Projects selected={selectedSkill} />
          </Section>

          {/* EXPERIENCE */}
          <Section id="experience" title="Experience & learning">
            <ol className="space-y-8 border-l-2 border-emerald-500/40 pl-8">
              {experience.map((e) => (
                <li key={e.role} className="relative">
                  <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-amber-400 ring-4 ring-[#070b0d]" />
                  <h3 className="text-lg font-bold">{e.role}</h3>
                  <p className="text-sm font-semibold text-emerald-300">
                    {e.org}
                  </p>
                  <p className="mt-2 max-w-2xl text-slate-300">{e.detail}</p>
                </li>
              ))}
            </ol>
          </Section>

          {/* CONTACT */}
          <Section id="contact" title="Let's talk">
            <div className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10 lg:grid-cols-2">
              <div>
                <p className="text-xl text-slate-100">
                  I'm open to internships, junior roles and collaboration. If
                  you're building something that helps real people, or you just
                  have a question, send me a message.
                </p>
                <div className="mt-6 space-y-1 font-mono text-sm text-slate-400">
                  <p>{EMAIL}</p>
                  {HAS_PHONE && <p>{PHONE_DISPLAY}</p>}
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {HAS_PHONE && (
                    <>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                          "Hi Sharitah, I found your portfolio and would like to connect."
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-300"
                      >
                        Chat on WhatsApp
                      </a>
                      <a
                        href={`tel:+${WHATSAPP_NUMBER}`}
                        className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold hover:border-emerald-400 hover:text-emerald-300"
                      >
                        Call
                      </a>
                    </>
                  )}
                  <CopyEmail />
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold hover:border-emerald-400 hover:text-emerald-300"
                  >
                    GitHub
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold hover:border-emerald-400 hover:text-emerald-300"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
              <ContactForm prefill={prefill} />
            </div>
          </Section>
        </main>

        <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Sharitah Nanteza
        </footer>
      </div>
    </div>
  );
}