import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { usePostById, useUpdatePost } from '../hooks/usePosts';
import { PostDetailSkeleton } from '../components/ui/Skeleton';
import { MarkdownEditor } from '../components/MarkdownEditor';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { ArrowLeft, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export function EditPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, error } = usePostById(id);
  const updatePost = useUpdatePost();

  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });
  const [errors, setErrors] = useState({});
  const [isInitialized, setIsInitialized] = useState(false);
  const draftKey = `edit-post-${id}`;

  // Sync fetched post data into form state (once)
  useEffect(() => {
    if (data?.data && !isInitialized) {
      setFormData({
        title: data.data.title || '',
        content: data.data.content || '',
      });
      setIsInitialized(true);
    }
  }, [data, isInitialized]);

  const handleTitleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleContentChange = (content) => {
    setFormData((prev) => ({
      ...prev,
      content: content || '',
    }));
    if (errors.content) {
      setErrors((prev) => ({ ...prev, content: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    if (formData.content.trim().length < 10) {
      newErrors.content = 'Content must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await updatePost.mutateAsync({ id, data: formData });
      // Clear draft on successful submission
      localStorage.removeItem(`draft-${draftKey}`);
      toast.success('Post updated successfully');
      navigate(`/posts/${id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update post');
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
        <h3 className="text-lg font-semibold text-text-primary-theme mb-2">
          Failed to load post
        </h3>
        <p className="text-text-secondary-theme mb-6">
          This post could not be loaded for editing.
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

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in px-0">
      {/* Back Link */}
      <Link
        to={`/posts/${id}`}
        className="inline-flex items-center gap-2 text-sm text-text-secondary-theme hover:text-text-primary-theme mb-6 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        Back to Post
      </Link>

      {/* Form Card */}
      <div className="glass-card border border-border-theme rounded-2xl p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary-theme mb-6">
          Edit Post
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6" id="edit-post-form">
          <Input
            id="edit-post-title"
            label="Title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleTitleChange}
            placeholder="Enter post title"
            error={errors.title}
            required
          />

          <div>
            <label className="block text-sm font-medium text-text-secondary-theme mb-2">
              Content
            </label>
            <MarkdownEditor
              id="edit-post-content"
              value={formData.content}
              onChange={handleContentChange}
              placeholder="Write your post content here... (Markdown supported)"
              draftKey={draftKey}
            />
            {errors.content && (
              <p className="text-xs text-red-400 mt-2">{errors.content}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              type="submit"
              isLoading={updatePost.isPending}
              className="flex-1"
              size="lg"
              id="save-post-btn"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate(`/posts/${id}`)}
              className="flex-1 sm:flex-initial"
              size="lg"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}