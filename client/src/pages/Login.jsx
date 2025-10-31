import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; 
import { toast, ToastContainer } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css"; 
import API from "../utils/axios";

// --- Framer Motion Animation Variants ---

// Parent container for staggering
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger child animations by 0.1 seconds
      delayChildren: 0.2, // Start children after a slight delay
    }
  }
};

// Child item animation
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 }
  }
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); 

  // Function to handle the magnetic effect on mouse hover
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 10;
    const y = (e.clientY - rect.top - rect.height / 2) / 10;
    e.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = `translate(0px, 0px)`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", response.data.accessToken);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      toast.success("Login Successful! Redirecting...", {
        position: "top-center",
        autoClose: 2000,  
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        style: { backgroundColor: "#10B981", color: "#fff", fontSize: "16px" }, 
      });

      setTimeout(() => {
        navigate("/home");
      }, 2000);

    } catch (err) {
      console.error("Login Error:", err.response?.data?.message || err.message);

      const errorMessage = err.response?.data?.message || "Something went wrong!";

      toast.error(errorMessage, {
        position: "top-center",
        autoClose: 3000,  
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        style: { backgroundColor: "#EF4444", color: "#fff", fontSize: "16px" }, 
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-orange-50/70 text-gray-900" 
         style={{ backgroundImage: "url('https://images.unsplash.com/photo-1543360447-d5d14ff18ec8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNTkyMjh8MHwxfHNlYXJjaHw3fHhzbWFsbCUyMGZvb2QlMjBwYXR0ZXJuJTIwbGlnaHR8ZW58MHx8fHwxNzE4NzQ3NjAxfDA&ixlib=rb-4.0.3&q=80&w=1080')", backgroundSize: 'cover', backgroundBlendMode: 'lighten' }}>
      <ToastContainer /> 

      <motion.div 
        className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md mx-4 sm:mx-0 backdrop-blur-sm bg-white/80" // Added backdrop blur for modern feel
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        
        {/* IMPROVEMENT: Heading with a subtle, initial animation */}
        <motion.h2 
          className="text-4xl font-extrabold text-center mb-3 text-amber-700 tracking-tight"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          Welcome Back!
        </motion.h2>
        <p className="text-center text-gray-500 mb-8">Log in to your Recipe Hub account.</p>

        {/* IMPROVEMENT: Apply staggering to the form elements */}
        <motion.form 
          onSubmit={handleSubmit} 
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Email Field with Item Variant */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm font-bold mb-2 text-gray-700">Email</label>
            <motion.input
              type="email"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              // ADVANCED: Magnetic/Parallax effect on hover
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              transition={{ type: "spring", stiffness: 100, damping: 10 }}
            />
          </motion.div>

          {/* Password Field with Item Variant */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm font-bold mb-2 text-gray-700">Password</label>
            <motion.input
              type="password"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              // ADVANCED: Magnetic/Parallax effect on hover
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              transition={{ type: "spring", stiffness: 100, damping: 10 }}
            />
          </motion.div>

          {/* Login Button with Item Variant */}
          <motion.div variants={itemVariants}>
            <motion.button
              type="submit"
              className={`w-full py-3 px-6 rounded-xl text-lg font-bold text-white transition-all duration-300 shadow-lg ${
                loading ? "bg-gray-400 cursor-not-allowed shadow-none" : "bg-blue-600 hover:bg-blue-700 hover:shadow-xl"
              }`}
              disabled={loading}
              // ADVANCED: Increased, more noticeable button interaction
              whileHover={!loading ? { scale: 1.05, boxShadow: "0 10px 15px rgba(59, 130, 246, 0.4)" } : {}}
              whileTap={{ scale: 0.95 }} 
            >
              {loading ? (
                <motion.div 
                    className="flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Logging in...
                </motion.div>
              ) : (
                "Login"
              )}
            </motion.button>
          </motion.div>
        </motion.form>
        
        {/* Signup Link with Item Variant */}
        <motion.p className="mt-6 text-center text-gray-600" variants={itemVariants}>
          Don't have an account? <Link to="/signup" className="text-blue-600 font-semibold hover:underline">Sign up</Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;