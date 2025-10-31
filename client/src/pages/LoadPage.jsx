import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChefHat } from "lucide-react"; // Using lucide-react for a sleek icon

// --- Framer Motion Animation Variants ---

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Stagger child animations
      delayChildren: 0.5,
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.9 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 }
  }
};

const LoadPage = () => {
  return (
    <div
      className="min-h-screen w-full flex items-center justify-center relative font-sans overflow-hidden"
      // ADVANCED: Textured background with a dark overlay
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1556911220-43b9c4900a0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNTkyMjh8MHwxfHNlYXJjaHwzfHByZW1pdW0lMjByZWNpcGUlMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTcxODc0NzY1M3ww&ixlib=rb-4.0.3&q=80&w=1080')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Background Overlay with Gradient */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

      {/* Main Content with Entrance Animation */}
      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto p-8 sm:p-12 rounded-xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Animated Icon */}
        <motion.div
          variants={itemVariants}
          className="mb-6 inline-block p-4 rounded-full bg-amber-500 shadow-2xl shadow-amber-500/50"
          whileHover={{ rotate: 10, scale: 1.1 }}
        >
          <ChefHat size={48} className="text-white" />
        </motion.div>

        {/* Animated Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-7xl font-extrabold mb-4 tracking-tight text-white"
        >
          <span className="text-amber-400">AI</span> Recipe Generator
        </motion.h1>

        {/* Animated Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl mb-10 text-gray-300 font-light max-w-lg mx-auto"
        >
          Craft custom culinary masterpieces powered by artificial intelligence.
        </motion.p>

        {/* Animated Button Group */}
        <motion.div variants={itemVariants} className="flex justify-center gap-6">
          <Link
            to="/signup"
            className="group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-semibold text-lg rounded-full shadow-lg bg-green-500 text-white transition-all duration-300 hover:bg-green-600 active:scale-95"
          >
            <span className="relative z-10">Get Started</span>
            {/* Hover effect overlay */}
            <span className="absolute inset-0 h-full w-full border-2 border-green-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </Link>
          <Link
            to="/login"
            className="group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-semibold text-lg rounded-full shadow-lg bg-blue-600 text-white transition-all duration-300 hover:bg-blue-700 active:scale-95"
          >
            <span className="relative z-10">I have an account</span>
             {/* Hover effect overlay */}
             <span className="absolute inset-0 h-full w-full border-2 border-blue-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoadPage;
