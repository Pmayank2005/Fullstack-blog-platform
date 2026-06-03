export function PostCardSkeleton() {
  return (
    <div className="glass-card border border-border-theme rounded-2xl p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="skeleton w-10 h-10 rounded-full" />
        <div className="space-y-2">
          <div className="skeleton w-24 h-3 rounded" />
          <div className="skeleton w-16 h-2.5 rounded" />
        </div>
      </div>
      <div className="skeleton w-3/4 h-5 rounded" />
      <div className="space-y-2">
        <div className="skeleton w-full h-3 rounded" />
        <div className="skeleton w-full h-3 rounded" />
        <div className="skeleton w-2/3 h-3 rounded" />
      </div>
      <div className="flex gap-3 pt-2">
        <div className="skeleton w-20 h-7 rounded-lg" />
        <div className="skeleton w-20 h-7 rounded-lg" />
      </div>
    </div>
  );
}

export function PostListSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function PostDetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="skeleton w-2/3 h-10 rounded-lg" />
      <div className="flex items-center gap-4">
        <div className="skeleton w-12 h-12 rounded-full" />
        <div className="space-y-2">
          <div className="skeleton w-28 h-4 rounded" />
          <div className="skeleton w-20 h-3 rounded" />
        </div>
      </div>
      <div className="space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton w-full h-4 rounded" />
        ))}
        <div className="skeleton w-3/4 h-4 rounded" />
      </div>
    </div>
  );
}

export function CommentSkeleton() {
  return (
    <div className="flex gap-3 p-4">
      <div className="skeleton w-8 h-8 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="skeleton w-24 h-3 rounded" />
        <div className="skeleton w-full h-3 rounded" />
        <div className="skeleton w-2/3 h-3 rounded" />
      </div>
    </div>
  );
}

// Generic Skeleton for fallback loading states
export function Skeleton() {
  return <PostDetailSkeleton />;
}
