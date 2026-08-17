import {
  FaLightbulb,
  FaPaintBrush,
  FaCode,
  FaReact,
  FaServer,
  FaNodeJs,
  FaStripe,
  FaVuejs,
  FaFire,
  FaDatabase,
  FaCloud,
  FaRobot,
  FaTools,
  FaCertificate,
  FaTrophy,
  FaChalkboardTeacher,
  FaGraduationCap,
  FaSchool,
  FaHtml5,
  FaCss3Alt,
  FaJs
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiBootstrap,
  SiMongodb,
  SiMysql,
  SiPython,
  SiC,
  SiGit,
  SiGithub,
  SiFlask, 
  SiStreamlit,
  SiDocker,
  SiAmazonwebservices,
} from "react-icons/si";

import profileImg from '../assets/profile.jpeg';
import projectImg1 from '../assets/project1.jpg';
import projectImg2 from '../assets/project2.avif';
import projectImg3 from '../assets/project3.jpg';
import projectImg4 from '../assets/project4.avif';
import projectImg5 from '../assets/project5.png';
import projectImg6 from '../assets/project6.jfif';
import certificateBadge from '../assets/certificate-badge.svg';
import ce4 from '../assets/c4.jpeg';
import ce1 from '../assets/c1.jpeg';
import ce2 from '../assets/c2.jpeg';
import ce3 from '../assets/c3.jpeg';
import ce5 from '../assets/c5.jpeg';
import ce6 from '../assets/c6.jpeg';
import projectImg7 from '../assets/project7.jpeg';
import projectImg8 from '../assets/project8.png';
import projectImg9 from '../assets/project9.jpeg';
import projectImg10 from '../assets/project10.png';
import projectImg11 from '../assets/project11.png';


export const assets = {
    profileImg,
}

export const socials = {
  github: "https://github.com/Tannu265",
  linkedin: "https://www.linkedin.com/in/tannu-jha-18629a270/",
  leetcode: "https://leetcode.com/u/tannu26_jha/", // TODO: add your real LeetCode profile URL here
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-teal'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-emerald'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];
  export const education = [
  {
    icon: FaGraduationCap,
    degree: "Bachelor of Technology — Computer Science & Engineering",
    institution: "OmDayal Group of Institutions - MAKAUT",
    duration: "2022 – 2026",
    score: "CGPA: 8.38 / 10",
    note: "Relevant Coursework: DSA, AI & ML, Cyber Security, DBMS, OOPs, OS, Computer Network",
  },
  {
    icon: FaSchool,
    degree: "Class 12th — WBCHSE",
    institution: "Balika Siksha Sadan",
    duration: "2021 – 2022",
    score: "Percentage: 79%",
  },
  {
    icon: FaSchool,
    degree: "Class 10th — WBBSE",
    institution: "Balika Siksha Sadan",
    duration: "2019 – 2020",
    score: "Percentage: 75.29%",
  },
];



// Skills grouped by category — each card lists every technology in that
// area, with an overall confidence bar for the whole category.
export const skills = [
  {
    title: "Frontend Development",
    icon: FaReact,
    technologies: [
      { name: "HTML5", icon: FaHtml5, percent: 95 },
      { name: "CSS3", icon: FaCss3Alt, percent: 95 },
      { name: "JavaScript", icon: FaJs, percent: 90 },
      { name: "React.js", icon: FaReact, percent: 95 },
      { name: "Tailwind CSS", icon: SiTailwindcss, percent: 90 },
      { name: "Bootstrap", icon: SiBootstrap, percent: 85 }
    ]
  },

  {
    title: "Backend Development",
    icon: FaServer,
    technologies: [
      { name: "Node.js", icon: FaNodeJs, percent: 85 },
      { name: "REST APIs", icon: FaServer, percent: 80 },
      { name: "Flask", icon: SiFlask, percent: 80 },
      { name: "StreamLit", icon: SiStreamlit, percent: 80 }
    ]
  },

  {
    title: "Database Management",
    icon: FaDatabase,
    technologies: [
      { name: "MongoDB", icon: SiMongodb, percent: 90 },
      { name: "MySQL", icon: SiMysql, percent: 95 },
      { name: "OracleDB", icon: FaDatabase, percent: 95 }
    ]
  },

  {
    title: "Programming Languages",
    icon: FaCode,
    technologies: [
      { name: "Python", icon: SiPython, percent: 95 },
      { name: "Java", icon: FaCode, percent: 85 },
      { name: "C", icon: SiC, percent: 90 }
    ]
  },

  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    technologies: [
      { name: "AWS", icon: SiAmazonwebservices, percent: 70 },
      { name: "Git", icon: SiGit, percent: 90 },
      { name: "GitHub", icon: SiGithub, percent: 92 },
      { name: "Docker", icon: SiDocker, percent: 92 }
    ]
  },

  {
    title: "Tools & Technologies",
    icon: FaTools,
    technologies: [
      { name: "VS Code", icon: FaCode, percent: 95 },
      { name: "Dev C++", icon: FaCode, percent: 90 }
    ]
  }
];


