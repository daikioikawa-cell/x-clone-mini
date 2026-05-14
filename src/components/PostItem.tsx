import { deletePost } from '@/app/actions/posts'
import type { PostWithProfile } from './PostList'

function timeAgo(iso: string): string {
  const d = new Date(iso)
  const diffSec = Math.floor((Date.now() - d.getTime()) / 1000)
  if (diffSec < 60) return `${diffSec}秒前`
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}分前`
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return `${diffHour}時間前`
  const diffDay = Math.floor(diffHour / 24)
  if (diffDay < 7) return `${diffDay}日前`
  return d.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function PostItem({
  post,
  isOwner,
}: {
  post: PostWithProfile
  isOwner: boolean
}) {
  const username = post.profiles?.username ?? 'user'
  const initial = (username[0] ?? '?').toUpperCase()

  return (
    <li className="flex gap-3 border-b border-gray-200 p-4 transition hover:bg-gray-50">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1d9bf0] font-bold text-white">
        {initial}
      </div>
      <div className="flex flex-1 flex-col">
        <div className="flex items-baseline gap-2">
          <span className="font-bold">@{username}</span>
          <span className="text-sm text-gray-500">·</span>
          <time className="text-sm text-gray-500">
            {timeAgo(post.created_at)}
          </time>
          {isOwner && (
            <form action={deletePost} className="ml-auto">
              <input type="hidden" name="id" value={post.id} />
              <button
                type="submit"
                className="rounded-full px-2 py-1 text-xs text-red-500 hover:bg-red-50"
                aria-label="削除"
              >
                削除
              </button>
            </form>
          )}
        </div>
        <p className="mt-1 whitespace-pre-wrap break-words text-[15px] leading-6">
          {post.content}
        </p>
      </div>
    </li>
  )
}
