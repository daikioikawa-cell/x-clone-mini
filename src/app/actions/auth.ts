'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export type AuthState =
  | { ok: true; message?: string }
  | { ok: false; message: string }
  | undefined

export async function signIn(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) {
    return { ok: false, message: 'メールアドレスとパスワードを入力してけさい。' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { ok: false, message: error.message }
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signUp(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  const username = String(formData.get('username') ?? '').trim()

  if (!email || !password || !username) {
    return {
      ok: false,
      message: 'ユーザー名、メールアドレス、パスワードを入力してけさい。',
    }
  }
  if (password.length < 6) {
    return { ok: false, message: 'パスワードは 6 文字以上にしてけさい。' }
  }
  if (username.length < 2 || username.length > 20) {
    return { ok: false, message: 'ユーザー名は 2〜20 文字にしてけさい。' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { username } },
  })

  if (error) {
    return { ok: false, message: error.message }
  }

  // メール確認 OFF ならその場でセッション発行 → タイムラインへ
  if (data.session) {
    revalidatePath('/', 'layout')
    redirect('/')
  }

  // メール確認 ON の場合
  return {
    ok: true,
    message:
      '確認メール送ったっちゃ。受信箱のリンクを踏んでからログインしてけさい。',
  }
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}
