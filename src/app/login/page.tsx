'use client'

import { useActionState, useState } from 'react'
import { signIn, signUp, type AuthState } from '@/app/actions/auth'

export default function LoginPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const action = mode === 'signin' ? signIn : signUp
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    action,
    undefined
  )

  return (
    <main className="mx-auto flex min-h-screen max-w-[440px] flex-col items-center justify-center px-6">
      <div className="w-full">
        <h1 className="mb-2 text-center text-3xl font-bold tracking-tight">
          X mini
        </h1>
        <p className="mb-8 text-center text-sm text-gray-500">
          {mode === 'signin'
            ? 'おかえりなさい。ログインしてけさい。'
            : 'はじめまして。アカウント作るっちゃ。'}
        </p>

        <form action={formAction} className="flex flex-col gap-3">
          {mode === 'signup' && (
            <input
              type="text"
              name="username"
              placeholder="ユーザー名（2〜20文字）"
              required
              minLength={2}
              maxLength={20}
              className="rounded-full border border-gray-300 px-4 py-3 outline-none focus:border-[#1d9bf0]"
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="メールアドレス"
            required
            className="rounded-full border border-gray-300 px-4 py-3 outline-none focus:border-[#1d9bf0]"
          />
          <input
            type="password"
            name="password"
            placeholder="パスワード（6文字以上）"
            required
            minLength={6}
            className="rounded-full border border-gray-300 px-4 py-3 outline-none focus:border-[#1d9bf0]"
          />

          {state && state.ok === false && (
            <p className="text-sm text-red-500" role="alert">
              {state.message}
            </p>
          )}
          {state && state.ok === true && state.message && (
            <p className="text-sm text-green-600" role="status">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 rounded-full bg-[#1d9bf0] py-3 font-bold text-white transition hover:bg-[#1a8cd8] disabled:opacity-50"
          >
            {pending
              ? '処理中…'
              : mode === 'signin'
                ? 'ログイン'
                : 'アカウント作成'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          {mode === 'signin' ? (
            <button
              type="button"
              onClick={() => setMode('signup')}
              className="text-[#1d9bf0] hover:underline"
            >
              アカウントなければ作るっちゃ
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMode('signin')}
              className="text-[#1d9bf0] hover:underline"
            >
              すでにアカウントあるならログインへ
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
