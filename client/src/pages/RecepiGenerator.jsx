
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DOMPurify from "dompurify";
import API from "../utils/axios"; 
import { addRecipe } from "../redux/slices/RecipeSlice"; 
// --- Framer Motion Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 120, damping: 15 } }
};

const RecipeGenerator = ({ onSaveRecipe }) => {
  const [ingredientsInput, setIngredientsInput] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [preferences, setPreferences] = useState({ servings: "", cookingTime: "" });
  const [generatedRecipe, setGeneratedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (onSaveRecipe) onSaveRecipe();
  }, [generatedRecipe]);

  const handleIngredientChange = (e) => setIngredientsInput(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ingredients = ingredientsInput.split(",").map(i => i.trim()).filter(Boolean);

    if (!ingredients.length || !cuisine) {
      toast.error("Please provide at least one ingredient and cuisine.", {
        position: "top-center", autoClose: 3000, style: { backgroundColor: "#F97316", color: "#fff" }
      });
      return;
    }

    setLoading(true);
    setGeneratedRecipe(null);

    try {
      const { data } = await API.post("/recipes/generate", { ingredients, cuisine, preferences });

      const sanitizedTitle = DOMPurify.sanitize(data.title);
      const sanitizedInstructions = DOMPurify.sanitize(data.instructions, {
        ALLOWED_TAGS: ["h4", "ul", "ol", "li", "p", "strong", "em", "b"]
      });

      setGeneratedRecipe({ ...data, title: sanitizedTitle, instructions: sanitizedInstructions });

      toast.success("Recipe generated successfully!", {
        position: "top-right", autoClose: 2000, style: { backgroundColor: "#10B981", color: "#fff" }
      });
    } catch (error) {
      console.error("Error generating recipe:", error);
      toast.error("Failed to generate recipe. Try different ingredients.", {
        position: "top-center", autoClose: 3000, style: { backgroundColor: "#EF4444", color: "#fff" }
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRecipe = async () => {
    if (!generatedRecipe) return;
    try {
      await dispatch(addRecipe(generatedRecipe));
      toast.success(`'${generatedRecipe.title}' saved!`, {
        position: "bottom-right", autoClose: 2000, style: { backgroundColor: "#3B82F6", color: "#fff" }
      });
      setGeneratedRecipe(null);
      if (onSaveRecipe) onSaveRecipe();
    } catch (error) {
      console.error("Error saving recipe:", error);
      toast.error("Failed to save recipe!", {
        position: "bottom-right", autoClose: 3000, style: { backgroundColor: "#EF4444", color: "#fff" }
      });
    }
  };

  const AnimatedLoader = () => (
    <motion.div className="flex flex-col items-center justify-center text-amber-600"
      initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <svg className="animate-spin h-8 w-8 text-amber-600 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4zm2 5.29A7.96 7.96 0 014 12H0c0 3.04 1.13 5.82 3 7.94l3-2.65z"></path>
      </svg>
      <p className="text-lg font-medium">Whipping up your recipe...</p>
    </motion.div>
  );

  return (
    <div className="min-h-screen p-4 sm:p-8 flex justify-center items-center bg-gray-50"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1512621776951-a5789025b018?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')",
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}
    >
      <ToastContainer />
      <motion.div
        className="w-full max-w-4xl bg-white/90 backdrop-blur-sm p-6 sm:p-10 rounded-3xl shadow-2xl border-4 border-amber-100"
        initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="text-4xl font-extrabold text-center mb-10 text-amber-700 tracking-tight"
          initial={{ scale: 0.9 }} animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
        >
          AI Recipe Generator
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* Left Form */}
          <motion.div
            className="w-full lg:w-1/2 p-4 bg-white rounded-2xl shadow-xl"
            variants={containerVariants} initial="hidden" animate="visible"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">Your Ingredients</h3>
            <form onSubmit={handleSubmit} className="space-y-4">

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Ingredients (comma-separated)</label>
                <input type="text" className="w-full p-3 border border-amber-300 rounded-xl bg-amber-50 focus:ring-2 focus:ring-amber-500"
                  placeholder="e.g. Chicken, Garlic, Onion" onChange={handleIngredientChange}
                  value={ingredientsInput} required />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Cuisine</label>
                <input type="text" className="w-full p-3 border border-amber-300 rounded-xl bg-amber-50 focus:ring-2 focus:ring-amber-500"
                  placeholder="e.g. Italian, Indian" value={cuisine} onChange={(e) => setCuisine(e.target.value)} required />
              </motion.div>

              <div className="flex gap-4">
                <motion.div variants={itemVariants} className="flex-1">
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Servings</label>
                  <input type="number" className="w-full p-3 border border-amber-300 rounded-xl bg-amber-50"
                    placeholder="e.g. 2" onChange={(e) => setPreferences({ ...preferences, servings: e.target.value })} />
                </motion.div>

                <motion.div variants={itemVariants} className="flex-1">
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Cooking Time (min)</label>
                  <input type="number" className="w-full p-3 border border-amber-300 rounded-xl bg-amber-50"
                    placeholder="e.g. 30" onChange={(e) => setPreferences({ ...preferences, cookingTime: e.target.value })} />
                </motion.div>
              </div>

              <motion.div variants={itemVariants}>
                <motion.button type="submit"
                  className={`mt-4 w-full py-3 px-6 rounded-xl text-lg font-bold text-white transition-all duration-300 shadow-lg ${
                    loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
                  }`} disabled={loading}>
                  {loading ? "Generating..." : "Generate Recipe"}
                </motion.button>
              </motion.div>
            </form>
          </motion.div>

          {/* Right Section */}
          <motion.div
            className="w-full lg:w-1/2 p-4 bg-amber-50 rounded-2xl shadow-xl flex flex-col"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Recipe Result</h3>
            <div className="flex-1 p-4 border border-amber-300 rounded-xl bg-white overflow-y-auto min-h-[300px] flex flex-col justify-center items-center">
              {loading ? (
                <AnimatedLoader />
              ) : generatedRecipe ? (
                <motion.div className="w-full" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <h4 className="text-2xl font-bold text-green-700 mb-3">{generatedRecipe.title}</h4>
                  <div dangerouslySetInnerHTML={{ __html: generatedRecipe.instructions }} className="text-sm leading-relaxed"></div>
                </motion.div>
              ) : (
                <p className="text-amber-500 font-medium text-center">
                  Enter ingredients & cuisine to generate a recipe.
                  <span className="block mt-2 text-xs text-gray-400">Your recipe will appear here.</span>
                </p>
              )}
            </div>
            <motion.button
              className={`mt-4 w-full py-3 px-6 rounded-xl text-lg font-bold text-white transition-all duration-300 ${
                generatedRecipe ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
              }`} onClick={handleSaveRecipe} disabled={!generatedRecipe}
            >
              Save Recipe
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default RecipeGenerator;
