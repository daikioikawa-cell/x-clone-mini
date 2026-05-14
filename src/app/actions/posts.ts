'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  const content = String(formData.get('content') ?? '').trim()
  if (!content) return
  if (content.length > 280) return

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { error } = await supabase
    .from('posts')
    .insert({ user_id: user.id, content })

  if (error) {
    console.error('createPost error:', error.message)
  }

  revalidatePath('/')
}

export async function deletePost(formData: FormData) {
  const id = String(formData.get('id') ?? '')
  if (!id) return

  const supabase = await createClient()
  // RLS により他人の投稿は弾かれる
  const { error } = await supabase.from('posts').delete().eq('id', id)

  if (error) {
    console.error('deletePost error:', error.message)
  }

  revalidatePath('/')
}