export const certificates = [
  {
    icon: FaCertificate,
    image: ce4,
    title: 'Cyber Security',
    issuer: 'DataSpace Academy & IBM SkillBuild',
    highlight: true,
  },
  {
    icon: FaCertificate,
    image: ce5,
    title: 'UI/UX Using REACT',
    issuer: 'Ardent Computech Pvt Ltd',
    highlight: true,
  },
  {
    icon: FaCertificate,
    image: ce3,
    title: 'Angular',
    issuer: 'Infosys Springboard',
    highlight: true,
  },
  {
    icon: FaCertificate,
    image: ce1,
    title: 'Data Analytics',
    issuer: 'Learning Hub',
    highlight: true,
  },
  {
    icon: FaTrophy,
    image: ce6,
    title: 'Internal Smart India Hackathon',
    issuer: 'OmDayal Group of Institutions — 1st Position',
    highlight: true,
  },
  {
    icon: FaCertificate,
    image: ce2,
    title: 'IASI National Conference',
    issuer: 'IJRASET',
    highlight: true,
  },
];


export const projects = [
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    image: projectImg11,
    tech: ["React.js", "HTML5", "CSS3", "TailWindCSS"],
    icons: [FaReact, FaNodeJs, FaDatabase , FaStripe],
    code: "https://github.com/Tannu265/E-Commerce-Frontend-",
    overview: "Developed a modern Full-Stack E-Commerce Platform designed to provide a seamless online shopping experience for customers while offering efficient product and order management capabilities for administrators. The platform allows users to browse products, search and filter items based on categories and preferences, add products to a shopping cart, manage wishlists, and complete purchases through a secure checkout process.The application was built with a responsive and user-friendly interface to ensure accessibility across desktops, tablets, and mobile devices. The frontend communicates with backend services through RESTful APIs, enabling real-time data updates for products, inventory, user accounts, and orders. The project focuses on performance, scalability, security, and maintainability, making it suitable for handling growing business requirements and user traffic.",
    challenge: [
      "Designing an interface that provides a consistent shopping experience across multiple devices was a major challenge. Different screen sizes required careful layout planning and component optimization to ensure usability and accessibility",
      "Managing application state for shopping carts, product filters, user sessions, and checkout processes became increasingly complex as features expanded. Maintaining data consistency throughout the user journey required a structured state management approach",
      "Displaying large product catalogs while maintaining fast page load times and smooth navigation posed performance challenges. Inefficient rendering could negatively impact user engagement and conversion rates",
      "Ensuring that product availability, inventory levels, and order information remained accurate across the platform required efficient communication between frontend and backend services",
      "As the application grew, maintaining clean code architecture and supporting future feature additions became essential for long-term project sustainability",
    ],
    
    solution: "To address the challenges of building a scalable and user-friendly e-commerce application, a component-based architecture was implemented using React.js, enabling reusable and maintainable UI components. Responsive layouts were created with HTML5, CSS3, and Tailwind CSS to ensure a consistent user experience across desktops, tablets, and mobile devices. Product data was dynamically fetched through API integration, allowing real-time updates and seamless interaction between the frontend and backend systems.Performance was optimized through efficient state management, component reusability, and streamlined rendering techniques to ensure smooth navigation even when handling large product catalogs. Advanced search and filtering functionality was implemented to help users quickly discover products, while a structured shopping cart and checkout flow improved the overall purchasing experience. The application was designed with scalability and maintainability in mind, following clean coding practices and an organized project structure to support future enhancements and growing business requirements.",
    highlights: [
      "Users can browse a comprehensive collection of products with detailed descriptions, pricing, images, and availability information. Products are organized into categories for easier navigation",
      "Implemented search, sorting, and filtering functionalities that help users quickly find products based on category, price range, popularity, and other criteria",
      "Secure registration and login functionality allows users to create accounts, manage personal information, track orders, and access personalized shopping experiences",
      "Developed an administrative dashboard that enables efficient management of products, inventory, customer orders, and platform operations through a centralized interface.",
      "Optimized application performance through efficient rendering, caching strategies, and resource management, resulting in faster page loads and improved responsiveness",
      "Built using industry-standard development practices, reusable components, and modular architecture, allowing the platform to scale efficiently and support future enhancements",
    ],
  },
  {
    slug: "tempest-tracker",
    title: "Tempest Tracker – Weather Forecast Application",
    image: projectImg2,
    tech: ["Python", "CustomTkinter", "CTKMessagebox", "API & Requests"],
    icons: [FaVuejs, FaFire, FaCloud , FaDatabase],
    code: "https://github.com/Tannu265/Tempest-Tracker",
    overview: "Tempest Tracker is a Python-based desktop weather forecasting application that provides real-time weather information through a modern and intuitive graphical user interface. Built using CustomTkinter, the application allows users to search for cities and instantly view live weather details such as temperature, humidity, visibility, atmospheric pressure, cloud coverage, and current weather conditions. The application integrates with the OpenWeather API to fetch accurate weather data and presents it through a clean, user-friendly interface. The project demonstrates practical implementation of API integration, GUI development, data handling, and secure API key management while maintaining a modular and maintainable code structure.",
    challenge: "Developing Tempest Tracker involved several challenges, including integrating real-time weather data from the OpenWeather API while ensuring accurate and reliable responses for different city searches. Managing API requests, handling invalid city names, and displaying meaningful error messages required careful implementation. Designing an intuitive and visually appealing desktop interface that could effectively present multiple weather metrics without overwhelming users was another challenge. Additionally, securely managing API keys through environment variables and organizing the application into modular components for easier maintenance and future scalability required thoughtful planning and development practices.",
    solution: "To overcome these challenges, the application was built using CustomTkinter to create a modern and responsive desktop interface with clear weather visualizations and user-friendly navigation. OpenWeather API integration was implemented using Python's Requests library to retrieve live weather information efficiently. Error-handling mechanisms were added to manage invalid inputs and API response issues gracefully. Sensitive API credentials were stored securely using environment variables and the python-dotenv library. A modular architecture was adopted to separate configuration, UI components, and business logic, improving code readability, maintainability, and future extensibility.",
    highlights: [
      "The application retrieves live weather information directly from the OpenWeather API, ensuring users receive accurate and up-to-date weather conditions for any searched location. This enables quick access to current atmospheric data without relying on external websites or services",
      "Tempest Tracker provides detailed weather metrics including temperature, humidity, atmospheric pressure, visibility, cloud coverage, wind information, and weather conditions. Presenting multiple parameters in a single dashboard helps users gain a complete understanding of the current weather situation",
      "Users can search for weather information by entering any city name. The application processes user input efficiently and instantly displays relevant weather data, creating a smooth and responsive user experience",
      "Built with CustomTkinter, the application features a clean, visually appealing, and intuitive interface. The layout is designed to make weather information easy to read while maintaining an organized and professional appearance",
      "Weather conditions are enhanced through the use of icons and graphical elements that visually represent different weather states such as sunny, cloudy, rainy, or stormy conditions. This improves user engagement and information readability",
      "The application securely connects to the OpenWeather API using environment variables and configuration management techniques. This protects sensitive API credentials while maintaining reliable communication with external services",
      "The application's architecture supports future enhancements such as multi-city tracking, weather forecasts, geolocation services, weather alerts, historical weather analysis, and advanced visualization dashboards",

    
    ],
  },
  {
    slug: "rhythmiq-music-recommendation",
    title: "RhythmiQ – Music Recommendation System",
    image: projectImg3,
    tech: ["Python", "OpenCV", "StreamLit", "NumPy & Pandas"],
    icons: [FaReact, FaDatabase],
    code: "https://github.com/Tannu265/Emotion-Based-Music-Recommendation-System-",
    overview: "The Emotion-Based Music Recommendation System is an artificial intelligence application that analyzes a user's facial expression through a webcam and identifies their current emotional state, such as happiness, sadness, anger, surprise, or neutrality. Using computer vision and deep learning techniques, the system processes facial features in real time and classifies the detected emotion. Based on the predicted emotion, it recommends music that aligns with the user's mood, creating a more personalized and engaging listening experience. The project combines emotion recognition, machine learning, and recommendation logic to bridge the gap between human emotions and digital entertainment. By automating music selection according to a user's emotional condition, the system aims to improve user satisfaction, reduce the effort required to find suitable songs, and demonstrate the practical application of AI in everyday life.",
    challenge: "Developing the Emotion-Based Music Recommendation System involved several challenges, including accurately detecting emotions from facial expressions under varying lighting conditions, camera angles, and facial appearances. Real-time processing was another challenge because the system needed to detect faces, classify emotions, and recommend music without noticeable delays. The project also faced limitations related to dataset quality, as imbalanced or insufficient emotion data could reduce model accuracy. Additionally, recommending suitable music for different users was difficult because music preferences are highly subjective and can vary even among users experiencing the same emotion. Ensuring reliable face detection and maintaining user privacy while using webcam-based emotion recognition were also important concerns during development.",
    solution: "To address these challenges, the project utilizes OpenCV for efficient face detection and a deep learning-based emotion recognition model trained on labeled facial expression datasets. Image preprocessing techniques such as resizing, normalization, and grayscale conversion improve prediction accuracy under different environmental conditions. Lightweight model architecture and optimized frame processing enable smooth real-time performance. The recommendation module maps detected emotions to relevant music categories, while the system architecture can be extended to include user preferences and streaming service integrations for greater personalization. Privacy concerns are addressed by processing facial data locally and avoiding unnecessary storage of user images.",
    highlights: [
      "This feature enables the system to capture live video from the user's webcam and analyze facial expressions instantly. Using computer vision techniques, the system first detects the presence of a face within each video frame and then extracts important facial features required for emotion analysis. Since the process occurs in real time, users do not need to manually enter their mood or preferences. The system continuously monitors facial expressions and provides immediate emotion detection, creating a smooth and interactive user experience",
      "The system uses a trained deep learning model, such as a Convolutional Neural Network (CNN), to identify emotions from facial expressions. The model learns complex facial patterns and features associated with emotions like happiness, sadness, anger, surprise, and neutrality by training on large emotion-labeled datasets. Unlike traditional rule-based approaches that rely on predefined conditions, deep learning models can automatically learn meaningful patterns from data, resulting in higher accuracy and better adaptability to different users and environments",
      "Once an emotion is detected, the system recommends music that matches the user's current emotional state. For example, upbeat songs may be suggested for happy emotions, while calming or relaxing music may be recommended for sad or stressed moods. This personalized recommendation approach helps users discover music that aligns with their feelings, enhancing their listening experience. It also reduces the effort required to search for suitable songs manually, making music selection faster and more convenient",
      "The project combines artificial intelligence and computer vision technologies to create an intelligent recommendation system. Computer vision is responsible for detecting faces and extracting facial features from webcam input, while AI and deep learning algorithms analyze these features to recognize emotions and generate music recommendations. This integration demonstrates how multiple advanced technologies can work together to solve real-world problems and deliver a personalized user experience",
    ],
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    image: projectImg10,
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "Markdown"],
    icons: [FaReact, FaCloud],
    code: "https://github.com/Tannu265",
    overview: "This very portfolio — a fully responsive personal site built to showcase projects, skills, and achievements with a polished, animated interface.",
    challenge: "Needed a single place that presents technical skills, project work and achievements in a way that is fast, visually engaging and easy for recruiters to scan.",
    solution: "Built with React.js and Tailwind CSS for a fully responsive layout, and Framer Motion for smooth section animations, keeping content organized and easy to navigate.",
    highlights: [
      "Fully responsive, component-based React architecture",
      "Smooth scroll animations powered by Framer Motion",
      "Organized sections for skills, projects and certifications",
    ],
  },
  {
    slug: "app-user-behavior-analytics",
    title: "App User Behavior Analytics",
    image: projectImg5,
    tech: ['Python','Pandas','NumPy','Matplotlib / Seaborn','Jupyter Notebook'],
    icons: [FaReact, FaNodeJs, FaDatabase ],
    code: "https://github.com/Tannu265/App-user-behavior-analytics",
    overview: "The App User Behavior Analytics project is designed to analyze how users interact with an application by collecting, processing, and visualizing behavioral data. The system helps identify user engagement patterns, feature usage trends, retention rates, and conversion performance through data-driven analysis. By transforming raw user activity logs into meaningful insights, the project enables organizations to understand user preferences, detect bottlenecks in the user journey, and improve overall application performance. Using analytical techniques, data visualization, and interactive dashboards, the solution supports informed decision-making, enhances user experience, and contributes to higher customer satisfaction and business growth.",
    challenge: "The App User Behavior Analytics project faces several challenges related to collecting, managing, and analyzing large volumes of user interaction data. User activities occur across multiple screens, devices, and sessions, making it difficult to capture accurate and consistent event data. Data quality issues such as missing values, duplicate records, and inconsistent tracking can affect the reliability of insights. Another challenge is identifying meaningful behavioral patterns from complex datasets while maintaining system performance and scalability. Additionally, ensuring user privacy, secure data handling, and compliance with data protection standards is essential when working with behavioral information.",
    solution: "To address these challenges, the project implements a structured analytics pipeline that collects user events, cleans and preprocesses data, and transforms raw logs into actionable insights. Analytical techniques such as user segmentation, engagement analysis, retention tracking, and conversion funnel analysis are used to understand user behavior effectively. Interactive dashboards and visualizations help stakeholders monitor key metrics and identify trends in real time. By leveraging data-driven methodologies, the solution enables businesses to optimize application features, improve user experience, reduce churn, and make informed strategic decisions based on actual user interactions.",
    highlights: [
      "The system continuously records user actions such as clicks, page views, searches, and feature interactions. This helps in understanding how users navigate through the application and which functionalities they use most frequently",
      "Users are grouped based on their behavior, activity level, or usage patterns. Segmentation enables businesses to identify different user categories and create targeted strategies to improve engagement and retention",
      "The project measures how actively users interact with the application by analyzing metrics such as session duration, visit frequency, and feature usage. These insights help evaluate overall user satisfaction and product effectiveness",
      "The system tracks user progression through important workflows, such as registration, purchases, or subscriptions. By identifying stages where users drop off, businesses can optimize the user journey and improve conversion rates",
    ],
  },
  {
    slug: "detectifycv-object-detection",
    title: "DetectifyCV – Object Detection System",
    image: projectImg6,
    tech: ["Python", "OpenCV", "MobileNet SSD", "NumPy"],
    icons: [FaRobot, FaReact, FaCloud],
    code: "https://github.com/Tannu265/DetectifyCV-Object-Detection-System",
    overview: "DetectifyCV is an AI-powered Object Detection System that uses computer vision and deep learning techniques to identify, classify, and locate objects within images or video streams. The system analyzes visual data in real time, draws bounding boxes around detected objects, and displays labels with confidence scores, enabling accurate recognition of multiple objects simultaneously. By combining object classification and localization, DetectifyCV provides an efficient solution for applications such as surveillance, smart monitoring, traffic analysis, and automated vision systems, delivering both speed and accuracy in object detection tasks.",
    challenge: "The main challenges in the DetectifyCV Object Detection System include achieving high detection accuracy while maintaining real-time performance. Objects may appear in different sizes, positions, lighting conditions, and viewing angles, making accurate detection difficult. The system must also handle occluded or partially hidden objects, crowded scenes, and low-quality images without producing false detections. Additionally, deep learning models require large annotated datasets and significant computational resources for training and inference. Balancing speed and accuracy remains a critical challenge, especially when the system is expected to detect multiple objects simultaneously in live video streams.",
    solution: "The DetectifyCV Object Detection System provides an intelligent solution for automatically identifying, classifying, and locating objects in images and video streams using advanced deep learning and computer vision techniques. The system analyzes visual data in real time, detects multiple objects simultaneously, draws bounding boxes around them, and generates confidence-based predictions for accurate recognition. By automating the process of object monitoring and analysis, DetectifyCV improves efficiency, reduces manual effort, and supports applications such as surveillance, traffic monitoring, inventory management, and smart automation. Its ability to deliver fast, accurate, and scalable object detection makes it an effective solution for modern AI-driven vision systems.",
    highlights: [
      "DetectifyCV is capable of detecting objects instantly from images and live video streams. The system processes visual data frame by frame and identifies objects without noticeable delays, making it suitable for surveillance systems, traffic monitoring, and smart security applications. Real-time processing allows users to receive immediate information about detected objects, enabling faster decision-making and automated responses in dynamic environments. Modern object detection models such as YOLO are specifically designed to achieve high detection speed while maintaining good accuracy",
      "One of the core features of DetectifyCV is its ability to determine the exact location of objects within an image or video frame. The system generates bounding boxes around detected objects and provides their coordinates, helping users understand where each object is positioned. This localization capability is essential for applications such as autonomous systems, inventory tracking, and intelligent monitoring, where simply recognizing an object is not enough; its precise location is equally important",
      "The system utilizes advanced deep learning algorithms and convolutional neural networks (CNNs) to learn visual patterns from large datasets. Unlike traditional image processing methods that rely on manually designed features, deep learning models automatically extract meaningful features from data and continuously improve detection performance through training. This approach enables DetectifyCV to achieve higher accuracy and better adaptability across different environments and object categories",
      "For every detected object, DetectifyCV generates a confidence score that indicates how certain the model is about its prediction. Higher confidence scores represent stronger certainty that the detected object belongs to a specific class and that the localization is accurate. These scores help users evaluate detection reliability and filter out low-confidence predictions, thereby improving the overall quality and trustworthiness of the detection results",
    ],
  },
  {
    slug: "PsyRumorNet",
    title: "PsyRumorNet – Federated Learning Analysis",
    image: projectImg7,
    tech: ["Python", "Flask","React.js","BERT","NetworkX","SQLite","JWT Authentication"],
    icons: [FaVuejs, FaFire, FaCloud , FaDatabase],
    code: "https://github.com/Tannu265/Federated-Rumour-Detection-and-propagation-analysis-on-Decentralized-OSN",
    overview : "The WADK Federated Rumor Detection and PsyRumorNet Platform is an advanced research and software project designed to address the growing challenge of misinformation and rumor propagation in decentralized social media environments such as Mastodon, Lemmy, PeerTube, and Misskey. Traditional rumor-spreading models often fail to accurately represent real-world social networks because they assume that all users behave similarly and possess equal influence in spreading information. This project introduces the Weighted Asynchronous Daley-Kendall (WADK) model, which enhances classical rumor propagation theory by incorporating user influence, trust levels, credibility factors, and asynchronous interaction patterns. In addition, the project employs Federated Learning to enable privacy-preserving rumor detection, allowing multiple distributed clients to collaboratively train machine learning models without sharing sensitive user data. The research is implemented through PsyRumorNet, a comprehensive full-stack platform that integrates rumor detection, propagation simulation, social network analysis, behavioral analytics, social harm assessment, explainable artificial intelligence (XAI), dataset management, and federated learning. By combining advanced machine learning techniques with social network modeling and psychological impact analysis, the project provides researchers, policymakers, and platform administrators with a powerful tool for understanding how misinformation spreads, identifying high-risk content, assessing societal impact, and developing effective mitigation strategies in modern decentralized online ecosystems.",
    challenge: "One of the primary challenges addressed by this project is the rapid and uncontrolled spread of misinformation across social media platforms, where rumors often travel faster than verified information and can influence public opinion before fact-checking mechanisms respond. Existing rumor propagation models, particularly the traditional Daley-Kendall model, assume uniform user behavior and equal influence among participants, making them inadequate for representing complex real-world social networks where users differ significantly in popularity, credibility, trustworthiness, and activity levels. Another major challenge arises from the decentralized nature of modern Fediverse platforms, where data is distributed across multiple independent servers and communities, making centralized monitoring and analysis difficult. Privacy concerns further complicate rumor detection because collecting user-generated content into a central repository can expose sensitive information and violate data protection principles. Additionally, most existing rumor detection systems focus solely on classifying content as true or false while ignoring the broader psychological and social consequences of misinformation, such as anxiety, emotional distress, panic, polarization, behavioral manipulation, and social instability. The lack of explainability in many artificial intelligence systems also creates trust issues, as users and decision-makers often cannot understand why a model classified information as a rumor. These combined challenges create a need for a more realistic, privacy-preserving, explainable, and socially aware approach to rumor detection and propagation analysis.",
    solution: "To overcome these limitations, the project proposes a comprehensive solution centered on the Weighted Asynchronous Daley-Kendall (WADK) model and a privacy-preserving federated learning framework. The WADK model extends the traditional rumor propagation framework by assigning different influence weights to users based on their social importance, credibility, and trust relationships, while also accounting for asynchronous user behavior to better reflect how information spreads in real-world online communities. The model incorporates rumor credibility and trust dynamics, enabling more realistic simulations of rumor dissemination patterns. To address privacy concerns, the system adopts Federated Learning, where machine learning models are trained locally on distributed datasets and only model updates are shared with a central aggregator using algorithms such as FedAvg, FedProx, and FedAdam. This approach preserves user privacy while still enabling collaborative learning across multiple data sources. The practical implementation of these concepts is realized through the PsyRumorNet platform, which combines rumor detection, propagation simulation, network analytics, behavioral monitoring, social harm assessment, explainable AI, and dataset management into a unified ecosystem. The platform not only identifies potentially harmful rumors but also analyzes how they spread through communities, evaluates their psychological and societal impact, explains model predictions through interpretable AI techniques, and provides actionable insights for researchers and policymakers. By integrating advanced social network modeling, machine learning, federated learning, and psychological assessment, the project delivers a scalable and realistic solution for combating misinformation in decentralized digital environments.",
    highlights: [
      "The project introduces a significant advancement over the traditional Daley-Kendall rumor propagation model by incorporating weighted user influence, trust scores, credibility measurements, and asynchronous interaction behavior. Unlike classical approaches that assume all users contribute equally to rumor dissemination, WADK recognizes that highly influential users can affect information spread differently from ordinary users. This enhancement enables more realistic simulation of rumor dynamics and improves the accuracy of propagation predictions across social media networks",
      "A major innovation of the project is the integration of federated learning, which allows machine learning models to be trained collaboratively across multiple distributed datasets without transferring raw user data. Instead of centralizing sensitive information, the system shares only model parameters and updates. This significantly improves privacy protection, reduces data security risks, supports regulatory compliance, and makes the framework suitable for decentralized social media ecosystems where data ownership remains distributed",
      "The platform includes a machine learning-based rumor detection engine capable of analyzing social media content and classifying information into various categories such as verified information, suspicious content, rumors, and high-risk misinformation. By leveraging techniques such as TF-IDF feature extraction and classification algorithms, the system provides reliable rumor identification and forms the foundation for further propagation and impact analysis",
      "The system provides advanced rumor propagation simulation capabilities using both traditional and enhanced models. Researchers can compare the behavior of the classical Daley-Kendall model with the proposed WADK model and community-aware extensions. These simulations help visualize how rumors spread over time, identify critical stages of dissemination, analyze network influence patterns, and evaluate intervention strategies before misinformation reaches large populations",
      "The project incorporates sophisticated social network analysis techniques to understand the structural characteristics of online communities. Using graph-based algorithms, the platform identifies influential users, community structures, connectivity patterns, central nodes, and information pathways. These insights help researchers understand how network topology influences rumor propagation and how interventions can be targeted more effectively",
      "One of the unique aspects of PsyRumorNet is its ability to analyze behavioral and psychological effects associated with rumor exposure. The platform evaluates user engagement patterns, emotional changes, activity fluctuations, social isolation indicators, and behavioral instability. This feature extends beyond traditional misinformation detection by examining how rumors affect individual and community well-being",
      "The project is specifically designed for decentralized social media ecosystems and supports platforms such as Mastodon, Lemmy, PeerTube, and Misskey. This broad compatibility demonstrates the adaptability of the framework and ensures that rumor detection and propagation analysis can be applied across diverse online communities rather than being restricted to a single platform",
    ],
  },
  {
    slug: "LearNest",
    title: "Learning Management System",
    image: projectImg8,
    tech: ["React.js", "Node.js", "Express.js", "MongoDB","APIs","JWT Authentication"],
    icons: [FaVuejs, FaFire, FaCloud , FaDatabase],
    code: "https://github.com/Tannu265/Learn-Nest-Learning-Management-System-",
    overview: "The Learning Management System (LMS) is a comprehensive online learning platform designed to connect students, instructors, and administrators within a single ecosystem. The platform enables instructors to create and manage courses, students to enroll and track their learning progress, and administrators to oversee system operations. Built using the MERN stack (MongoDB, Express.js, React.js, and Node.js), the application provides a secure, scalable, and user-friendly environment for delivering and managing online education. It also integrates modern features such as AI-powered learning assistance, payment processing, and performance tracking to enhance the overall learning experience",
    challenge: "Developing the LMS involved several technical and functional challenges. One of the primary challenges was implementing a robust role-based access control system to ensure that students, instructors, and administrators could access only the features relevant to their roles. Managing course creation, approval workflows, student enrollments, and progress tracking required careful database design and efficient backend logic. Another challenge was integrating secure authentication and payment systems while maintaining data privacy and application security. Additionally, creating a responsive and intuitive user interface that could handle multiple dashboards and workflows without compromising performance was a significant task",
    solution: "These challenges were addressed by adopting a modular full-stack architecture using the MERN technology stack. JWT-based authentication and authorization mechanisms were implemented to provide secure access control across different user roles. Course management and enrollment workflows were streamlined through well-structured APIs and database relationships in MongoDB. Stripe integration was used to handle secure online payments, while progress tracking and review systems enhanced user engagement. An AI Tutor chatbot was incorporated to assist learners with instant support and guidance. The React-based frontend ensures a responsive and interactive user experience, while the Node.js and Express backend efficiently manages business logic and data processing.",
    highlights: [
      "The system provides different levels of access based on user roles. Students can enroll in courses and track progress, instructors can create and manage courses, and administrators can monitor users and approve courses. This ensures security and organized platform management",
      "The LMS uses JWT (JSON Web Tokens) for secure user authentication. Users must log in to access protected features, and the system verifies their identity before granting access to resources",
      "Instructors can create, update, publish, and delete courses through a dedicated dashboard. They can manage course details, content, pricing, and learning materials efficiently",
      "Before a course becomes available to students, administrators review and approve it. This helps maintain content quality and ensures that only verified courses are published",
      "The platform tracks student progress throughout a course. Students can monitor completed lessons, view their learning status, and continue from where they left of",
      "Stripe payment gateway is integrated into the system, allowing students to make secure online payments for premium courses. Transactions are processed safely and efficiently",
      "An AI-powered chatbot assists students by answering questions, explaining concepts, and providing instant learning support, enhancing the overall educational experience",
    ],
  },
  {
    slug: "TimeTable Management System",
    title: "TimeTable Management System",
    image: projectImg9,
    tech: ["Python", "React.js", "SQLite", "API"],
    icons: [FaVuejs, FaFire, FaCloud , FaDatabase],
    code: "https://github.com/Tannu265/TimeTable-App",
    overview: "he TimeTable-App is a scheduling and timetable management application designed to help students organize and track their classes efficiently. The application provides an intuitive interface for viewing daily and weekly schedules, managing class timings, and improving overall academic planning. Its primary goal is to replace traditional static timetables with a more accessible and user-friendly digital solution that allows users to quickly check upcoming classes and stay organized",
    challenge: "One of the major challenges in developing the TimeTable-App was handling timetable data in a structured and dynamic way while maintaining a smooth user experience. Ensuring accurate schedule management, preventing timing conflicts, and designing a responsive interface across different devices required careful planning. Additionally, managing updates to class schedules and presenting information clearly without overwhelming users were important technical and design challenges.",
    solution: "The application addresses these challenges by implementing a structured timetable management system that organizes classes based on time slots and displays them in an easy-to-read format. Through a responsive user interface and efficient data handling, users can quickly access their schedules, monitor upcoming classes, and manage timetable information effectively. The system is designed to simplify timetable tracking and improve productivity by providing a centralized platform for academic scheduling.",
    highlights: [
      "The application replaces traditional paper-based timetables with a digital system where class schedules are stored and displayed in an organized manner. This makes it easier for students to access their timetable anytime without needing physical copies",
      "The app is designed with a simple and intuitive layout, allowing users to quickly view their schedules without a steep learning curve. Clear navigation and a clean design improve the overall user experience",
      "The timetable application adapts to different screen sizes, ensuring a consistent experience on desktops, tablets, and smartphones. Users can conveniently check their schedules from any device",
      "tudents can easily monitor their daily and weekly classes, helping them stay aware of upcoming lectures and avoid missing important sessions. The organized display improves time management",
      "By presenting all class schedules in a centralized location, the app helps students plan their academic activities more effectively. It reduces confusion and makes it easier to balance coursework and commitments",
    ],
  }
];
