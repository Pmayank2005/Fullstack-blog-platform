import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { usePostById, useDeletePost } from '../hooks/usePosts';
import { useComments, useCreateComment, useDeleteComment } from '../hooks/useComments';
import { useAuth } from '../context/AuthContext';
import { PostDetailSkeleton, CommentSkeleton } from '../components/ui/Skeleton';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Textarea from '../components/ui/Textarea';
import { formatDate, timeAgo } from '../lib/utils';
import { Pencil, Trash2, ArrowLeft, Calendar, MessageSquare, Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import toast from 'react-hot-toast';

export function SinglePostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');

  const { data, isLoading, error } = usePostById(id);
  const deletePost = useDeletePost();

  const { data: commentsData, isLoading: isCommentsLoading } = useComments(id);
  const createComment = useCreateComment(id);
  const deleteComment = useDeleteComment(id);

  const post = data?.data?.post || data?.data;
  const comments = commentsData?.data?.comments || [];

  // Check if current user is the post author
  const isAuthor = user && post?.authorId === user.id;
  const isAdmin = user && user.role === 'ADMIN';
  const canEditPost = isAuthor || isAdmin;
  const canDeletePost = isAuthor || isAdmin;

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post? This cannot be undone.')) {
      return;
    }

    try {
      await deletePost.mutateAsync(id);
      navigate('/posts');
    } catch {
      // Error toast is handled by the hook
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      await createComment.mutateAsync({ content: commentText.trim() });
      setCommentText('');
    } catch {
      // Error handled by hook
    }
  };

  const handleCommentDelete = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await deleteComment.mutateAsync(commentId);
    } catch {
      // Error handled by hook
    }
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto animate-fade-in px-0">
        <PostDetailSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
          style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
          <Trash2 className="w-8 h-8 text-red-400" />
        </div>
        <h3 className="text-lg font-semibold text-text-primary-theme mb-2">
          Post not found
        </h3>
        <p className="text-text-secondary-theme mb-6">
          {error.response?.status === 404
            ? 'This post may have been deleted or never existed.'
            : 'Something went wrong while loading this post.'}
        </p>
        <Link to="/posts">
          <Button variant="secondary">
            <ArrowLeft className="w-4 h-4" />
            Back to Posts
          </Button>
        </Link>
      </div>
    );
  }

  if (!post) return null;

  return (
    <article className="w-full max-w-4xl mx-auto animate-fade-in px-0">
      {/* ── Back Link ──────────────────────────────── */}
      <div className="mb-8">
        <Link
          to="/posts"
          className="inline-flex items-center gap-2 text-sm text-text-secondary-theme hover:text-text-primary-theme transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Posts
        </Link>
      </div>

      {/* ── Post Card ──────────────────────────────── */}
      <div className="glass-card rounded-2xl overflow-hidden mb-8">
        {/* Header */}
        <div className="p-8">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <h1 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary-theme mb-4 leading-tight">
                {post.title}
              </h1>
            </div>

            {/* Meta Info + Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pb-6"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              {/* Author Info */}
              <div className="flex items-center gap-4">
                <Avatar username={post.author?.username} size="md" />
                <div>
                  <p className="text-sm font-medium text-text-primary-theme">
                    {post.author?.username}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-text-secondary-theme/60 mt-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(post.createdAt)}
                    </span>
                    {post.updatedAt !== post.createdAt && (
                      <span>
                        · Updated {formatDate(post.updatedAt)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions — only for author or admin */}
              {canEditPost && (
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate(`/posts/${post.id}/edit`)}
                    id="edit-post-btn"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    isLoading={deletePost.isPending}
                    onClick={handleDelete}
                    id="delete-post-btn"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {isAdmin && !isAuthor ? 'Delete (Admin)' : 'Delete'}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="prose dark:prose-invert max-w-none text-text-secondary-theme">
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({...props}) => <h1 className="text-3xl font-bold mb-4 text-text-primary-theme mt-6" {...props} />,
                h2: ({...props}) => <h2 className="text-2xl font-bold mb-3 text-text-primary-theme mt-5" {...props} />,
                h3: ({...props}) => <h3 className="text-xl font-bold mb-2 text-text-primary-theme mt-4" {...props} />,
                h4: ({...props}) => <h4 className="text-lg font-bold mb-2 text-text-primary-theme mt-3" {...props} />,
                h5: ({...props}) => <h5 className="text-base font-bold mb-2 text-text-primary-theme" {...props} />,
                h6: ({...props}) => <h6 className="text-sm font-bold mb-2 text-text-primary-theme" {...props} />,
                p: ({...props}) => <p className="mb-4 text-text-secondary-theme leading-relaxed" {...props} />,
                a: ({...props}) => <a className="text-[#3B82F6] hover:text-[#67E8F9] underline" {...props} />,
                blockquote: ({...props}) => <blockquote className="border-l-4 border-[#3B82F6] pl-4 my-4 text-text-secondary-theme/80 italic" {...props} />,
                code: ({inline, ...props}) => 
                  inline ? 
                    <code className="px-2 py-1 rounded text-sm text-text-secondary-theme font-mono" style={{ background: 'rgba(59,130,246,0.08)' }} {...props} /> :
                    <code className="block p-4 rounded-lg my-4 text-text-secondary-theme font-mono text-sm overflow-x-auto" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }} {...props} />,
                pre: ({...props}) => <pre className="rounded-lg my-4 overflow-x-auto" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '1rem' }} {...props} />,
                ul: ({...props}) => <ul className="list-disc list-inside mb-4 text-text-secondary-theme space-y-2" {...props} />,
                ol: ({...props}) => <ol className="list-decimal list-inside mb-4 text-text-secondary-theme space-y-2" {...props} />,
                li: ({...props}) => <li className="text-text-secondary-theme" {...props} />,
                table: ({...props}) => <table className="w-full border-collapse my-4" style={{ border: '1px solid rgba(255,255,255,0.08)' }} {...props} />,
                th: ({...props}) => <th className="px-4 py-2 text-text-primary-theme font-bold text-left" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(59,130,246,0.06)' }} {...props} />,
                td: ({...props}) => <td className="px-4 py-2 text-text-secondary-theme" style={{ border: '1px solid rgba(255,255,255,0.08)' }} {...props} />,
                img: ({...props}) => <img className="max-w-full h-auto rounded-lg my-4" {...props} />,
                hr: () => <hr className="my-6" style={{ borderColor: 'rgba(255,255,255,0.08)' }} />,
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </div>
      </div>

      {/* ── Comments Section ─────────────────────── */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-8">
          <div className="flex items-center gap-2.5 mb-8 pb-6"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <MessageSquare className="w-5 h-5 text-[#3B82F6]" />
            <h2 className="text-2xl font-heading font-bold text-text-primary-theme">
              Discussion
            </h2>
            <span className="ml-auto text-sm text-text-secondary-theme/60">
              {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
            </span>
          </div>

          {/* Comment input form */}
          {user ? (
            <form onSubmit={handleCommentSubmit} className="space-y-4 mb-8 pb-8"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="flex items-start gap-4">
                <Avatar username={user?.username} size="md" className="flex-shrink-0" />
                <div className="flex-1 space-y-3">
                  <Textarea
                    id="comment-input"
                    placeholder="Share your thoughts on this post..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    rows={3}
                    required
                  />
                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      size="md"
                      isLoading={createComment.isPending}
                      disabled={!commentText.trim()}
                      id="submit-comment"
                    >
                      <Send className="w-4 h-4" />
                      Post Comment
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <div className="p-4 rounded-xl text-center mb-8"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
              <p className="text-sm text-text-secondary-theme">
                Please{' '}
                <Link to="/login" className="text-[#3B82F6] hover:underline font-medium">
                  log in
                </Link>{' '}
                to join the discussion.
              </p>
            </div>
          )}

          {/* Comments List */}
          {isCommentsLoading ? (
            <div className="space-y-4">
              <CommentSkeleton />
              <CommentSkeleton />
            </div>
          ) : comments.length > 0 ? (
            <div className="space-y-4">
              {comments.map((comment) => {
                const isCommentAuthor = user && (comment.authorId === user.id || comment.author?.id === user.id);
                const isPostAuthor = user && post.authorId === user.id;
                const isAdmin = user && user.role === 'ADMIN';
                const canDelete = isCommentAuthor || isPostAuthor || isAdmin;

                return (
                  <div
                    key={comment.id}
                    className="flex gap-4 p-4 rounded-xl transition-all duration-200"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <Avatar username={comment.author?.username} size="sm" className="flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-medium text-text-primary-theme">
                            {comment.author?.username}
                          </span>
                          {comment.author?.id === post.authorId && (
                            <span className="px-1.5 py-0.5 text-[10px] font-semibold text-[#3B82F6] rounded"
                              style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
                              Author
                            </span>
                          )}
                        </div>
                        {canDelete && (
                          <button
                            onClick={() => handleCommentDelete(comment.id)}
                            className="text-text-secondary-theme hover:text-red-400 transition-colors"
                            title="Delete comment"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-text-secondary-theme/60 mb-2">
                        {timeAgo(comment.createdAt)}
                      </p>
                      <p className="text-sm text-text-secondary-theme break-words">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <MessageSquare className="w-8 h-8 text-text-secondary-theme/40 mb-3" />
              <p className="text-sm text-text-secondary-theme">
                No comments yet. Be the first to share your thoughts!
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}