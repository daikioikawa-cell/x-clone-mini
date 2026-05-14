import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Header from '@/components/Header'
import PostForm from '@/components/PostForm'
import PostList, { type PostWithProfile } from '@/components/PostList'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('username')
    .eq('id', user.id)
    .single()

  const { data: posts } = await supabase
    .from('posts')
    .select('id, content, created_at, user_id, profiles!inner(username)')
    .order('created_at', { ascending: false })
    .limit(50)

  const postsTyped = (posts ?? []) as unknown as PostWithProfile[]

  return (
    <main className="mx-auto min-h-screen max-w-[600px] md:border-x md:border-gray-200">
      <Header username={profile?.username ?? 'user'} />
      <PostForm username={profile?.username ?? 'user'} />
      <PostList posts={postsTyped} currentUserId={user.id} />
    </main>
  )
}
