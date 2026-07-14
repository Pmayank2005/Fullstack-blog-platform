import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePosts } from '../hooks/usePosts';
import { PostListSkeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import Pagination from '../components/ui/Pagination';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import { truncate, formatDate } from '../lib/utils';
import { Plus, Search, ArrowUpDown, BookOpen, MessageSquare, X } from 'lucide-react';

export function PostsPage() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');

  useEffect(() => {
    const timeout = setTimeout(() => setSearch(query.trim()), 300);
    return () => clearTimeout(timeout);
  }, [query]);

  const { data, isLoading, error } = usePosts({
    page,
    limit: 9,
    search: search || undefined,
    sortBy,
    order,
  });

  const posts = data?.data?.posts || [];
  const pagination = data?.data?.pagination;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
          style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
          <BookOpen className="w-8 h-8 text-red-400" />
        </div>
        <h3 className="text-lg font-semibold text-text-primary-theme mb-2">Failed to load posts</h3>
        <p className="text-text-secondary-theme">Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-fade-in">
      {/* ── Header ────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-6">
        <div className="flex-1">
          <h1 className="text-4xl sm:text-5xl font-heading font-bold bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#67E8F9] bg-clip-text text-transparent mb-2">
            Blog Posts
          </h1>
          <p className="text-text-secondary-theme text-base">
            Discover and share stories with the community
          </p>
        </div>
        <Link to="/posts/create" className="shrink-0">
          <Button size="md" id="create-post-btn" className="w-full sm:w-auto">
            <Plus className="w-4 h-4" />
            New Post
          </Button>
        </Link>
      </div>

      {/* ── Search & Sort Bar ─────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary-theme/60 pointer-events-none" />
          <input
            id="search-posts"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            style={{ paddingLeft: "40px" }}
            placeholder="Search posts..."
            className="w-full pl-12 pr-10 py-3 glass-input border rounded-xl text-text-primary-theme placeholder:text-text-secondary-theme/50 transition-all duration-300 focus:outline-none focus-ring"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSearch('');
                setPage(1);
              }}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary-theme hover:text-text-primary-theme transition-colors p-1 rounded"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="relative">
          <ArrowUpDown className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary-theme/60 pointer-events-none" />
          <select
            id="sort-posts"
            value={`${sortBy}-${order}`}
            onChange={(e) => {
              const [newSortBy, newOrder] = e.target.value.split('-');
              setSortBy(newSortBy);
              setOrder(newOrder);
              setPage(1);
            }}
            style={{ paddingLeft: "40px" }}
            className="w-full sm:w-64 pl-12 pr-4 py-3 glass-input border rounded-xl text-text-primary-theme appearance-none cursor-pointer transition-all duration-300 focus:outline-none focus-ring"
          >
            <option value="createdAt-desc">Newest First</option>
            <option value="createdAt-asc">Oldest First</option>
            <option value="title-asc">Title A–Z</option>
            <option value="title-desc">Title Z–A</option>
          </select>
        </div>
      </div>

      {/* ── Posts Grid ────────────────────────────– */}
      {isLoading ? (
        <PostListSkeleton count={9} />
      ) : posts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-blur-in">
            {posts.map((post, idx) => (
              <Link key={post.id} to={`/posts/${post.id}`} className="group h-full">
                <article
                  className="glass-card rounded-2xl p-6 transition-all duration-300 h-full flex flex-col overflow-hidden relative"
                  style={{ animationDelay: `${idx * 0.05}s`, animation: 'slideUp 0.5s ease-out forwards' }}
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                    style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.06), transparent)' }} />

                  <div className="relative">
                    {/* Author row */}
                    <div className="flex items-center gap-3 mb-5">
                      <Avatar username={post.author?.username} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-text-secondary-theme truncate group-hover:text-[#3B82F6] transition-colors">
                          {post.author?.username}
                        </p>
                        <p className="text-xs text-text-secondary-theme/60">
                          {formatDate(post.createdAt)}
                        </p>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-lg font-heading font-bold text-text-primary-theme mb-3 line-clamp-2 group-hover:text-[#3B82F6] transition-colors duration-200 flex-1">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-sm text-text-secondary-theme mb-5 line-clamp-3 leading-relaxed flex-1">
                      {truncate(post.content, 120)}
                    </p>

                    {/* Footer - Auto positioned to bottom */}
                    <div className="flex items-center justify-between pt-5 mt-auto"
                      style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                      <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary-theme/70 group-hover:text-[#67E8F9] transition-colors">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span className="font-medium">{post._count?.comments || 0}</span>
                      </span>
                      <span className="text-xs text-text-secondary-theme/60 font-medium">
                        {formatDate(post.createdAt)}
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <Pagination pagination={pagination} onPageChange={setPage} />
        </>
      ) : (
        <EmptyState
          icon={BookOpen}
          title="No posts found"
          description={
            search
              ? `No posts matching "${search}". Try a different search term.`
              : 'Be the first to share something with the community!'
          }
          action={
            !search && (
              <Link to="/posts/create">
                <Button size="md">
                  <Plus className="w-4 h-4" />
                  Create First Post
                </Button>
              </Link>
            )
          }
        />
      )}
    </div>
  );
}
