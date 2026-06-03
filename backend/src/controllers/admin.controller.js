import * as adminService from '../services/admin.service.js';

export const getStats = async (req, res) => {
  const stats = await adminService.getStats();

  res.status(200).json({
    success: true,
    data: stats,
  });
};

export const getAllUsers = async (req, res) => {
  const { page, limit } = req.query;
  const result = await adminService.getAllUsers({ page, limit });

  res.status(200).json({
    success: true,
    data: result,
  });
};

export const deleteUser = async (req, res) => {
  const { userId } = req.params;
  const result = await adminService.deleteUser(userId, req.user.id);

  res.status(200).json({
    success: true,
    message: result.message,
  });
};
