import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { commentsAPI } from '../lib/apiService.js';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../lib/utils.js';

export const commentKeys = {
  all: ['comments'],
  byPost: (postId) => [...commentKeys.all, postId],
};

// ── Fetch Comments for a Post ─────────────────────────────
export function useComments(postId) {
  return useQuery({
    queryKey: commentKeys.byPost(postId),
    queryFn: () => commentsAPI.getByPost(postId),
    staleTime: 1000 * 60 * 1,
    enabled: !!postId,
  });
}

// ── Create Comment ────────────────────────────────────────
export function useCreateComment(postId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => commentsAPI.create(postId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentKeys.byPost(postId) });
      toast.success('Comment added!');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

// ── Delete Comment ────────────────────────────────────────
export function useDeleteComment(postId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId) => commentsAPI.delete(postId, commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentKeys.byPost(postId) });
      toast.success('Comment deleted!');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}
