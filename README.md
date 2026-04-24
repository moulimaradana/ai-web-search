# AI Tool Navigator 🧭

AI Tool Navigator is a modern web application designed to help users discover, filter, and find recommendations for the best AI-powered web search tools and assistants. Whether you're looking for an open-source research agent or a closed-source conversational search engine, this navigator has you covered.

## 🚀 Features

- **Live Search & Filtering**: Instantly filter through a curated dataset of 130+ AI tools by name, tag, or description.
- **Smart AI Recommendations**: Enter a query like "I want a local research agent" and get relevant suggestions powered by a simple NLP engine.
- **Category & License Filters**: Easily narrow down tools by category (Search, Chat, Agent, Local) and license (Open Source, Closed Source).
- **Interactive Tool Details**: View in-depth information about each tool, including its launch date, initial commit, and live demo links in a clean modal view.
- **Favorites System**: Save your favorite tools for quick access later (stored locally in your browser).
- **Modern Dark UI**: A responsive, dark-mode-first design inspired by leading AI products like Perplexity and ChatGPT.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Lucide React
- **Backend**: Python, Flask, Flask-CORS
- **Data**: Structured JSON dataset

## 🏃 How to Run Locally

### Prerequisites
- Python 3.8+
- Node.js & npm

### 1. Clone the repository
```bash
git clone <your-repo-link>
cd ai-web-search
```

### 2. Set up the Backend
```bash
# Navigate to backend directory
cd backend
# Install dependencies
pip install -r requirements.txt
# Start the Flask server
python app.py
```
The backend will run at `http://127.0.0.1:5000`.

### 3. Set up the Frontend
```bash
# In a new terminal, navigate to frontend directory
cd frontend
# Install dependencies
npm install
# Start the development server
npm run dev
```
The frontend will be available at `http://localhost:5173` (default Vite port).

## 📸 Screenshots

![Main Dashboard](https://raw.githubusercontent.com/moulimaradana/ai-web-search/main/screenshots/main.png)
*(Placeholder - Replace with actual screenshots during submission)*

## 🔮 Future Improvements

- **User Authentication**: Allow users to sync their favorites across devices.
- **Community Reviews**: Add the ability for users to rate and review tools.
- **Enhanced AI Recommendations**: Integrate vector embeddings for even more accurate suggestions.
- **Automated Data Updates**: Periodically fetch new tools from various awesome lists automatically.

---
Built as a complete functional project by [Your Name/Github Handle].
