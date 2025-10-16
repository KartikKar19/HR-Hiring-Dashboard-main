# AI Resume Scanner

An intelligent, AI-powered web application designed to streamline the recruitment process by analyzing, scoring, and providing detailed feedback on resumes.

**Made by Kartik Kar - 22BCE0224**

---

## ✨ Features

-   **🤖 AI-Powered Resume Analysis:** Upload a resume and job description for a comprehensive evaluation powered by the Google Gemini API.
-   **📊 Detailed Feedback & Scoring:** Get an overall score and a breakdown across key categories like ATS compatibility, Tone & Style, Content, and more.
-   **💡 AI Suggestions Generator:** Receive targeted recommendations on how to improve a resume for a specific role.
-   **🚀 Bulk Resume Scanner:** Analyze multiple resumes simultaneously to generate a ranked list of the most suitable candidates for a job opening.
-   **🎨 Interactive Dashboard:** A modern, engaging "Magic Bento" dashboard for easy navigation and a great user experience.
-   **📈 Analytics View:** Visualize the performance and score distribution of all scanned resumes with interactive charts.
-   **🔐 Secure & Private:** Features a simulated authentication flow. All resume data is processed and stored locally in your browser for privacy.
-   **📱 Fully Responsive:** The application is designed to work seamlessly on both desktop and mobile devices.

## 🛠️ Tech Stack

-   **Frontend:** React, TypeScript
-   **AI Integration:** Google Gemini API (`@google/genai`)
-   **Styling:** Tailwind CSS
-   **Routing:** React Router
-   **Animations & Visuals:** Three.js, GSAP (GreenSock Animation Platform)
-   **Charts:** Recharts
-   **Build Tool:** Vite

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (version 18.x or later recommended)
-   [npm](https://www.npmjs.com/) (which comes bundled with Node.js)
-   **Google Gemini API Key:** The application requires a Google Gemini API key to be available as an environment variable named `API_KEY`. The execution environment must be configured to provide this key to the application.

### Installation & Setup

1.  **Clone the repository:**
    Open your terminal and run the following command to clone the project to your local machine.
    *Note: Replace `repository-url` with the actual URL of your Git repository.*

    ```bash
    git clone <repository-url>
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd ai-resume-scanner
    ```

3.  **Install dependencies:**
    This command will install all the necessary packages defined in `package.json`.
    ```bash
    npm install
    ```

4.  **Run the development server:**
    This command starts the Vite development server. The application will typically be available at `http://localhost:5173`.

    ```bash
    npm run dev
    ```
    Once the server is running, you can open the provided URL in your web browser to use the application.

## 🗂️ Project Structure

The project follows a standard React application structure, organized for clarity and maintainability.

```
/
├── components/         # Reusable React components
│   ├── auth/           # Components for the authentication page
│   ├── dashboard/      # Components for the main dashboard
│   ├── results/        # Components for the results/feedback page
│   └── shared/         # Components used across multiple pages
├── context/            # React context for global state management
├── hooks/              # Custom React hooks (e.g., useLocalStorage)
├── pages/              # Top-level page components for each route
├── services/           # API calls and external service logic (Gemini)
├── utils/              # Helper functions
├── App.tsx             # Main application component with routing
├── index.html          # Main HTML entry point
├── index.tsx           # Root React render entry point
├── types.ts            # TypeScript type definitions
└── README.md           # This file
```
