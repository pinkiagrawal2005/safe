
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">

        <div className="text-center sm:text-left">
          <Link
            href="/"
            className="text-lg font-bold text-slate-900"
          >
            MockInterview{" "}
            <span className="text-violet-600">AI</span>
          </Link>

          <p className="mt-2 text-sm text-slate-500">
            Prepare smarter. Practise better. Perform confidently.
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-5 text-sm text-slate-600">
          <Link href="/" className="hover:text-violet-600">
            Home
          </Link>

         <Link href="/#features" className="hover:text-violet-600">
            Features
          </Link>

            <Link href="/#faq" className="hover:text-violet-600">
             FAQ
             </Link>

          <Link href="/dashboard" className="hover:text-violet-600">
            Dashboard
          </Link>
        </nav>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} MockInterview AI.
        </p>

      </div>
    </footer>
  );
}
