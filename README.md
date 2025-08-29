
# Citizen Legal Assist ⚖️

**Citizen Legal Assist** is a modern, AI-powered web application designed to make complex legal information accessible to the general public. Users can ask questions about United States law in plain language and receive clear, synthesized summaries grounded in real-time, verifiable online sources.

This project serves as a powerful starting point for legal research, bridging the gap between dense legal documents and a citizen's need for a straightforward answer.

---

## ✨ Key Features

*   **🧠 AI-Powered Q&A:** Leverages the Google Gemini model to understand natural language and provide coherent, summarized answers.
*   **🌐 Real-Time, Verifiable Information:** Answers are generated using **Retrieval-Augmented Generation (RAG)** with a live Google Search. This prevents AI "hallucinations" and ensures information is current and accurate.
*   **✍️ Inline Citations:** Every summary includes numbered citations (e.g., `[1]`, `[2]`) that directly link claims to the specific sources they came from, promoting transparency and trust.
*   **✅ Source Credibility Analysis:** Each cited source is automatically tagged as "Government," "Educational," or "General" with a corresponding icon, helping users quickly assess its reliability.
*   **🌗 Light & Dark Mode:** A persistent, system-aware theme toggle for user comfort and a modern UX.
*   **📜 Search History:** Automatically saves recent queries to local storage, allowing users to re-run a search with a single click.
*   **💪 Robust Error Handling:** Provides specific, user-friendly feedback for different types of errors (e.g., invalid API key, rate limiting, content safety blocks).
*   **📱 Fully Responsive Design:** A clean and intuitive interface that works seamlessly on desktop and mobile devices.

---


## 🛠️ Technology Stack

This project is built with a modern, professional tech stack.

*   **Frontend:**
    *   **[React](https://reactjs.org/)** - A JavaScript library for building user interfaces.
    *   **[TypeScript](https://www.typescriptlang.org/)** - For static typing, code quality, and maintainability.
    *   **[Tailwind CSS](https://tailwindcss.com/)** - A utility-first CSS framework for rapid UI development.
*   **AI & Backend:**
    *   **[Google Gemini API](https://ai.google.dev/)** - Powered by the `gemini-2.5-flash` model.
    *   **Retrieval-Augmented Generation (RAG):** The core AI technique is enabled by the Gemini API's built-in Google Search tool.

---

## 🏗️ How It Works (Architecture)

The application follows a clean, client-side RAG workflow to ensure accuracy and verifiability.

1.  **User Input:** The user enters a legal question in the React frontend.
2.  **API Service Call:** The `geminiService.ts` module constructs a request. It includes a detailed **system prompt** that instructs the AI on its persona, rules, and mandatory citation format.
3.  **Grounded Generation:** The request is sent to the Gemini API with the `googleSearch` tool enabled.
    *   The model performs a real-time Google Search based on the user's query.
    *   It reads and analyzes the content of the top search results.
4.  **Synthesis & Citation:** Based *only* on the retrieved search results, the AI synthesizes a summary and inserts numbered inline citations as instructed.
5.  **Response Processing:** The frontend receives the summary and the list of sources (`groundingChunks`). It then de-duplicates and formats this data.
6.  **UI Rendering:** The React UI displays the formatted summary and renders a `SourceCard` for each unique source, complete with its credibility tag and a link to the original document.

---

## 🚀 Getting Started (Local Development)

Follow these instructions to get the project running on your local machine.

### Prerequisites

*   **Node.js:** You must have Node.js (which includes `npm`) installed. You can download it from [nodejs.org](https://nodejs.org/).
*   **Git:** You must have Git installed for version control.

### 1. Clone the Repository

First, clone the project to your local machine:
```bash
git clone https://github.com/YourUsername/citizen-legal-assist.git
cd citizen-legal-assist
```

### 2. Install Dependencies

Install all the required npm packages:
```bash
npm install
```

### 3. Set Up Environment Variables

The application requires a Google Gemini API key to function.

1.  Get your free API key from the [Google AI Studio dashboard](https://aistudio.google.com/app/apikey).
2.  In the root of the project, create a new file named `.env`.
3.  Add your API key to this file:
    ```
    VITE_API_KEY=YOUR_API_KEY_HERE
    ```
    *(The project is configured to use Vite, which requires the `VITE_` prefix for environment variables.)*

### 4. Run the Development Server

Start the Vite development server:
```bash
npm run dev
```

The application should now be running locally, typically at **`http://localhost:5173`**.

---

## 🔒 A Note on Deployment & Security

The current setup is for **development purposes only**. The API key is exposed on the client side.

**Before deploying to a public URL, you MUST secure your API key.** The standard practice is to create a backend proxy using a serverless function (e.g., on Vercel or Netlify).

1.  The frontend would call your serverless function endpoint (e.g., `/api/ask`).
2.  The serverless function (running on a server) would securely access the API key from an environment variable and call the Gemini API.
3.  The function then returns the response to the frontend.

This prevents your API key from ever being exposed in the user's browser.

---

## 📂 Project Structure

```
/
├── public/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── ErrorAlert.tsx
│   │   ├── Header.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ResultsDisplay.tsx
│   │   ├── SearchBar.tsx
│   │   ├── SearchHistory.tsx
│   │   └── SourceCard.tsx
│   │   └── Welcome.tsx
│   ├── services/         # API communication layer
│   │   └── geminiService.ts
│   ├── App.tsx           # Main application component and state logic
│   ├── constants.tsx     # SVG icons and constant values
│   ├── index.tsx         # Application entry point
│   └── types.ts          # TypeScript type definitions
├── .env                  # (local) API key storage
├── .gitignore            # Files to be ignored by Git
├── index.html            # Main HTML file
├── package.json          # Project dependencies and scripts
└── README.md             # You are here!
```

---

## 📄 Disclaimer

This tool is for informational and educational purposes only. It is a technology demonstration and **does not constitute legal advice**. Please consult with a qualified attorney for advice on any specific legal situation.
