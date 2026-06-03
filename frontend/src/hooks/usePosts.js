import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { postsAPI } from '../lib/apiService.js';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../lib/utils.js';

// ── Query Keys ────────────────────────────────────────────
export const postKeys = {
  all: ['posts'],
  lists: () => [...postKeys.all, 'list'],
  list: (filters) => [...postKeys.lists(), filters],
  details: () => [...postKeys.all, 'detail'],
  detail: (slug) => [...postKeys.details(), slug],
  detailById: (id) => [...postKeys.all, 'detailById', id],
  myPosts: (filters) => [...postKeys.all, 'my', filters],
};

// ── Fetch All Posts ───────────────────────────────────────
export function usePosts(params = {}) {
  return useQuery({
    queryKey: postKeys.list(params),
    queryFn: () => postsAPI.getAll(params),
    staleTime: 1000 * 60 * 2, // 2 minutes
    placeholderData: (previousData) => previousData, // Keep previous data while fetching new page
  });
}

// ── Fetch Single Post by Slug ─────────────────────────────
export function usePost(slug) {
  return useQuery({
    queryKey: postKeys.detail(slug),
    queryFn: () => postsAPI.getBySlug(slug),
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled: !!slug, // Don't fetch if slug is falsy
  });
}

// ── Fetch Single Post by ID (for editing) ─────────────────
export function usePostById(id) {
  return useQuery({
    queryKey: postKeys.detailById(id),
    queryFn: () => postsAPI.getById(id),
    staleTime: 1000 * 60 * 5,
    enabled: !!id,
  });
}

// ── Fetch My Posts ────────────────────────────────────────
export function useMyPosts(params = {}) {
  return useQuery({
    queryKey: postKeys.myPosts(params),
    queryFn: () => postsAPI.getMyPosts(params),
    staleTime: 1000 * 60 * 1,
  });
}

// ── Create Post ───────────────────────────────────────────
export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => postsAPI.create(data),
    onSuccess: () => {
      // Invalidate all post lists so they refetch
      queryClient.invalidateQueries({ queryKey: postKeys.lists() });
      queryClient.invalidateQueries({ queryKey: postKeys.myPosts({}) });
      toast.success('Post created successfully!');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

// ── Update Post ───────────────────────────────────────────
export function useUpdatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => postsAPI.update(id, data),
    onSuccess: (response) => {
      // Invalidate lists AND the specific post detail
      queryClient.invalidateQueries({ queryKey: postKeys.lists() });
      queryClient.invalidateQueries({ queryKey: postKeys.myPosts({}) });
      // Update the specific post in cache
      if (response?.data?.post?.slug) {
        queryClient.invalidateQueries({ 
          queryKey: postKeys.detail(response.data.post.slug) 
        });
      }
      toast.success('Post updated successfully!');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

// ── Delete Post ───────────────────────────────────────────
export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => postsAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.all });
      toast.success('Post deleted successfully!');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}
