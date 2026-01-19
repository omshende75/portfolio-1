import { Project, SkillCategory, Experience } from './types';
import { Brain, Database, Layers, Code, Zap } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Om Shende",
  role: "Generative AI | Machine Learning Engineer",
  tagline: "Turning theoretical AI concepts into working systems through Deep Learning and LLMs.",
  location: "Pune, Maharashtra, India",
  email: "om.shende5005@gmail.com",
  github: "github.com/omshende75",
  linkedin: "linkedin.com/in/om-shende-884a7531a",
  bio: "I am a Generative AI and Machine Learning engineer with hands-on experience in developing AI-powered applications. My work bridges the gap between fundamental machine learning concepts and modern Generative AI applications. I specialize in building LLM-based conversational agents, Computer Vision systems, and hybrid recommendation engines using Python.",
};

export const SKILL_CATEGORIES: (SkillCategory & { icon: any })[] = [
  {
    title: "Generative AI & NLP",
    skills: ["Large Language Models (LLMs)", "Prompt Engineering", "Conversational AI", "Text Similarity", "Embeddings", "Chatbot Design"],
    icon: Brain
  },
  {
    title: "Deep Learning & CV",
    skills: ["Convolutional Neural Networks (CNN)", "Neural Networks", "Image Processing", "Face Recognition", "Identity Classification"],
    icon: Layers
  },
  {
    title: "Machine Learning",
    skills: ["Classification", "Regression", "Clustering", "Model Evaluation", "Recommendation Systems (Hybrid)", "Scikit-learn"],
    icon: Zap
  },
  {
    title: "Languages & Data",
    skills: ["Python", "SQL", "Pandas & NumPy", "Power BI", "Streamlit", "TMDb API"],
    icon: Code
  }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Generative AI Chatbot",
    shortDescription: "Interactive conversational agent capable of intelligent Q&A using LLMs.",
    problem: "Traditional rule-based chatbots lack the flexibility to handle varied user queries and context.",
    approach: "Built a modular chatbot using Python and Large Language Models. Applied advanced prompt engineering techniques to strictly control the AI's persona and response format, ensuring relevance and accuracy.",
    metrics: ["Successfully handles open-domain queries", "Context-aware response generation", "Modular design for document Q&A expansion"],
    techStack: ["Python", "LLMs", "NLP", "Prompt Engineering"],
    category: "GenAI",
    githubUrl: "https://github.com/omshende75"
  },
  {
    id: "p2",
    title: "Face Recognition & Identity System",
    shortDescription: "CNN-based security system for reliable identity classification.",
    problem: "Need for a robust identification system that minimizes false positives in uncontrolled lighting conditions.",
    approach: "Developed a Convolutional Neural Network (CNN) architecture. Implemented a custom image preprocessing pipeline to normalize inputs and added a confidence-threshold logic to effectively reject unknown faces.",
    metrics: ["High accuracy on test set", "Reduced false positive rate via thresholding", "Real-time processing capability"],
    techStack: ["Python", "CNN", "Deep Learning", "Image Processing"],
    category: "CV",
    githubUrl: "https://github.com/omshende75"
  },
  {
    id: "p3",
    title: "Hybrid Movie Recommendation System",
    shortDescription: "Personalized content discovery engine with interactive UI.",
    problem: "Users struggle to find relevant movies due to information overload.",
    approach: "Designed a hybrid filtering engine combining collaborative filtering (user behavior) and content-based filtering (metadata). Integrated TMDb API for real-time posters and built an interactive frontend using Streamlit.",
    metrics: ["Personalized recommendations", "Interactive Streamlit UI", "Real-time data integration"],
    techStack: ["Python", "Pandas", "Scikit-learn", "Streamlit", "TMDb API"],
    category: "ML",
    githubUrl: "https://github.com/omshende75"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "e1",
    role: "Machine Learning Trainee",
    company: "Code Spyder Technology",
    period: "6 Months",
    type: "training",
    description: [
      "Gained hands-on expertise in the complete Machine Learning lifecycle including data preprocessing and feature engineering.",
      "Built and evaluated multiple predictive models using Python and Scikit-learn.",
      "Worked on practical case studies involving real-world datasets for classification and regression tasks."
    ]
  },
  {
    id: "e2",
    role: "B.Sc. in Computer Science",
    company: "MIT WPU University, Pune",
    period: "2022 - 2025",
    type: "education",
    description: [
      "Graduating Class of 2025.",
      "Result: First Class.",
      "Focus coursework in Data Structures, Algorithms, and Artificial Intelligence."
    ]
  }
];
