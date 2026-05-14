'use client'

import { useRef, useState, useTransition } from 'react'
import { createPost } from '@/app/actions/posts'

const MAX = 280

function Avatar({ username }: { username: string }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1d9bf0] text-white font-bold">
      {(username[0] ?? '?').toUpperCase()}
    </div>
  )
}

export default function PostForm({ username }: { username: string }) {
  const [content, setContent] = useState('')
  const [pending, startTransition] = useTransition()
  const formRef = useRef<HTMLFormElement>(null)
  const remaining = MAX - content.length
  const trimmed = content.trim()
  const canSubmit = trimmed.length > 0 && trimmed.length <= MAX && !pending

  const warnColor =
    remaining < 0
      ? 'text-red-500'
      : remaining <= 20
        ? 'text-orange-500'
        : 'text-gray-400'

  return (
    <form
      ref={formRef}
      action={(formData) => {
        if (!canSubmit) return
        startTransition(async () => {
          await createPost(formData)
          setContent('')
          formRef.current?.reset()
        })
      }}
      className="flex gap-3 border-b border-gray-200 p-4"
    >
      <Avatar username={username} />
      <div className="flex flex-1 flex-col">
        <textarea
          name="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="いまどうしてる？"
          rows={2}
          className="w-full resize-none border-0 bg-transparent text-lg outline-none placeholder:text-gray-500"
          maxLength={MAX + 50}
        />
        <div className="mt-2 flex items-center justify-between">
          <span className={`text-sm tabular-nums ${warnColor}`}>
            {remaining}
          </span>
          <button
            type="submit"
            disabled={!canSubmit}
            className="rounded-full bg-[#1d9bf0] px-5 py-1.5 text-sm font-bold text-white transition hover:bg-[#1a8cd8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? '送信中…' : 'つぶやく'}
          </button>
        </div>
      </div>
    </form>
  )
}
