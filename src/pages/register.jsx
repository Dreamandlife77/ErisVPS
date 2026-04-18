import axios from "axios";
import { useState } from "react";
import { motion } from "framer-motion";
import Input from "../components/Input";
import { Loader, Lock, Mail, User } from "lucide-react";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import FloatingShape from "../components/FloatingShape";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    // Basic validation
    if (!name.trim()) {
      setError("Full name is required");
      setIsLoading(false);
      return;
    }

    if (!email.trim()) {
      setError("Email is required");
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setIsLoading(false);
      return;
    }

    navigate("/login");

    // try {
    //   const res = await axios.post("/api/auth/register", {
    //     name,
    //     email,
    //     password,
    //   });

    //   console.log("SUCCESS:", res.data);
    //   setSuccess("Registration successful! Redirecting to login...");
      
    //   // Redirect after 2 seconds
    //   setTimeout(() => {
    //     navigate("/login");
    //   }, 2000);


    // } catch (err) {
    //   console.error("ERROR:", err.response?.data || err.message);
      
    //   // Handle different error scenarios
    //   if (err.response) {
    //     const errorMessage = err.response.data;
        
    //     if (typeof errorMessage === 'string') {
    //       if (errorMessage.includes("already registered") || errorMessage.includes("User already")) {
    //         setError("This email is already registered. Please login instead.");
    //       } else if (errorMessage.includes("password")) {
    //         setError("Password is too weak. Please use a stronger password.");
    //       } else {
    //         setError(errorMessage);
    //       }
    //     } else if (errorMessage.error) {
    //       setError(errorMessage.error);
    //     } else if (errorMessage.message) {
    //       setError(errorMessage.message);
    //     } else {
    //       setError("Registration failed. Please try again.");
    //     }
    //   } else if (err.request) {
    //     setError("Cannot connect to server. Please check if backend is running.");
    //   } else {
    //     setError("An unexpected error occurred. Please try again.");
    //   }
    // } finally {
    //   setIsLoading(false);
    // }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 animate-gradient bg-[length:200%_200%] bg-gradient-to-br from-black via-indigo-950 to-purple-950"></div>

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600 opacity-20 blur-3xl rounded-full animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-indigo-500 opacity-10 blur-3xl rounded-full animate-blob animation-delay-4000 transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:30px_30px] opacity-10"></div>
      
      <FloatingShape color="bg-orange-400" size="w-64 h-64" top="-5%" left="10%" delay={0} />
      <FloatingShape color="bg-red-400" size="w-48 h-48" top="70%" left="80%" delay={5} />
      <FloatingShape color="bg-orange-400" size="w-32 h-32" top="40%" left="-10%" delay={2} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="p-8">
          <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-orange-400 to-red-600 text-transparent bg-clip-text">
            Create Account
          </h2>

          <form onSubmit={handleSignUp}>
            <Input
              icon={User}
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              icon={Mail}
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              icon={Lock}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            
            {/* Error message display */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg"
              >
                <p className="text-red-500 text-sm font-medium text-center">
                  {error}
                </p>
              </motion.div>
            )}

            {/* Success message display */}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-green-500/10 border border-green-500/50 rounded-lg"
              >
                <p className="text-green-500 text-sm font-medium text-center">
                  {success}
                </p>
              </motion.div>
            )}

            <PasswordStrengthMeter password={password} />
            
            <motion.button
              className="mt-5 w-full py-3 px-4 bg-gradient-to-r from-orange-600 to-red-700 text-white font-bold rounded-lg shadow-lg hover:from-orange-600 hover:to-red-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? <Loader className="animate-spin mx-auto" /> : "Sign Up"}
            </motion.button>
          </form>
        </div>
        <div className="px-8 py-4 bg-gray-900 bg-opacity-50 flex justify-center">
          <p className="text-sm text-gray-400">
            Already have an account?{" "}
            <Link className="text-orange-500 hover:underline" to="/login">Login</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;