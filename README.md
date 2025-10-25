# AI Resume Scanner

An intelligent, AI-powered web application designed to streamline the recruitment process by analyzing, scoring, and providing detailed feedback on resumes.

**Made by Kartik Kar - 22BCE0224**

---

## ✨ Features

-   **🤖 Advanced AI-Powered Resume Analysis:** Upload a resume and job description for a comprehensive evaluation utilizing **Role-Based Prompt Engineering** and the Google Gemini API.
-   **📊 Detailed Feedback & Structured Scoring:** Get a reliable overall score and a breakdown across key categories like ATS compatibility, Tone & Style, Content, and more, guaranteed by a **strict JSON output schema**.
-   **💡 Personalized AI Suggestions Generator:** Receive targeted, actionable recommendations on how to improve a resume for a specific role.
-   **🚀 Bulk Resume Scanner:** Analyze multiple resumes simultaneously to generate a ranked list of the most suitable candidates for a job opening.
-   **🎨 Interactive Dashboard:** A modern, engaging "Magic Bento" dashboard for easy navigation and a great user experience.
-   **📈 Analytics View:** Visualize the performance and score distribution of all scanned resumes with interactive charts.
-   **💾 Stable Local Storage:** Resume analysis results are efficiently stored locally in your browser, preventing previous storage quota issues.
-   **🔐 Secure & Private:** Features a simulated authentication flow. All resume data is processed and stored locally in your browser for privacy.
-   **📱 Fully Responsive:** The application is designed to work seamlessly on both desktop and mobile devices.

---

## 🛠️ Tech Stack

-   **Frontend:** React, TypeScript
-   **AI Integration:** Google Gemini API (`@google/genai`)
-   **Styling:** Tailwind CSS
-   **Routing:** React Router
-   **Animations & Visuals:** Three.js, GSAP (GreenSock Animation Platform)
-   **Charts:** Recharts
-   **Build Tool:** Vite

---

## 🤖 LLM Prompting Strategy

This application leverages industry-leading prompt engineering techniques (**Role-Based Instructions, Clear Goals, and Constraints**) to maximize the quality and reliability of the Gemini API outputs.

The model used is `gemini-2.5-flash`.

### 1. Resume Analysis (Core Structured Output)

This prompt is used for both Single and Bulk Scanning and is constrained by a strict JSON schema to ensure predictable data extraction.


PROMPT FOR Resume Scanner Service
'''
```markdown
You are an expert HR Analyst and AI Recruiter specialized in Applicant Tracking Systems (ATS).

**GOAL:** You must meticulously analyze the provided candidate's resume against the Job Description (JD) to produce a structured, detailed critique and a score breakdown.

**JOB DETAILS:**
- **Job Title:** "[Job Title]"
- **Job Description:** "[Job Description]"

**INSTRUCTIONS:**
1. **ATS Score:** Evaluate the resume's format, keyword matching, and structure compliance for an automated system.
2. **Category Scores (0-100):** Assign and justify a score for Overall, ATS, Tone & Style, Content, Structure, and Skills.
3. **Critique:** For each category, provide specific, actionable tips, labeling each as either 'good' (a strength) or 'improve' (a weakness) to match the required JSON schema.

**CRITICAL CONSTRAINT:** Your entire response **MUST** be a valid JSON object that strictly follows the provided responseSchema. Do not include any text outside of the JSON.
'''

**Prompt Summary:**
> The prompt provides the LLM with a professional role, the job details, and specific instructions to generate scores (0-100) for Overall, ATS, Tone & Style, Content, Structure, and Skills. It mandates a JSON output containing actionable 'good' and 'improve' tips for each category.

### 2. AI Suggestions Generator (Actionable Guidance)

This feature dynamically shifts between giving general best-practice advice or targeted personal feedback.

**Strategy: Context-Aware Advice**
PROMPT FOR Suggestions Generator Service
'''
You are a professional Career Coach and Resume Editor.

**GOAL:** Provide personalized, actionable advice to optimize the provided resume for the specific job opening.

**JOB DETAILS:**
- **Job Title:** "[Job Title]"
- **Job Description:** "[Job Description]"

**INSTRUCTIONS:**
1. **Critique:** Start by identifying the 3 biggest weaknesses in the current resume's alignment with the JD.
2. **Optimization Plan:** Provide 5-7 clear, bulleted suggestions focusing on:
    * Keyword integration: Mentioning missing or weak keywords from the JD.
    * Quantification: How to convert passive duties into quantified achievements (e.g., "managed projects" to "led 3 projects, saving $X").
    * Action Verbs: Recommending stronger industry-specific action verbs.
3. **Tone:** Maintain a positive, professional, and encouraging tone.
'''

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
    This command starts the Vite development server. The application will typically be available at `http://localhost:3000`.

    ```bash
    npm run dev
    ```
    Once the server is running, you can open the provided URL in your web browser to use the application.

## 🗂️ Project Structure

The project follows a standard React application structure, organized for clarity and maintainability.

```tree
.
├── .gitignore
├── App.tsx
├── README.md
├── components/
│   ├── auth/
│   │   ├── LiquidEther.tsx
|   |   |── LiquidEther.css
│   │   └── LoginSignup.tsx
│   ├── dashboard/
│   │   ├── MagicBento.tsx
│   │   └── ResumeCard.tsx
│   ├── results/
│   │   ├── ATS.tsx
│   │   ├── Accordion.tsx
│   │   ├── Details.tsx
│   │   └── ScoreBadge.tsx
│   └── shared/
│       ├── FileUploader.tsx
│       ├── Navbar.tsx
│       └── ScoreCircle.tsx
├── context/
│   └── AppContext.tsx
├── hooks/
│   └── useLocalStorage.ts
├── index.html
├── index.tsx
├── metadata.json
├── package-lock.json
├── package.json
├── pages/
│   ├── AnalyticsPage.tsx
│   ├── AuthPage.tsx
│   ├── BulkScannerPage.tsx
│   ├── DashboardPage.tsx
│   ├── NotFoundPage.tsx
│   ├── ResultsPage.tsx
│   ├── ResumeScannerPage.tsx
│   ├── ShortlistedPage.tsx
│   └── SuggestionsGeneratorPage.tsx
├── services/
│   └── geminiService.ts
├── tsconfig.json
├── types.ts
|── .env
├── utils/
│   └── utils.ts
└── vite.config.ts
