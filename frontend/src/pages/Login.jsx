import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CiMail, CiLock, CiUser, CiPhone, CiRead, CiUnread } from 'react-icons/ci';
import heroBg from '../assets/hero_img.jpg';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const result = await login(formData.email, formData.password);
        if (result.success) {
          // Redirect based on role
          const user = JSON.parse(localStorage.getItem('user'));
          if (['super_admin', 'hotel_admin', 'restaurant_admin'].includes(user?.role)) {
            window.open('/admin/dashboard', '_blank');
            navigate('/');
          } else {
            navigate('/');
          }
        } else {
          setError(result.message);
        }
      } else {
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        const result = await register({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          phoneNumber: formData.phoneNumber
        });
        if (result.success) {
          setIsLogin(true);
          setError('Registration successful! Please login.');
        } else {
          setError(result.message);
        }
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-cover bg-center py-20 px-6"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${heroBg})` }}
    >
      <div className="bg-white/95 backdrop-blur-md w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-scale-up font-geist">
        {/* Toggle Header */}
        <div className="flex border-b border-zinc-100">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-5 text-center font-bold transition-all ${isLogin ? 'text-[#0f7d12] border-b-2 border-[#0f7d12] bg-[#0f7d12]/30' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-5 text-center font-bold transition-all ${!isLogin ? 'text-[#0f7d12] border-b-2 border-[#0f7d12] bg-[#0f7d12]/30' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Register
          </button>
        </div>

        <div className="p-8 md:p-10">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-gray-500">
              {isLogin ? "Please enter your details to login." : "Join us to enjoy exclusive luxury services."}
            </p>
          </div>

          {error && (
            <div className={`mb-6 p-4 rounded-xl text-sm ${error.includes('successful') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="relative">
                <CiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0f7d12]/20 focus:border-[#0f7d12] transition-all"
                />
              </div>
            )}

            <div className="relative">
              <CiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                name="email"
                placeholder={isLogin ? "Email Address" : "Email Address"}
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full pl-12 pr-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0f7d12]/20 focus:border-[#0f7d12] transition-all"
              />
            </div>

            {!isLogin && (
              <div className="relative">
                <CiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="Mobile Number"
                  required
                  maxLength={10}
                  minLength={10}
                  pattern="\d{10}"
                  title="Please enter exactly 10 digits"
                  onInput={(e) => (e.target.value = e.target.value.replace(/[^0-9]/g, ''))}
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0f7d12]/20 focus:border-[#0f7d12] transition-all"
                />
              </div>
            )}

            <div className="relative">
              <CiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                required
                value={formData.password}
                onChange={handleInputChange}
                className="w-full pl-12 pr-12 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0f7d12]/20 focus:border-[#0f7d12] transition-all"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0f7d12] transition-colors"
              >
                {showPassword ? <CiRead size={20} /> : <CiUnread size={20} />}
              </button>
            </div>

            {!isLogin && (
              <div className="relative">
                <CiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0f7d12]/20 focus:border-[#0f7d12]  transition-all"
                />
              </div>
            )}

            {isLogin && (
              <div className="text-right">
                <Link to="#" className="text-sm text-[#0f7d12] font-medium hover:underline">
                  Forgot Password?
                </Link>
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#0f7d12] text-white font-bold rounded-xl shadow-lg shadow-[#0f7d12]/20 hover:bg-[#116b11] active:scale-[0.98] transition-all mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                isLogin ? "Login Now" : "Create Account"
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500">
            {isLogin ? (
              <p>Don't have an account? <button onClick={() => setIsLogin(false)} className="text-[#0f7d12] font-bold hover:underline">Register here</button></p>
            ) : (
              <p>Already have an account? <button onClick={() => setIsLogin(true)} className="text-[#0f7d12] font-bold hover:underline">Login here</button></p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
