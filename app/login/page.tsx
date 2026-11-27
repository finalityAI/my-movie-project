import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black-cherry-950 text-rich-mahogany-50 px-6">
      <div className="w-full max-w-sm rounded-2xl bg-black-cherry-900 p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-center">Welcome back</h1>
        <p className="mb-8 text-center text-rich-mahogany-300">Log in to MovieHub</p>

        <form className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="rounded-lg bg-black-cherry-800 px-4 py-3 outline-none focus:ring-2 focus:ring-rich-mahogany-500"
          />
          <input
            type="password"
            placeholder="Password"
            className="rounded-lg bg-black-cherry-800 px-4 py-3 outline-none focus:ring-2 focus:ring-rich-mahogany-500"
          />
          <button
            type="submit"
            className="mt-2 rounded-lg bg-rich-mahogany-600 py-3 font-semibold hover:bg-rich-mahogany-500 transition"
          >
            Log in
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-rich-mahogany-300">
          <Link href="/" className="hover:text-rich-mahogany-400">← Back to home</Link>
        </p>
      </div>
    </main>
  );
}