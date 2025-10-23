## ✨ Features

-   **🤖 Advanced AI-Powered Resume Analysis:** Upload a resume and job description for a comprehensive evaluation utilizing **Role-Based Prompt Engineering** and the Google Gemini API.
-   **📊 Detailed Feedback & Structured Scoring:** Get a reliable overall score and a breakdown across key categories like ATS compatibility, Tone & Style, Content, and more, guaranteed by a **strict JSON output schema**.
-   **💡 Personalized AI Suggestions Generator:** Receive targeted, actionable recommendations on how to improve a resume for a specific role.
-   **🚀 Bulk Resume Scanner:** Analyze multiple resumes simultaneously to generate a ranked list of the most suitable candidates for a job opening.
-   **📈 Analytics View:** Visualize the performance and score distribution of all scanned resumes with interactive charts.
-   **💾 Stable Local Storage:** Resume analysis results are efficiently stored locally in your browser, preventing previous storage quota issues.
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

## 🤖 LLM Prompting Strategy

This application leverages industry-leading prompt engineering techniques (Role-Based Instructions, Clear Goals, and Constraints) to maximize the quality and reliability of the Gemini API outputs.

### 1. Resume Analysis (Core Structured Output)

This prompt is designed for the highest reliability by enforcing a predictable output structure.

**Strategy: Role & JSON Schema Enforcement**

| Element | Instruction |
| :--- | :--- |
| **Role** | "You are an expert HR Analyst and AI Recruiter specialized in Applicant Tracking Systems (ATS)." |
| **Goal** | "Meticulously analyze the provided candidate's resume against the Job Description (JD) to produce a structured, detailed critique and a score breakdown." |
| **Constraint** | **Strict JSON Schema** enforced using `responseSchema` and `responseMimeType: 'application/json'`. |

**Prompt Summary:**
> The prompt provides the LLM with a professional role, the job details, and specific instructions to generate scores (0-100) for Overall, ATS, Tone & Style, Content, Structure, and Skills. It mandates a JSON output containing actionable 'good' and 'improve' tips for each category.

### 2. AI Suggestions Generator (Actionable Guidance)

This feature dynamically shifts between giving general best-practice advice or targeted personal feedback.

**Strategy: Context-Aware Advice**

| Variation | Role & Focus | Dynamic Prompt Summary |
| :--- | :--- | :--- |
| **A) Generating *without* a Resume (General)** | **Role:** Professional Career Coach. **Focus:** Keywords, Structure, and General Best Practices. | The prompt asks for the top 5 essential keywords, the ideal resume structure, and 5-7 actionable steps focused on quantification and avoiding common pitfalls for the specified role. |
| **B) Generating *with* a Resume (Personalized)** | **Role:** Professional Career Coach and Resume Editor. **Focus:** Direct critique and personalized optimization. | The prompt asks the model to critique the **3 biggest weaknesses** in the *provided resume's* alignment with the JD, followed by 5-7 bulleted suggestions on keyword integration, quantification, and stronger action verbs. |

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (version 18.x or later recommended)
-   [npm](https://www.npmjs.com/) (which comes bundled with Node.js)
-   **Google Gemini API Key:** The application requires a Google Gemini API key to be available as an environment variable named `GEMINI_API_KEY` in a local `.env` file.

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

3.  **Create and Configure the `.env` file:**
    Create a new file named `.env` in the project's root directory and add your API key:
    ```bash
    GEMINI_API_KEY="YOUR_ACTUAL_GEMINI_API_KEY_HERE"
    ```

4.  **Install dependencies:**
    ```bash
    npm install
    ```

5.  **Run the development server:**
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
