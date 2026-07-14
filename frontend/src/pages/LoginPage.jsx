import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../lib/utils';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';
import { Mail, Lock } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(formData);
      toast.success('Welcome back!');
      navigate('/posts');
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card border border-border-theme rounded-2xl shadow-2xl shadow-black/20 p-8">
      <h1 className="text-2xl font-heading font-bold text-text-primary-theme text-center mb-1">
        Welcome Back
      </h1>
      <p className="text-center text-text-secondary-theme mb-8 text-sm">
        Sign in to continue to BlogHub
      </p>

      <form onSubmit={handleSubmit} className="space-y-5" id="login-form">
        <div className="relative">
          <Input
            id="login-email"
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="relative">
          <Input
            id="login-password"
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
        </div>

        <Button
          type="submit"
          isLoading={isLoading}
          className="w-full"
          size="lg"
          id="login-submit"
        >
          Sign In
        </Button>
      </form>

      <p className="text-center text-text-secondary-theme mt-6 text-sm">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="text-primary hover:text-accent font-medium transition-colors"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
