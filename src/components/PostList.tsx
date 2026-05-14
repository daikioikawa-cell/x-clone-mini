import PostItem from './PostItem'

export type PostWithProfile = {
  id: string
  content: string
  created_at: string
  user_id: string
  profiles: { username: string }
}

export default function PostList({
  posts,
  currentUserId,
}: {
  posts: PostWithProfile[]
  currentUserId: string
}) {
  if (posts.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500">
        まだ何もつぶやかれてねぇっちゃ。一番乗りしてけさい！
      </div>
    )
  }

  return (
    <ul>
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          isOwner={post.user_id === currentUserId}
        />
      ))}
    </ul>
  )
}
