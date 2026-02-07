# A.I. Voice Assistant - Frontend

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?logo=tailwind-css&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini_AI-2.0-8E75B2?logo=google-gemini&logoColor=white)

A modern, responsive Frontend for an advanced A.I. Voice Assistant. Built with **React 19** and **Vite**, this application interfaces directly with **Google's Gemini 2.0 Flash model** to provide real-time, conversational voice interactions.

## 🚀 Key Features

- **🎙️ Real-time Speech Recognition**: Leverages the native Web Speech API for seamless speech-to-text conversion.
- **🤖 Intelligent Conversational AI**: Powered by Google Gemini 2.0 Flash for context-aware, natural responses.
- **🔊 Natural Text-to-Speech**: Converts AI responses into spoken audio using the browser's Speech Synthesis API.
- **⚡ High Performance**: Optimized with Vite for lightning-fast builds and HMR (Hot Module Replacement).
- **🎨 Modern UI/UX**: Clean, accessible interface built with Tailwind CSS v4.
- **🛡️ Robust Error Handling**: Comprehensive error boundaries and user feedback for network or API issues.

## 🏗️ Architecture Overview

The application follows a unidirectional data flow pattern:

1.  **User Input**: Microphone captures audio -> Web Speech API converts to text (`transcript`).
2.  **Processing**: `useAIService` hook debounces input (1.5s) and sends it to the Gemini API (`geminiFunction.js`).
3.  **AI Response**: Gemini returns text -> State updates (`aiResponse`).
4.  **Output**: `useSpeechSynthesis` hook converts the text response back to audio.
5.  **Logging**: All critical steps are logged via a structured `logger` utility for debugging.

## 🧠 AI Configuration

The application uses the **Gemini 2.0 Flash** model, optimized for speed and conversational fluency.

- **Model**: `gemini-2.0-flash`
- **System Instruction**:
  > "You are a helpful voice assistant. Provide concise, conversational responses that are suitable for text-to-speech. Keep answers brief and clear. Be friendly and professional. When appropriate, ask clarifying questions. Respond naturally as if in a spoken conversation."

## 📝 Logging Utility

A custom `logger` utility (`src/utils/logger.js`) provides structured logging across the application.

- **Format**: `[ISO_TIMESTAMP] [LEVEL] Message`
- **Levels supported**:
    - `INFO`: General application flow (e.g., "Speech recognition started")
    - `WARN`: Non-critical issues (e.g., "Microphone access denied", "Empty response from AI")
    - `ERROR`: Critical failures (e.g., "API authentication failed", "Network error")
    - `DEBUG`: Detailed debugging information

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **AI Integration**: [Google Generative AI SDK](https://www.npmjs.com/package/@google/generative-ai) [v0.24.1]
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API (`dataContext.jsx`)

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)
- A valid **Google Gemini API Key** ([Get one here](https://aistudio.google.com/app/apikey))
- A modern browser with Web Speech API support (Chrome, Edge, Safari)

## ⚙️ Installation & Setup

1.  **Navigate to the Frontend directory**:
    ```bash
    cd Frontend
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    - Create a `.env` file in the root of the `Frontend` directory.
    - Copy the structure from `.env.example`:
    ```env
    VITE_GEMINI_API_KEY=your_actual_api_key_here
    ```

4.  **Start the Development Server**:
    ```bash
    npm run dev
    ```
    The app will actine at `http://localhost:5173`.

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the development server with HMR. |
| `npm run build` | Builds the app for production. |

## 📂 Project Structure

```bash
Frontend/
├── src/
│   ├── components/
│   │   ├── ErrorBoundary.jsx    # Catches runtime errors to prevent app crashes
│   │   └── LoadingSpinner.jsx   # Visual feedback for async operations
│   ├── hooks/
│   │   ├── useAIService.js      # Manages API calls to Gemini with debouncing
│   │   ├── useSpeechRecognition.js # Encapsulates speech-to-text logic
│   │   ├── useSpeechSynthesis.js   # Encapsulates text-to-speech logic
│   ├── utils/
│   │   └── logger.js            # Centralized logging utility
│   ├── App.jsx                  # Main UI layout and event handling
│   ├── dataContext.jsx          # Global state provider for speech/AI data
│   ├── geminiFunction.js        # Direct interface to Google Generative AI
│   └── main.jsx                 # Entry point
├── .env.example                 # Template for environment variables
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── vite.config.js               # Vite configuration
└── README.md                    # Project documentation
```

## ⚠️ Troubleshooting

**Microphone Access Denied**
- Ensure your browser has permission to access the microphone.
- Check "Site Settings" in your browser (usually clickable from the lock icon in the address bar).

**"API Key Missing" Error**
- Verify that your `.env` file exists and contains `VITE_GEMINI_API_KEY`.
- Restart the dev server (`npm run dev`) after creating the `.env` file.

**No Audio Output**
- Check your system volume.
- Ensure the browser tab is not muted.
- Verify `useSpeechSynthesis` is supported in your browser.

## 📄 License

This project is licensed under the MIT License.
