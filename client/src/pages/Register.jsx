import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const Register = () => {
  const { register: authRegister } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState('candidate');
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const payload = { ...data, role };
      await authRegister(payload);
      toast.success('Account created successfully!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-[450px] w-full bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-lg p-lg">
        <div className="text-center mb-xl">
          <h2 className="font-display-lg text-headline-lg text-primary mb-sm">Create an account</h2>
          <p className="font-body-md text-on-surface-variant">
            Join us and find your next opportunity
          </p>
        </div>

        <div className="flex justify-center mb-xl">
          <div className="bg-surface-container p-1 rounded-xl inline-flex w-full">
            <button
              type="button"
              className={`flex-1 px-md py-sm font-label-md text-label-md rounded-lg transition-all ${
                role === 'candidate' ? 'bg-surface-container-lowest shadow text-primary' : 'text-on-surface-variant hover:text-primary'
              }`}
              onClick={() => setRole('candidate')}
            >
              Candidate
            </button>
            <button
              type="button"
              className={`flex-1 px-md py-sm font-label-md text-label-md rounded-lg transition-all ${
                role === 'employer' ? 'bg-surface-container-lowest shadow text-primary' : 'text-on-surface-variant hover:text-primary'
              }`}
              onClick={() => setRole('employer')}
            >
              Employer
            </button>
          </div>
        </div>
        
        <form className="space-y-md" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block font-label-md text-label-md text-on-background mb-xs">Full Name</label>
            <input
              type="text"
              {...register('name', { required: 'Name is required' })}
              className="block w-full bg-surface-container border border-outline-variant rounded-lg px-md py-sm focus:outline-none focus:border-secondary font-body-md transition-colors"
              placeholder="John Doe"
            />
            {errors.name && <p className="mt-xs font-label-md text-error">{errors.name.message}</p>}
          </div>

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
              {...register('password', { 
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' }
              })}
              className="block w-full bg-surface-container border border-outline-variant rounded-lg px-md py-sm focus:outline-none focus:border-secondary font-body-md transition-colors"
              placeholder="••••••••"
            />
            {errors.password && <p className="mt-xs font-label-md text-error">{errors.password.message}</p>}
          </div>

          {role === 'employer' && (
            <div>
              <label className="block font-label-md text-label-md text-on-background mb-xs">Company Name</label>
              <input
                type="text"
                {...register('companyName', { required: 'Company name is required for employers' })}
                className="block w-full bg-surface-container border border-outline-variant rounded-lg px-md py-sm focus:outline-none focus:border-secondary font-body-md transition-colors"
                placeholder="Acme Corp"
              />
              {errors.companyName && <p className="mt-xs font-label-md text-error">{errors.companyName.message}</p>}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-sm px-md rounded-xl font-bold text-white bg-secondary hover:opacity-90 transition-all disabled:opacity-50 mt-lg"
          >
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>
        
        <div className="mt-lg text-center border-t border-outline-variant pt-lg">
          <p className="font-body-md text-on-surface-variant">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-secondary hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
