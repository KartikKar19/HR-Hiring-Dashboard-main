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

## 🤖 LLM Prompts

This application utilizes the Google Gemini API for its core AI functionalities. Below are the prompts used to interact with the model.

### 1. Resume Analysis (Used for Single & Bulk Scanning)

This is the core prompt used to analyze a resume against a specific job description. The goal is to get a detailed, structured JSON object as a response, which is then used to populate the results page. The shortlisting feature is not a separate prompt; it's a client-side filter that shows candidates who scored 80 or higher based on the "overallScore" from this analysis.

**Prompt:**
> "Analyze this resume for the job of `[Job Title]`. Job description: `[Job Description]`. Provide a detailed critique covering ATS score, content, tone, structure, and skills. Provide scores for each category and an overall score."

-   `[Job Title]` and `[Job Description]` are dynamically inserted based on user input.
-   This text prompt is sent to the Gemini API along with the candidate's resume file and a strict `responseSchema` that forces the model to return its analysis in a predictable JSON format.

---

### 2. AI Suggestions Generator

This feature has two variations depending on whether the user provides their current resume for context.

**A) Generating suggestions *without* a resume:**

This prompt is used when the user only provides a job title and description. It asks for general advice on how to tailor a resume for that specific role.

**Prompt:**
> "Provide actionable suggestions to improve a resume for the job of `[Job Title]`. Job description: `[Job Description]`. Focus on keywords, action verbs, and quantifying achievements."

**B) Generating suggestions *with* a resume:**

When a user uploads their resume, the prompt is adjusted to be more personalized, asking the AI to give feedback based on the provided document.

**Prompt:**
> "Based on the provided resume, give suggestions to improve it for the job of `[Job Title]`. Job description: `[Job Description]`."

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (version 18.x or later recommended)
-   [npm](https://www.npmjs.com/) (which comes bundled with Node.js)
-   **Google Gemini API Key:** The application requires a Google Gemini API key to be available as an environment variable named `API_KEY`. The execution environment must be configured to provide this key to the application.

### Installation & Setup

1.  **Clone the repository:**
    Open your terminal and run the following command to clone the project to your local machine.
    *Note: Replace `<repository-url>` with the actual URL of your Git repository.*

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
.
├── .gitignore
├── App.tsx
├── README.md
├── components
│   ├── auth
│   │   ├── LiquidEther.tsx
│   │   └── LoginSignup.tsx
│   ├── dashboard
│   │   ├── MagicBento.tsx
│   │   └── ResumeCard.tsx
│   ├── results
│   │   ├── ATS.tsx
│   │   ├── Accordion.tsx
│   │   ├── Details.tsx
│   │   └── ScoreBadge.tsx
│   └── shared
│       ├── FileUploader.tsx
│       ├── Navbar.tsx
│       └── ScoreCircle.tsx
├── context
│   └── AppContext.tsx
├── hooks
│   └── useLocalStorage.ts
├── index.html
├── index.tsx
├── metadata.json
├── package-lock.json
├── package.json
├── pages
│   ├── AnalyticsPage.tsx
│   ├── AuthPage.tsx
│   ├── BulkScannerPage.tsx
│   ├── DashboardPage.tsx
│   ├── NotFoundPage.tsx
│   ├── ResultsPage.tsx
│   ├── ResumeScannerPage.tsx
│   ├── ShortlistedPage.tsx
│   └── SuggestionsGeneratorPage.tsx
├── services
│   └── geminiService.ts
├── tsconfig.json
├── types.ts
├── utils
│   └── utils.ts
└── vite.config.ts
```
