
export interface Tip {
  type: "good" | "improve";
  tip: string;
  explanation: string;
}

export interface FeedbackCategory {
  score: number;
  tips: Tip[];
}

export interface ATSFeedback {
  score: number;
  tips: { type: "good" | "improve"; tip: string }[];
}

export interface Feedback {
  overallScore: number;
  summary: string;
  ATS: ATSFeedback;
  toneAndStyle: FeedbackCategory;
  content: FeedbackCategory;
  structure: FeedbackCategory;
  skills: FeedbackCategory;
}

export interface Resume {
  id: string;
  companyName: string;
  jobTitle: string;
  jobDescription: string;
  feedback: Feedback;
  base64Image: string;
  fileName: string;
  fileSize: number;
}
