import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 sm:items-start dark:bg-black">
        <div>
          <h1 className="max-w- mb-6 text-5xl leading-10 font-semibold tracking-tight text-black dark:text-zinc-50">
            Bienvenue sur LemonJS 🍋
          </h1>
          <p>
            Découvrez une expérience de shopping en ligne simple, rapide et
            agréable.
          </p>
          <Link href="/products">
            <button className="mt-4 rounded-md border border-gray-300 bg-black px-6 py-2 font-medium text-white transition-colors duration-200 hover:cursor-pointer hover:bg-black hover:text-white">
              Découvrir nos produits
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}
