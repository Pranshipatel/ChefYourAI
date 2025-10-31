import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, CookingPot, Zap, User, LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import gsap from "gsap";
import RecipeGenerator from "./RecepiGenerator";
import Recipes from "./Recipes";
import API from "../utils/axios";
import debounce from "lodash.debounce";
import { fetchRecipes } from "../redux/slices/RecipeSlice";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const modalRef = useRef(null);
  const menuRef = useRef(null);

  const dispatch = useDispatch();
  const recipes = useSelector((state) => state.recipes.items);

  // ✅ Fetch all recipes on mount
  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  // ✅ Debounced search function
  const handleSearch = debounce((query) => {
    dispatch(fetchRecipes(query)); // Make sure fetchRecipes handles query param in slice/api
  }, 500);

  // ✅ Trigger search when input changes
  useEffect(() => {
    if (searchQuery.trim() !== "") {
      handleSearch(searchQuery);
    } else {
      dispatch(fetchRecipes());
    }
  }, [searchQuery, dispatch]);

  // GSAP animations for menu/modal (same as your code)
  useEffect(() => {
    if (!menuRef.current) return;
    if (menuOpen) {
      gsap.fromTo(menuRef.current, { x: "100%" }, { x: "0%", duration: 0.5, ease: "power3.out" });
    } else {
      gsap.to(menuRef.current, { x: "100%", duration: 0.5, ease: "power3.in" });
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!modalRef.current) return;
    if (isModalOpen) {
      gsap.fromTo(modalRef.current, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" });
    }
  }, [isModalOpen]);

  const handleDeleteRecipe = async (id) => {
    try {
      await API.delete(`/recipes/delete/${id}`);
      dispatch(fetchRecipes(searchQuery));
    } catch (error) {
      console.error("Error deleting recipe:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg p-4 flex justify-between items-center shadow-lg border-b border-gray-100">
        <Link to="/home" className="flex items-center space-x-2">
          <CookingPot size={26} className="text-teal-500" />
          <h1 className="text-2xl font-black tracking-tighter">
            Recipe<span className="text-teal-500">Hub</span>
          </h1>
        </Link>

        {/* Desktop Search */}
        <div className="relative w-full max-w-sm mx-4 hidden md:block">
          <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full border border-transparent focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-200">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search recipes..."
              className="ml-3 w-full bg-transparent text-gray-700 placeholder-gray-400 focus:outline-none text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Desktop Menu & Buttons */}
        <div className="hidden sm:flex space-x-6 items-center">
          <Link to="/profile/" className="flex items-center space-x-1 text-gray-600 hover:text-teal-600">
            <User size={16} /> <span>Profile</span>
          </Link>
          <Link to="/" className="flex items-center space-x-1 text-gray-600 hover:text-teal-600">
            <LogOut size={16} /> <span>Logout</span>
          </Link>
          <button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-2 bg-teal-500 text-white px-4 py-2 rounded-full">
            <Zap size={16} /> <span>Ask Gemini</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="sm:hidden p-2 text-gray-600">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Search */}
      <div className="md:hidden px-4 py-2 bg-white sticky top-[68px] z-40">
        <div className="flex items-center bg-gray-100 px-4 py-2 rounded-lg border border-transparent focus-within:border-teal-400 focus-within:ring-1 focus-within:ring-teal-200">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search recipes..."
            className="ml-2 w-full bg-transparent focus:outline-none text-gray-700 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto py-6 px-4 sm:py-10 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-gray-800 mb-8 tracking-tight">
          Explore Popular Recipes 🥘
        </h2>
        <Recipes recipes={recipes} onDeleteRecipe={handleDeleteRecipe} />
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-white p-6 sm:p-10 z-[9999] overflow-auto">
          <div ref={modalRef} className="h-full relative">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800 border-b pb-2">
              Ask Gemini <Zap className="inline-block text-teal-500" />
            </h2>
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-600 hover:text-gray-900 rounded-full"
            >
              <X size={28} />
            </button>
            <RecipeGenerator />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
