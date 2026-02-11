import type { AnchorHTMLAttributes } from 'react';
import Link from 'next/link';

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={
        'rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ' +
        className
      }
    >
      {children}
    </div>
  );
}

type CardLinkProps = CardProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
    href: string;
  };

export function CardLink({
  href,
  children,
  className = '',
  ...anchorProps
}: CardLinkProps) {
  return (
    <Link
      href={href}
      className={
        'block rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 active:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:active:bg-zinc-800 ' +
        className
      }
      {...anchorProps}
    >
      {children}
    </Link>
  );
}
