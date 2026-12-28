import { Globe } from 'lucide-react';
import { AndroidIcon, AppleIcon, GitHubIcon } from '@/src/presentation/components/ui/icons';
import type { Project } from '@/src/domain/entities/Project';

export function ProjectLinks({ project, className = '' }: { project: Project; className?: string }) {
  const links = [
    { href: project.url, label: 'Site', icon: <Globe size={16} aria-hidden="true" /> },
    { href: project.androidUrl, label: 'Google Play', icon: <AndroidIcon size={16} /> },
    { href: project.iosUrl, label: 'App Store', icon: <AppleIcon size={16} /> },
    { href: project.repoUrl, label: 'GitHub', icon: <GitHubIcon size={16} /> },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-x-5 ${className}`}>
      {links.map(({ href, label, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name}: ${label}`}
            className="inline-flex min-h-[var(--target-size)] items-center gap-1.5 text-sm font-bold text-fg-accent underline-offset-4 hover:underline"
          >
            {icon}
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
