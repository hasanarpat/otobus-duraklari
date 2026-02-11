import { PageContainer } from '@/components/layout';
import { Button } from '@/components/ui';
import { redirect } from 'next/navigation';

export default function ArabaPage() {
  async function submit(formData: FormData) {
    'use server';
    const from = (formData.get('from') as string)?.trim() || '';
    const to = (formData.get('to') as string)?.trim() || '';
    if (!from || !to) return;
    redirect(`/araba/rota?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
  }

  return (
    <PageContainer className="pt-6">
      <h1 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1 text-xl">
        Şahsi araçla yolculuk
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm">
        Kalkış ve varış noktasını girin, rota üzerinde dinlenme tesisleri ve görülecek yerler önerelim.
      </p>

      <form action={submit} className="flex flex-col gap-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Kalkış noktası
          </span>
          <input
            type="text"
            name="from"
            placeholder="Örn. İstanbul"
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
            required
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Varış noktası
          </span>
          <input
            type="text"
            name="to"
            placeholder="Örn. Ankara"
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
            required
          />
        </label>
        <Button type="submit" fullWidth>
          Rota oluştur
        </Button>
      </form>
    </PageContainer>
  );
}
