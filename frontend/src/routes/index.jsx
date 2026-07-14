import { BrowserRouter, Routes as ReactRoutes, Route } from 'react-router-dom';
import { ProtectedRoute, PublicRoute } from './ProtectedRoute';
import { ProtectedAdminRoute } from './ProtectedAdminRoute';
import { MainLayout } from '../layouts/MainLayout';
import { AuthLayout } from '../layouts/AuthLayout';

// Landing Page (Public)
import { LandingPage } from '../pages/LandingPage';

// Auth Pages
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';

// Blog Pages
import { PostsPage } from '../pages/PostsPage';
import { SinglePostPage } from '../pages/SinglePostPage';
import { CreatePostPage } from '../pages/CreatePostPage';
import { EditPostPage } from '../pages/EditPostPage';

// Admin Pages
import { AdminDashboard } from '../pages/AdminDashboard';

export function Routes() {
  return (
    <BrowserRouter>
      <ReactRoutes>
        {/* ── Landing Page (Public) ─────────────────── */}
        <Route path="/" element={<LandingPage />} />

        {/* ── Auth Routes (Public) ──────────────────── */}
        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <RegisterPage />
              </PublicRoute>
            }
          />
        </Route>

        {/* ── Main Routes (Protected) ───────────────── */}
        <Route element={<MainLayout />}>
          <Route
            path="/posts"
            element={
              <ProtectedRoute>
                <PostsPage />
              </ProtectedRoute>
            }
          />
          {/* MUST be before /posts/:id to avoid matching "create" as an id */}
          <Route
            path="/posts/create"
            element={
              <ProtectedRoute>
                <CreatePostPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/posts/:id"
            element={
              <ProtectedRoute>
                <SinglePostPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/posts/:id/edit"
            element={
              <ProtectedRoute>
                <EditPostPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <AdminDashboard />
              </ProtectedAdminRoute>
            }
          />
        </Route>
      </ReactRoutes>
    </BrowserRouter>
  );
}
