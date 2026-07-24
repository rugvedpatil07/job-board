import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      toast.success('Successfully logged in!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-[450px] w-full bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-lg p-lg">
        <div className="text-center mb-xl">
          <h2 className="font-display-lg text-headline-lg text-primary mb-sm">Welcome back</h2>
          <p className="font-body-md text-on-surface-variant">
            Sign in to your account
          </p>
        </div>
        
        <form className="space-y-lg" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block font-label-md text-label-md text-on-background mb-xs">Email address</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              className="block w-full bg-surface-container border border-outline-variant rounded-lg px-md py-sm focus:outline-none focus:border-secondary font-body-md transition-colors"
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-xs font-label-md text-error">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block font-label-md text-label-md text-on-background mb-xs">Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required' })}
              className="block w-full bg-surface-container border border-outline-variant rounded-lg px-md py-sm focus:outline-none focus:border-secondary font-body-md transition-colors"
              placeholder="••••••••"
            />
            {errors.password && <p className="mt-xs font-label-md text-error">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-sm px-md rounded-xl font-bold text-white bg-secondary hover:opacity-90 transition-all disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        
        <div className="mt-lg text-center border-t border-outline-variant pt-lg">
          <p className="font-body-md text-on-surface-variant">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-secondary hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
