# 🛍️ Product Recommendation System

An AI-powered product recommendation web app built with **React** + **Vite** that uses the **Google Gemini API** to understand natural language queries and recommend products intelligently.

> **Example:** Type _"I want a laptop under $800"_ and the system will return the best matching products from the catalog using Gemini AI.

---

## ✨ Features

- 🤖 **AI-Powered Recommendations** — Uses Google Gemini 2.0 Flash to understand natural language user preferences
- 🔄 **Smart Fallback** — Falls back to local rule-based filtering if the API is unavailable
- 📦 **Rich Product Catalog** — 40+ products across 4 categories: Phones, Laptops, Headphones, Smartwatches
- ⚡ **Fast & Lightweight** — Built with React 18 + Vite for blazing-fast performance
- 🎨 **Clean UI** — Simple, responsive interface with a product grid display

---

## 🗂️ Project Structure

```
product-recommendation-system/
├── src/
│   ├── App.jsx           # Main React component (UI + state management)
│   ├── App.css           # Component styles
│   ├── aiService.js      # Gemini API integration + local fallback logic
│   ├── products_fixed.js # Product catalog data (40 products)
│   └── main.jsx          # React entry point
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── package.json          # Project dependencies & scripts
├── .env.example          # Environment variable template
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A **Google Gemini API key** — get one free at [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Priyanshu7439/Product_Recommendation_System.git
   cd Product_Recommendation_System
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```

   Then open `.env` and paste your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be running at `http://localhost:5173`

---

## 🔧 Available Scripts

| Command           | Description                        |
|-------------------|------------------------------------|
| `npm run dev`     | Start local development server     |
| `npm run build`   | Build for production               |
| `npm run preview` | Preview the production build       |

---

## 🧠 How It Works

1. User types a natural language query (e.g., _"I want headphones under $200"_)
2. The app parses the query for **category** and **max price**
3. If a Gemini API key is set, it sends the query + product list to **Gemini 2.0 Flash**
4. Gemini returns the most relevant product names as JSON
5. The app filters and displays the matched products
6. If the API is unavailable, a **local filter** handles the recommendation as fallback

---

## 📦 Tech Stack

| Technology         | Purpose                        |
|--------------------|--------------------------------|
| React 18           | UI framework                   |
| Vite 5             | Build tool & dev server        |
| Google Gemini API  | AI recommendation engine       |
| Vanilla CSS        | Styling                        |

---

## 🔑 Environment Variables

| Variable               | Description                        | Required |
|------------------------|------------------------------------|----------|
| `VITE_GEMINI_API_KEY`  | Your Google Gemini API key         | No*      |

> \* The app works without an API key using local rule-based filtering.

---

## 📸 Usage Example

| Input Query                            | Result                                    |
|----------------------------------------|-------------------------------------------|
| `I want a phone under $500`            | Recommends phones priced ≤ $500           |
| `I need a laptop below $800`           | Recommends laptops priced ≤ $800          |
| `Find me headphones under $150`        | Recommends headphones priced ≤ $150       |
| `Looking for a smartwatch under $300`  | Recommends smartwatches priced ≤ $300     |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙋‍♂️ Author

**Priyanshu Kumar**  
GitHub: [@Priyanshu7439](https://github.com/Priyanshu7439)
