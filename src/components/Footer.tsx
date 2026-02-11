"use client";

export default function Footer() {
  return (
    <footer className="bg-zinc-50 py-8 text-gray-400">
      <div className="mx-auto max-w-6xl space-y-2 px-4 sm:px-6 lg:px-8">
        <div className="text-center text-sm">
          &copy; 2026 Reacteur by{" "}
          <a
            href="https://github.com/lauraphanhoang"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 underline hover:text-white"
          >
            Laura PHAN-HOANG
          </a>
        </div>
      </div>
    </footer>
  );
}
