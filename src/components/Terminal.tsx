"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "@/components/GameState";

/**
 * A tiny interactive terminal AI-toy. Visitors type commands and get
 * responses about Meghana. Auto-types a couple of commands on load to show
 * what it does, then hands control to the visitor.
 */

type Line = { kind: "in" | "out"; text: string };

const COMMANDS: Record<string, string[]> = {
  help: [
    "available commands:",
    "  whoami     who is this?",
    "  skills     the stack i build with",
    "  projects   what i've shipped",
    "  experience where i've worked",
    "  funfact    something about me",
    "  contact    how to reach me",
    "  resume     download my résumé",
    "  clear      clear the screen",
  ],
  whoami: [
    "Meghana Davuluri",
    "Full Stack & AI Engineer · FL",
    "",
    "6 years shipping production-grade software — at AWS, Deloitte, and",
    "Microsoft — now building AI products of my own.",
    "",
    "I build products end-to-end: the interface, the backend, the ML/LLM",
    "pipelines, and the cloud infra that runs them in production.",
    "Mostly visual + LLM-driven AI (face search, plate recognition, RAG",
    "assistants). My focus is making AI dependable at scale — accurate,",
    "fast, and ready for real users.",
    "",
    "currently: building FaceFind, ApexLot & leading eng on Ask ABHI.",
    "→ type `projects`, `skills`, or `experience` for more.",
  ],
  experience: [
    "Ask ABHI            Senior Software Engineer 2024 – now",
    "  AI SAP error-resolution platform · multi-model RAG · voice agent",
    "Deloitte (Elevance) Full Stack Developer     2023 – 2024",
    "  enterprise healthcare · AWS microservices · GraphQL",
    "Amazon Web Services Software Dev Engineer     2022 – 2023",
    "  cryptography backends · Lambda · mTLS automation",
    "Microsoft (via TCS) Full Stack Developer     2019 – 2021",
    "  enterprise web apps · React · TypeScript migration",
    "edu: M.S. Computer Science, Texas A&M–Kingsville",
  ],
  funfact: [
    "I build the AI products I'd actually want to use —",
    "FaceFind started because finding your photos after an event is painful.",
    "I run everything through my own studio, Maxiora LLC.",
  ],
  skills: [
    "ai/llm   GPT-4o · Claude · Gemini · RAG · vector search · vision",
    "frontend Next.js · React · TypeScript · Tailwind",
    "backend  Java/Spring Boot · Python/FastAPI · Postgres",
    "cloud    AWS (EKS/Lambda/RDS) · GCP (Cloud Run) · Vercel",
  ],
  projects: [
    "FaceFind   face-search for event photographers   [live]",
    "ApexLot    plate recognition for car events      [beta]",
    "Ask ABHI   AI assistant for SAP operators         [live]",
    "→ open the Projects level for demos & details",
  ],
  contact: [
    "email     meghan.davuluri@gmail.com",
    "linkedin  /in/meghana-davuluri-397b37130",
    "github    /Meghana-davuluri",
    "kaggle    /meghanadavuluri",
  ],
  resume: ["opening résumé… (also: the button up top ↑)"],
};

const INTRO: Line[] = [
  { kind: "out", text: "meghana.dev — interactive shell. type `help`." },
];

export function Terminal() {
  const [lines, setLines] = useState<Line[]>(INTRO);
  const [input, setInput] = useState("");
  const [booting, setBooting] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { unlock } = useGame();

  // auto-demo: type `whoami` on mount
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLines([...INTRO, { kind: "in", text: "whoami" }, ...COMMANDS.whoami.map((t) => ({ kind: "out" as const, text: t }))]);
      setBooting(false);
      return;
    }
    const cmd = "whoami";
    let i = 0;
    const typer = setInterval(() => {
      i++;
      setInput(cmd.slice(0, i));
      if (i >= cmd.length) {
        clearInterval(typer);
        setTimeout(() => {
          setInput("");
          runCommand(cmd);
          setBooting(false);
        }, 350);
      }
    }, 90);
    return () => clearInterval(typer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  function runCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setLines(INTRO);
      return;
    }
    if (cmd === "resume") {
      setLines((prev) => [
        ...prev,
        { kind: "in", text: raw },
        ...COMMANDS.resume.map((t) => ({ kind: "out" as const, text: t })),
      ]);
      window.open("/resume.pdf", "_blank");
      return;
    }
    const out = COMMANDS[cmd];
    setLines((prev) => [
      ...prev,
      { kind: "in", text: raw },
      ...(out
        ? out.map((t) => ({ kind: "out" as const, text: t }))
        : [{ kind: "out" as const, text: `command not found: ${cmd}. try \`help\`.` }]),
    ]);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim()) unlock("used-terminal");
    runCommand(input);
    setInput("");
  }

  return (
    <div
      className="overflow-hidden rounded-2xl border border-[#2a2536] bg-[#1a1626] font-mono text-[13px] text-[#e9e4f5] shadow-[0_24px_60px_-20px_rgba(80,40,120,0.55)]"
      onClick={() => inputRef.current?.focus()}
    >
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-[#2a2536] bg-[#221c33] px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[11px] text-[#9a90b8]">
          meghana@portfolio — zsh
        </span>
      </div>

      <div ref={scrollRef} className="h-72 overflow-y-auto px-5 py-4 leading-[1.7] md:h-96">
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {l.kind === "in" ? (
              <span>
                <span className="text-[#5cf2b6]">➜</span>{" "}
                <span className="text-[#ffd25e]">~</span>{" "}
                <span className="text-[#f3eeff]">{l.text}</span>
              </span>
            ) : (
              <span className="text-[#b3a9cc]">{l.text}</span>
            )}
          </div>
        ))}

        {/* live input line */}
        <form onSubmit={onSubmit} className="flex items-center gap-1.5">
          <span className="text-[#5cf2b6]">➜</span>
          <span className="text-[#ffd25e]">~</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={booting}
            spellCheck={false}
            autoComplete="off"
            aria-label="terminal input"
            className="flex-1 bg-transparent text-[#f3eeff] caret-[#ffd25e] outline-none"
          />
        </form>
      </div>
    </div>
  );
}
