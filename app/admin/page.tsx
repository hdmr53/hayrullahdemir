
import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  if (userId !== process.env.CLERK_ADMIN_USER_ID) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-white/10 p-6 md:flex md:flex-col">
          <Link href="/" className="text-xl font-bold tracking-tight">
            Hayrullah<span className="text-blue-500">.</span>
            <span className="ml-2 text-xs font-normal text-gray-500">
              Admin
            </span>
          </Link>

          <div className="mt-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
              Yönetim
            </p>

            <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-sm font-medium text-blue-400">
              Genel Bakış
            </div>

            <div className="mt-2 rounded-xl px-4 py-3 text-sm text-gray-500">
              Journal
              <span className="float-right text-xs">Yakında</span>
            </div>
          </div>

          <div className="mt-auto border-t border-white/10 pt-5">
            <Link
              href="/"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              ← Siteye dön
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1 p-6 md:p-10">
          <header className="flex items-center justify-between border-b border-white/10 pb-6">
            <div>
              <p className="text-sm text-gray-500">Yönetim Paneli</p>
              <h1 className="mt-1 text-2xl font-bold md:text-3xl">
                Genel Bakış
              </h1>
            </div>

            <UserButton />
          </header>

          <div className="mt-10">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#111827] to-[#0b1220] p-7 md:p-10">
              <span className="text-sm font-medium text-blue-400">
                HAYRULLAH DEMİR · ADMIN
              </span>

              <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                Hoş geldiniz!
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
                Kişisel web sitenizin yönetim alanındasınız.
                Buradan Journal yazılarınızı, projelerinizi ve
                yayınlarınızı yönetebileceksiniz.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-lg font-semibold">İçerik Yönetimi</h2>
            <p className="mt-1 text-sm text-gray-500">
              Web sitenizdeki içerikleri buradan yönetin.
            </p>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0d111b] p-6 transition hover:border-blue-500/40">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-400">01 / JOURNAL</span>
                  <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                    Planlandı
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  Journal Yazıları
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Öğrenme sürecinizi, projelerinizi, etkinliklerinizi ve
                  sertifikalarınızı paylaşın.
                </p>

                <p className="mt-6 text-sm text-gray-600">
                  İçerik yönetimi hazırlanıyor...
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0d111b] p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-purple-400">02 / PROJECTS</span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-500">
                    Planlandı
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  Projeler
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Tamamladığınız ve üzerinde çalıştığınız projeleri
                  ileride buradan yönetebileceksiniz.
                </p>

                <p className="mt-6 text-sm text-gray-600">
                  İçerik yönetimi hazırlanıyor...
                </p>
              </div>
            </div>
          </div>

          <footer className="mt-16 border-t border-white/10 pt-6 text-xs text-gray-600">
            © 2026 Hayrullah Demir · Admin Dashboard
          </footer>
        </section>
      </div>
    </main>
  );
}
