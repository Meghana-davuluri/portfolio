"use client";

/**
 * Hand-drawn line icons for the hub level cards. Stroke uses currentColor so
 * each card can tint its own accent. Kept simple + geometric for elegance.
 */

type IconProps = { className?: string };

const base = {
  width: 32,
  height: 32,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// Projects — a play triangle inside a window/frame
export function ProjectsIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 8h18" />
      <path d="M10.5 12.2l3.4 1.9-3.4 1.9z" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Skills — stacked layers
export function SkillsIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M12 3l8.5 4.5L12 12 3.5 7.5 12 3z" />
      <path d="M4 12l8 4.3 8-4.3" />
      <path d="M4 16.5l8 4.3 8-4.3" />
    </svg>
  );
}

// Experience — timeline / steps rising
export function ExperienceIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <path d="M7.5 16.5v-3" />
      <path d="M12 16.5v-6" />
      <path d="M16.5 16.5V7" />
      <circle cx="7.5" cy="13.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="12" cy="10.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Credentials — graduation cap
export function CredentialsIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M2.5 8.5L12 4.5l9.5 4-9.5 4-9.5-4z" />
      <path d="M6.5 10.5v4.2c0 1.2 2.5 2.3 5.5 2.3s5.5-1.1 5.5-2.3v-4.2" />
      <path d="M21.5 8.5v4.5" />
    </svg>
  );
}

// About / Contact — a spark / asterisk star
export function AboutIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <path d="M5.6 5.6l12.8 12.8" />
      <path d="M18.4 5.6L5.6 18.4" />
    </svg>
  );
}

export const LEVEL_ICON = {
  projects: ProjectsIcon,
  skills: SkillsIcon,
  experience: ExperienceIcon,
  credentials: CredentialsIcon,
  about: AboutIcon,
} as const;
