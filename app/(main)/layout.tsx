import { PageContainer } from '@/components/layout';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
        <PageContainer className="flex h-14 items-center">
          <Link
            href={ROUTES.home}
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            aria-label="Ana sayfaya dön"
          >
            ← Geri
          </Link>
        </PageContainer>
      </header>
      <main>{children}</main>
    </div>
  );
}
