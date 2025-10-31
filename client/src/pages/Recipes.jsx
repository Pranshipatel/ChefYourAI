
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchRecipes,
  selectNewRecipeAdded,
} from "../redux/slices/RecipeSlice";
import { useNavigate } from "react-router-dom";
import { Heart, Volume2, Pause, Play, SkipForward, X, Mic } from "lucide-react";
import API from "../utils/axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Recipes = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { recipes = [], status, error } = useSelector((state) => state.recipes);
  const currentUser =
    useSelector((state) => state.user) || JSON.parse(localStorage.getItem("user"));
  const newRecipeAdded = useSelector(selectNewRecipeAdded);

  const [likedRecipes, setLikedRecipes] = useState({});
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentRecipeId, setCurrentRecipeId] = useState(null);
  const [voiceLang, setVoiceLang] = useState("en-US");
  const [isListening, setIsListening] = useState(false);

  // Voice Control States
  const [currentRecipe, setCurrentRecipe] = useState(null);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [synth] = useState(window.speechSynthesis);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  useEffect(() => {
    if (newRecipeAdded) dispatch(fetchRecipes());
  }, [newRecipeAdded, dispatch]);

  // 💖 Like toggle
  const toggleLike = async (recipeId) => {
    setLikedRecipes((prev) => ({ ...prev, [recipeId]: !prev[recipeId] }));
    try {
      const response = await API.post(`/recipes/likeRecipes/${recipeId}`);
      if (response.status === 200)
        toast.success("Recipe liked successfully! Check your profile.");
    } catch (error) {
      console.error(error);
      toast.error("Failed to like recipe.");
      setLikedRecipes((prev) => ({ ...prev, [recipeId]: !prev[recipeId] }));
    }
  };

  // 🔊 Select proper voice
  const selectVoice = (lang) => {
    const voices = synth.getVoices();
    if (lang === "hi-IN") {
      return voices.find(
        (v) =>
          v.lang === "hi-IN" ||
          v.name.toLowerCase().includes("hindi") ||
          v.name.toLowerCase().includes("india")
      ) || voices.find((v) => v.lang.startsWith("en"));
    } else {
      return voices.find((v) => v.lang === "en-US") || voices[0];
    }
  };

  // 🎧 Voice Controls
  const initVoice = (recipe) => {
    stopVoice(); // Stop previous

    const recipeSteps = Array.isArray(recipe.instructions)
      ? recipe.instructions
      : typeof recipe.instructions === "string"
      ? recipe.instructions.split(/[.?!]/).filter((s) => s.trim())
      : ["No instructions available"];
    
    setCurrentRecipe(recipe);
    setSteps(recipeSteps);
    setCurrentStep(0);
    setCurrentRecipeId(recipe._id);
    setIsSpeaking(true);

    const rec = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    rec.lang = voiceLang;
    rec.continuous = false;
    rec.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      if (transcript.includes("next") || transcript.includes("aage")) nextStep();
      else if (transcript.includes("stop") || transcript.includes("band")) stopVoice();
    };
    rec.onerror = () => rec.stop();
    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    setRecognition(rec);

    playStep(recipeSteps[0], rec);
  };

  const playStep = (text, rec = recognition, lang = voiceLang) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.voice = selectVoice(lang);
    utter.rate = 0.9;
    synth.speak(utter);
    utter.onend = () => {
      rec && rec.start();
      setIsListening(true);
    };
    setIsSpeaking(true);
  };

  const nextStep = () => {
    if (currentStep + 1 < steps.length) {
      const newStep = currentStep + 1;
      setCurrentStep(newStep);
      playStep(steps[newStep], recognition, voiceLang);
    } else {
      const endText =
        voiceLang === "hi-IN"
          ? "Recipe poori ho gayi! Apne khane ka anand lijiye!"
          : "Recipe completed! Enjoy your meal!";
      playStep(endText, recognition, voiceLang);
      stopVoice();
    }
  };

  const pauseVoice = () => {
    synth.pause();
    if (recognition) recognition.stop();
    setIsSpeaking(false);
    setIsListening(false);
  };

  const resumeVoice = () => {
    synth.resume();
    if (recognition && !isListening) {
      recognition.start();
      setIsListening(true);
    }
    setIsSpeaking(true);
  };

  const stopVoice = () => {
    synth.cancel();
    if (recognition) recognition.stop();
    setIsSpeaking(false);
    setIsListening(false);
    setCurrentRecipe(null);
    setCurrentStep(0);
    setCurrentRecipeId(null);
  };

  // ✅ Safe filter
  const filteredRecipes = Array.isArray(recipes)
    ? recipes.filter((recipe) => recipe.userId === currentUser?._id)
    : [];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar
        newestOnTop
        closeOnClick
        pauseOnHover
      />

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-bold text-gray-800">🍽️ Your Recipes</h2>
      </div>

      {status === "loading" && (
        <p className="text-center text-gray-500 py-8">Loading your recipes...</p>
      )}
      {status === "failed" && (
        <p className="text-center text-red-500 py-8">{error}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredRecipes.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">You haven't added any recipes yet.</p>
          </div>
        ) : (
          filteredRecipes.map((recipe) => (
            <div
              key={recipe._id}
              className="relative group bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={
                    recipe.imageUrl ||
                    "https://i.pinimg.com/474x/1b/dc/09/1bdc09ea5a714a29493d039f5e130533.jpg"
                  }
                  alt={recipe.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Like Button */}
                <button
                  onClick={() => toggleLike(recipe._id)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-110 transition-all"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      likedRecipes[recipe._id]
                        ? "text-red-500 fill-red-500"
                        : "text-gray-400"
                    }`}
                  />
                </button>
                {/* View Button Overlay */}
                <button
                  onClick={() => navigate(`/recipe/${recipe._id}`)}
                  className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 text-white opacity-0 group-hover:opacity-100"
                >
                  <span className="text-lg font-semibold">View Recipe</span>
                </button>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                  {recipe.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2 mt-1">
                  {recipe.description}
                </p>
              </div>

              {/* Voice Control Section */}
              {currentRecipeId === recipe._id ? (
                <div className="border-t border-gray-200 p-4 bg-gradient-to-r from-blue-50 to-indigo-50">
                  {/* Step Counter */}
                  <div className="mb-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold text-gray-700">
                        Step {currentStep + 1} of {steps.length}
                      </span>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        isListening 
                          ? "bg-green-200 text-green-800 animate-pulse" 
                          : "bg-gray-200 text-gray-600"
                      }`}>
                        {isListening ? "🎤 Listening..." : "Ready"}
                      </span>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-1.5">
                      <div
                        className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                        style={{
                          width: `${((currentStep + 1) / steps.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Control Buttons */}
                  <div className="flex gap-2 mb-3">
                    <button
                      onClick={isSpeaking ? pauseVoice : resumeVoice}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-yellow-400 hover:bg-yellow-500 text-white font-medium rounded-lg transition-colors text-sm"
                    >
                      {isSpeaking ? (
                        <>
                          <Pause className="w-4 h-4" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          Play
                        </>
                      )}
                    </button>
                    <button
                      onClick={nextStep}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-400 hover:bg-green-500 text-white font-medium rounded-lg transition-colors text-sm"
                    >
                      <SkipForward className="w-4 h-4" />
                      Next
                    </button>
                    <button
                      onClick={stopVoice}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-400 hover:bg-red-500 text-white font-medium rounded-lg transition-colors text-sm"
                    >
                      <X className="w-4 h-4" />
                      Stop
                    </button>
                  </div>

                  {/* Language Selector */}
                  <select
                    value={voiceLang}
                    onChange={(e) => {
                      setVoiceLang(e.target.value);
                      if (isSpeaking) {
                        synth.cancel();
                        playStep(steps[currentStep], recognition, e.target.value);
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="en-US">🇺🇸 English</option>
                    <option value="hi-IN">🇮🇳 Hindi</option>
                  </select>
                </div>
              ) : (
                <div className="border-t border-gray-200 p-4">
                  <button
                    onClick={() => initVoice(recipe)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                  >
                    <Volume2 className="w-5 h-5" />
                    Start Voice Guide
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Recipes;