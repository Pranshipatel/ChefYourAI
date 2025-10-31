# AI-Recipe Backend

This is the backend for the **AI-Recipe App**, which generates recipes based on user input using Google's Gemini AI. The backend is built with **Node.js, Express.js, and MongoDB**.

---

## 🚀 Features
- AI-powered recipe generation using **Google Gemini AI**.
- User authentication with **JWT tokens**.
- RESTful API with **Express.js**.
- Error handling middleware for smooth API responses.
- Uses **MongoDB** for data storage.

---

## 🛠 Tech Stack
- **Node.js** - Backend runtime
- **Express.js** - Web framework
- **MongoDB & Mongoose** - Database
- **Google Gemini AI** - AI-powered recipe generation
- **JWT** - Authentication
- **dotenv** - Environment variables
- **cors** - Cross-origin requests

---

## 📌 Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/ai-recipe-backend.git
cd ai-recipe-backend
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Configure Environment Variables
Create a `.env` file in the root directory and add:
```env
PORT=5000
MONGO_URI=my_mongodb_connection_string
GEMINI_API_KEY=my_gemini_api_key
JWT_SECRET=my_jwt_secret
```

### 4️⃣ Start the Server
```bash
npm start  # Runs the server
```
Or use **nodemon** for development:
```bash
npm run dev
```

---

## 📌 API Endpoints

### 🔹 User Authentication
#### 🔹 **Register a New User**
**POST** `/api/users/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword"
}
```

#### 🔹 **Login User**
**POST** `/api/users/login`
```json
{
  "email": "john@example.com",
  "password": "securepassword"
}
```

### 🔹 Recipe Generation (AI)
#### 🔹 **Generate Recipe with AI**
**POST** `/api/recipes/generate`
```json
{
  "ingredients": "chicken, garlic, onion",
  "preferences": "spicy, low-carb",
  "cuisine": "Indian"
}
```
🔹 **Response:**
```json
{
  "title": "Spicy Indian Garlic Chicken",
  "ingredients": ["Chicken", "Garlic", "Onion", "Spices"],
  "instructions": "Step 1: Heat oil, Step 2: Add garlic and onions, Step 3: Add chicken..."
}
```

---

## 🛠 Folder Structure
```
📂 server/
 ┣ 📂 controllers/        # API controllers
 ┣ 📂 models/             # Mongoose models
 ┣ 📂 routes/             # Express routes
 ┣ 📂 services/           # External API services
 ┣ 📂 middlewares/        # Custom middleware (auth, error handling)
 ┣ 📜 server.js          # Main entry point
 ┣ 📜 .env               # Environment variables
 ┣ 📜 package.json       # Dependencies & scripts
```

---

## 🔥 Error Handling
Errors are handled using `errorHandler.js`. If an API call fails, it returns:
```json
{
  "success": false,
  "error": "Error message here"
}
```

---

##  Deployment
### **Deploy on Render / Railway / Vercel**
1. Push code to GitHub
2. Connect repo with Render/Railway
3. Set environment variables
4. Deploy & get live API URL 🎉

---

## 📌 License
This project is **open-source** under the MIT License.

---

## 📩 Contact
If you have any questions, feel free to reach out:
- **Email:** srishtisoni7541@gmail.com
- **GitHub:** [srishtisoni7541](https://github.com/srishtsoni7541)

