import * as postService from '../services/post.service.js';

export const getAllPosts = async (req, res) => {
  const { page, limit, sortBy, order, search } = req.query;
  const result = await postService.getAllPosts({ page, limit, sortBy, order, search });

  res.status(200).json({
    success: true,
    data: result,
  });
};

export const getPostBySlug = async (req, res) => {
  const post = await postService.getPostBySlug(req.params.slug);

  res.status(200).json({
    success: true,
    data: { post },
  });
};

export const getPostById = async (req, res) => {
  const post = await postService.getPostById(req.params.id);

  res.status(200).json({
    success: true,
    data: { post },
  });
};

export const createPost = async (req, res) => {
  const post = await postService.createPost(req.body, req.user.id);

  res.status(201).json({
    success: true,
    message: 'Post created successfully',
    data: { post },
  });
};

export const updatePost = async (req, res) => {
  const post = await postService.updatePost(req.params.id, req.body, req.user);

  res.status(200).json({
    success: true,
    message: 'Post updated successfully',
    data: { post },
  });
};

export const deletePost = async (req, res) => {
  const result = await postService.deletePost(req.params.id, req.user);

  res.status(200).json({
    success: true,
    message: result.message,
  });
};

export const getMyPosts = async (req, res) => {
  const { page, limit } = req.query;
  const result = await postService.getPostsByUser(req.user.id, { page, limit });

  res.status(200).json({
    success: true,
    data: result,
  });
};
