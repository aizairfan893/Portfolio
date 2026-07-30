import img1 from "../assets/Projects/Capture.PNG";
import img2 from "../assets/Projects/Capture1.PNG";
import img3 from "../assets/Projects/Capture2.PNG";
import img4 from "../assets/Projects/Capture4.PNG";

import chd1 from "../assets/Projects/chd1.PNG";
import chd2 from "../assets/Projects/chd 2.PNG";
import chd3 from "../assets/Projects/chd3.PNG";
import chd4 from "../assets/Projects/chd4.PNG";
import chd5 from "../assets/Projects/chd5.PNG";

import atm1 from "../assets/Projects/ATM1.PNG";
import atm2 from "../assets/Projects/ATM2.PNG";
import atm3 from "../assets/Projects/ATM3.PNG";
import atm4 from "../assets/Projects/ATM4.PNG";

import hirehub1 from "../assets/Projects/HireHub1.PNG";
import hirehub2 from "../assets/Projects/HIREHUB2.PNG";
import hirehub3 from "../assets/Projects/HIREHUB3.PNG";
import hirehub4 from "../assets/Projects/HIREHUB4.PNG";
import hirehub5 from "../assets/Projects/HIREHUB5.PNG";

const projects = [
  {
    id: 1,
    title: "AI Architectural Assistant",

    images: [img1, img2, img3, img4],

    description:
      "An AI-powered architectural planning assistant that generates optimized 2D floor plans from user-defined room requirements. The system combines Natural Language Processing (NLP), a rule-based reasoning engine, and intelligent space allocation algorithms to produce real-time layouts using Streamlit.",

    tech: [
      "Python",
      "Streamlit",
      "NLP",
      "Rule-Based Engine",
      "OOP",
      "AI",
      "Space Planning",
    ],

    github:
      "https://github.com/aizairfan893/CLA-architectural-assistant",

    demo:
      "https://cla-architectural-assistant-kuu7bpyhwolfgp5y9s4djc.streamlit.app",
  },

  {
    id: 2,
    title: "CHD Risk Prediction",

    images: [chd1, chd2, chd3, chd4, chd5],

    description:
      "An end-to-end Machine Learning pipeline for predicting 10-year Coronary Heart Disease risk using the Framingham dataset. Includes data preprocessing, feature engineering, SMOTE balancing, model comparison, hyperparameter tuning, and performance evaluation using Accuracy, AUC, Precision, and Recall.",

    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "CatBoost",
      "Random Forest",
      "Logistic Regression",
      "SMOTE",
      "TensorFlow",
      "Machine Learning",
    ],

    github:
      "https://github.com/aizairfan893/CHD-Coronary-Heart-Disease-Risk-Prediction",

    demo:
      "https://colab.research.google.com/drive/1cNtXR0P-XGAkHXJnUjD87_8tyy1lJdUp#scrollTo=fhY0DUmMZNLt",
  },

  {
    id: 3,
    title: "ATM Fraud Detection System",

    award: "🥈 2nd Position - ICAT Project Competition",

    images: [atm1, atm2, atm3, atm4],

    description:
      "Developed as an ICAT project, this intelligent ATM security system combines OTP verification, anomaly detection, fraud analytics, geospatial transaction tracking, and automatic card blocking to improve ATM transaction security. The project secured 2nd Position in the BSIT Department ICAT Project Competition.",

    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Isolation Forest",
      "KMeans",
      "DBSCAN",
      "Agglomerative Clustering",
      "OTP Verification",
      "Folium",
      "Geopy",
      "Matplotlib",
      "Seaborn",
      "Multithreading",
    ],

    github:
      "https://github.com/aizairfan893/ATM-Fraud-Detection",

    demo:
      "https://colab.research.google.com/drive/1nizlvIMPhpUvAwt2KhpSS--IWTAAvRXQ#scrollTo=K4tYHUPUL7K2",
  },

  {
    id: 4,
    title: "HireHub Job Portal",

    images: [
      hirehub1,
      hirehub2,
      hirehub3,
      hirehub4,
      hirehub5,
    ],

    description:
      "A modern full-stack recruitment platform that connects recruiters with job seekers. Features include job posting, resume uploads, application management, secure REST APIs, MySQL database integration, and Railway deployment.",

    tech: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "REST API",
      "Bootstrap",
      "Multer",
      "Railway",
    ],

    github:
      "https://github.com/aizairfan893/HireHub-Job-Portal",

    demo:
      "https://hirehub-job-portal-production-41e6.up.railway.app",
  },
];

export default projects;