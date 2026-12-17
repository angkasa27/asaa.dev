export interface StackItem {
  /** filename without .svg in src/assets/stack/ */
  icon: string;
  label: string;
}

export const STACK: StackItem[] = [
  { icon: "react", label: "React" },
  { icon: "nextdotjs", label: "Next.js" },
  { icon: "svelte", label: "Svelte" },
  { icon: "tailwindcss", label: "Tailwind CSS" },
  { icon: "shadcnui", label: "Shadcn UI" },
  { icon: "material-ui", label: "Material UI" },
  { icon: "radixui", label: "Radix UI" },
  { icon: "nestjs", label: "NestJS" },
  { icon: "nodejs", label: "Node.js" },
  { icon: "express", label: "Express" },
  { icon: "mysql", label: "MySQL" },
  { icon: "postgresql", label: "PostgreSQL" },
  { icon: "jsonwebtokens", label: "JSON Web Tokens" },
  { icon: "mongodb", label: "MongoDB" },
  { icon: "redis", label: "Redis" },
  { icon: "figma", label: "Figma" },
  { icon: "github", label: "GitHub" },
  { icon: "postman", label: "Postman" },
  { icon: "jira", label: "Jira" },
  { icon: "githubcopilot", label: "GitHub Copilot" },
  { icon: "openai", label: "Codex" },
  { icon: "claude", label: "Claude" },
  { icon: "visual-studio-code", label: "VS Code" },
  { icon: "cloudflare", label: "Cloudflare" },
  { icon: "docker", label: "Docker" },
];
