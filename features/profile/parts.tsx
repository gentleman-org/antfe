import type { ReactNode } from 'react';

export function ProfileSection({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="border-border border-t py-5">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function ProjectGrid({ children }: { children?: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function SocialLinks({ children }: { children?: ReactNode }) {
  return <div className="text-primary flex flex-wrap gap-3">{children}</div>;
}

export function PostList({ children }: { children?: ReactNode }) {
  return <div className="divide-border divide-y">{children}</div>;
}

export const profileMdxComponents = { ProfileSection, ProjectGrid, SocialLinks, PostList };
