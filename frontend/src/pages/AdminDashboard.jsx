import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import { ArrowLeft, Users, FileText, MessageSquare, Trash2, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';

/**
 * Fetch admin stats
 */
const fetchStats = async () => {
  const { data } = await api.get('/admin/stats');
  return data.data;
};

/**
 * Fetch users with pagination
 */
const fetchUsers = async (page = 1) => {
  const { data } = await api.get('/admin/users', {
    params: { page, limit: 10 }
  });
  return data.data;
};

/**
 * Delete user mutation
 */
const deleteUserAPI = async (userId) => {
  const { data } = await api.delete(`/admin/users/${userId}`);
  return data;
};

export function AdminDashboard() {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Fetch stats
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['adminStats'],
    queryFn: fetchStats,
  });

  // Fetch users
  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ['adminUsers', currentPage],
    queryFn: () => fetchUsers(currentPage),
  });

  // Delete user mutation
  const deleteUserMutation = useMutation({
    mutationFn: deleteUserAPI,
    onSuccess: () => {
      toast.success('User deleted successfully');
      setDeleteConfirmId(null);
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
      queryClient.invalidateQueries({ queryKey: ['adminStats'] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete user');
    },
  });

  const handleDeleteUser = (userId) => {
    deleteUserMutation.mutate(userId);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-25%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-60 blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)' }} />
        <div className="absolute bottom-[-25%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-50 blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(103,232,249,0.10), transparent 70%)' }} />
      </div>

      {/* Header */}
      <div className="glass-navbar border-b sticky top-0 z-40"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <Link
              to="/posts"
              className="inline-flex items-center gap-2 text-text-secondary-theme hover:text-[#3B82F6] transition-colors hover-float focus-ring p-1 rounded"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#67E8F9] bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-fade-in">
          {/* Total Users */}
          <div className="glass-card glass-panel hover-float group overflow-hidden relative">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
              style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.06), transparent)' }} />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary-theme uppercase tracking-wider">Total Users</h3>
                <div className="p-3 rounded-xl transition-colors"
                  style={{ background: 'rgba(59,130,246,0.12)' }}>
                  <Users className="w-6 h-6 text-[#3B82F6]" />
                </div>
              </div>
              <p className="text-4xl font-heading font-bold text-text-primary-theme">
                {statsLoading ? (
                  <span className="animate-pulse">-</span>
                ) : (
                  stats?.totalUsers || 0
                )}
              </p>
              <p className="text-xs text-text-secondary-theme/60 mt-2">Active members</p>
            </div>
          </div>

          {/* Total Posts */}
          <div className="glass-card glass-panel hover-float group overflow-hidden relative">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
              style={{ background: 'linear-gradient(135deg, rgba(96,165,250,0.06), transparent)' }} />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary-theme uppercase tracking-wider">Total Posts</h3>
                <div className="p-3 rounded-xl transition-colors"
                  style={{ background: 'rgba(96,165,250,0.12)' }}>
                  <FileText className="w-6 h-6 text-[#60A5FA]" />
                </div>
              </div>
              <p className="text-4xl font-heading font-bold text-text-primary-theme">
                {statsLoading ? (
                  <span className="animate-pulse">-</span>
                ) : (
                  stats?.totalPosts || 0
                )}
              </p>
              <p className="text-xs text-text-secondary-theme/60 mt-2">Published articles</p>
            </div>
          </div>

          {/* Total Comments */}
          <div className="glass-card glass-panel hover-float group overflow-hidden relative">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
              style={{ background: 'linear-gradient(135deg, rgba(103,232,249,0.06), transparent)' }} />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary-theme uppercase tracking-wider">Total Comments</h3>
                <div className="p-3 rounded-xl transition-colors"
                  style={{ background: 'rgba(103,232,249,0.12)' }}>
                  <MessageSquare className="w-6 h-6 text-[#67E8F9]" />
                </div>
              </div>
              <p className="text-4xl font-heading font-bold text-text-primary-theme">
                {statsLoading ? (
                  <span className="animate-pulse">-</span>
                ) : (
                  stats?.totalComments || 0
                )}
              </p>
              <p className="text-xs text-text-secondary-theme/60 mt-2">Total discussions</p>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="glass-panel overflow-hidden animate-slide-up">
          <div className="backdrop-blur p-6"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <h2 className="text-2xl font-heading font-bold text-text-primary-theme">
              Users Management
            </h2>
            <p className="text-sm text-text-secondary-theme mt-1">Manage platform users and permissions</p>
          </div>

          {usersLoading ? (
            <div className="p-12 flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 text-[#3B82F6] animate-spin mb-3" />
              <p className="text-text-secondary-theme">Loading users...</p>
            </div>
          ) : usersData?.users && usersData.users.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full table-auto">
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(59,130,246,0.04)' }}>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#3B82F6] uppercase tracking-wider whitespace-nowrap">
                        Username
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#3B82F6] uppercase tracking-wider whitespace-nowrap">
                        Email
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#3B82F6] uppercase tracking-wider whitespace-nowrap">
                        Role
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#3B82F6] uppercase tracking-wider whitespace-nowrap">
                        Posts
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#3B82F6] uppercase tracking-wider whitespace-nowrap">
                        Comments
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#3B82F6] uppercase tracking-wider whitespace-nowrap">
                        Joined
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#3B82F6] uppercase tracking-wider whitespace-nowrap">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersData.users.map((user) => (
                      <tr key={user.id} className="group transition-colors"
                        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(59,130,246,0.03)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                        <td className="px-6 py-4">
                          <div className="max-w-[14rem]">
                            <span className="text-sm font-medium text-text-secondary-theme group-hover:text-[#3B82F6] transition-colors truncate block whitespace-nowrap">
                              {user.username}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="max-w-[20rem]">
                            <span className="text-sm text-text-secondary-theme truncate block whitespace-nowrap">
                              {user.email}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold backdrop-blur transition-all whitespace-nowrap`}
                            style={user.role === 'ADMIN'
                              ? { background: 'rgba(103,232,249,0.12)', color: '#67E8F9', border: '1px solid rgba(103,232,249,0.25)' }
                              : { background: 'rgba(59,130,246,0.12)', color: '#3B82F6', border: '1px solid rgba(59,130,246,0.25)' }
                            }>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-medium text-text-secondary-theme px-2.5 py-1 rounded-lg"
                            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}>
                            {user._count?.posts || 0}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-medium text-text-secondary-theme px-2.5 py-1 rounded-lg"
                            style={{ background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.15)' }}>
                            {user._count?.comments || 0}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-text-secondary-theme">
                            {new Date(user.createdAt).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => setDeleteConfirmId(user.id)}
                            disabled={deleteUserMutation.isPending && deleteConfirmId === user.id}
                            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg text-red-400 hover:text-red-300 transition-all disabled:opacity-50 focus-ring"
                            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}
                          >
                            {deleteUserMutation.isPending && deleteConfirmId === user.id ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <Trash2 className="w-3 h-3" />
                            )}
                            <span>Delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {usersData?.pagination && (
                <div className="px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(59,130,246,0.03)' }}>
                  <span className="text-sm text-text-secondary-theme">
                    Page <span className="font-semibold text-text-secondary-theme">{usersData.pagination.currentPage}</span> of <span className="font-semibold text-text-secondary-theme">{usersData.pagination.totalPages}</span> •
                    {' '}<span className="font-semibold text-text-secondary-theme">{usersData.pagination.total}</span> users
                  </span>
                  <div className="flex gap-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={!usersData.pagination.hasPrevPage}
                      onClick={() => setCurrentPage(p => p - 1)}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={!usersData.pagination.hasNextPage}
                      onClick={() => setCurrentPage(p => p + 1)}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="p-12 text-center">
              <MessageSquare className="w-12 h-12 text-text-secondary-theme/40 mx-auto mb-3" />
              <p className="text-text-secondary-theme">No users found</p>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      {deleteConfirmId && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-fade-in"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}>
          <div className="glass-modal animate-scale-in p-6"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.10)',
              maxWidth: '400px',
              width: '100%',
            }}>
            <h3 className="text-xl font-heading font-bold text-text-primary-theme mb-3">
              Delete User?
            </h3>
            <p className="text-sm text-text-secondary-theme mb-6 leading-relaxed">
              This action cannot be undone. The user and all their posts and comments will be permanently deleted from the system.
            </p>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setDeleteConfirmId(null)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                className="flex-1"
                onClick={() => handleDeleteUser(deleteConfirmId)}
                isLoading={deleteUserMutation.isPending && deleteConfirmId}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}