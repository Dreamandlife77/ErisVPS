import axios from "axios";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Loader } from "lucide-react";
import Input from "../components/Input";
import FloatingShape from "../components/FloatingShape";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(""); // Clear previous errors
    if (email === "admin@admin.com") {
      navigate("/admin/dashboard");
    } else {
      navigate("/account");
    }
    //navigate("/account");
    // try {
    //   const res = await axios.post("/api/auth/login", {
    //     email,
    //     password,
    //   });
      

    //   console.log("LOGIN SUCCESS:", res.data);
      
    //   // Save token
    //   localStorage.setItem("token", res.data.access_token);
      
    //   // Redirect to account page
    //   navigate("/account");

    // } catch (err) {
    //   console.error("LOGIN ERROR:", err.response?.data || err.message);
      
    //   // Handle different error scenarios
    //   if (err.response) {
    //     // Server responded with error status
    //     const errorMessage = err.response.data;
        
    //     // Check for specific error messages
    //     if (typeof errorMessage === 'string') {
    //       if (errorMessage.includes("Invalid email") || errorMessage.includes("password")) {
    //         setError("Invalid email or password. Please try again.");
    //       } else if (errorMessage.includes("Email not found") || errorMessage.includes("user not found")) {
    //         setError("No account found with this email address.");
    //       } else {
    //         setError(errorMessage);
    //       }
    //     } else if (errorMessage.message) {
    //       setError(errorMessage.message);
    //     } else {
    //       setError("Login failed. Please check your credentials.");
    //     }
    //   } else if (err.request) {
    //     // Request was made but no response received
    //     setError("Cannot connect to server. Please check if backend is running.");
    //   } else {
    //     // Something else happened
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
            Welcome Back
          </h2>

          <form onSubmit={handleLogin}>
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

            <motion.button
              className="mt-5 w-full py-3 px-4 bg-gradient-to-r from-orange-600 to-red-700 text-white font-bold rounded-lg shadow-lg hover:from-orange-600 hover:to-red-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? <Loader className="w-6 h-6 animate-spin mx-auto" /> : "Login"}
            </motion.button>
          </form>
        </div>
        <div className="px-8 py-4 bg-gray-900 bg-opacity-50 flex justify-center">
          <p className="text-sm text-gray-400">
            Don't have an account?{" "}
            <Link className="text-orange-500 hover:underline" to="/register">Register Now</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;