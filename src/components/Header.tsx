import { signOut } from '@/app/actions/auth'

export default function Header({ username }: { username: string }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white/80 px-4 py-3 backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="text-xl font-bold tracking-tight">X mini</span>
        <span className="text-sm text-gray-500">@{username}</span>
      </div>
      <form action={signOut}>
        <button
          type="submit"
          className="rounded-full border border-gray-300 px-4 py-1.5 text-sm font-semibold hover:bg-gray-100"
        >
          ログアウト
        </button>
      </form>
    </header>
  )
}
