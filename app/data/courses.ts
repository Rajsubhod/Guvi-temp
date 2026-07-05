export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";
export type Language =
  | "All Languages"
  | "English"
  | "Tamil"
  | "Hindi"
  | "Bengali"
  | "Telugu"
  | "Kannada"
  | "Malayalam"
  | "Marathi"
  | "Punjabi"
  | "Urdu"
  | "French"
  | "German"
  | "Japanese";


export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  overwiew: string;
  duration: string;
  level: CourseLevel;
  language: Language;
  price: number;
  image: string;
  modules: number;
  syllabus: {};
  ratings: number;
  ratedBy: number;
  enrolled: number;
}

export const languages: Language[] = [
  "All Languages",
  "English",
  "Tamil",
  "Hindi",
  "Bengali",
  "Kannada",
  "Malayalam",
  "Marathi",
  "Punjabi",
  "Telugu",
  "Urdu",
  "French",
  "German",
  "Japanese",
];

export const courses: Course[] = [
  {
    id: "c1",
    slug: "intro-to-react",
    title: "Intro to React",
    description:
      "Learn the fundamentals of React including components, state, props, hooks, and building modern interactive UIs from scratch.",
    overwiew:
      "This course is designed for beginners who want to learn React and build dynamic web applications. You will gain hands-on experience by creating real-world projects and understanding the core concepts of React.",
    duration: "8 hours",
    level: "Beginner",
    language: "English",
    price: 0,
    ratings: 4.5,
    ratedBy: 1200,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB25V91nXdXQd8rfdDOB3dGm2DqZjM9VcdZVMeTVvC6sE5AHlCGNTGLT-3&s=10",
    modules: 3,
    syllabus: {
      Beginner: ["React components", "JSX basics", "useState and useEffect"],
      Intermediate: ["Context API", "custom hooks", "performance optimization"],
      Advanced: ["Server-side rendering", "React Router", "testing with React Testing Library"],
    },
    enrolled: 1500,
  },
  {
    id: "c2",
    slug: "full-stack-javascript",
    title: "Full Stack JavaScript",
    description:
      "Build modern web applications end-to-end using JavaScript, Node.js, Express, and React. Learn how to connect the frontend and backend with APIs and databases.",
    overwiew:
      "This course is ideal for learners who want to become full-stack developers by mastering both frontend and backend JavaScript tools in a single track.",
    duration: "24 hours",
    level: "Intermediate",
    language: "English",
    price: 129,
    ratings: 4.7,
    ratedBy: 980,
    image:
      "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1200&q=80",
    modules: 12,
    syllabus: {
      Beginner: ["HTML & CSS fundamentals", "JavaScript basics"],
      Intermediate: ["Node.js APIs", "Express routing", "MongoDB integration"],
      Advanced: ["Authentication", "deployment", "CI/CD pipelines"],
    },
    enrolled: 800,
  },
  {
    id: "c3",
    slug: "python-for-data-science",
    title: "Python for Data Science",
    description:
      "Learn Python programming and data analysis techniques with libraries like pandas, NumPy, and Matplotlib to turn raw data into actionable insights.",
    overwiew:
      "This course teaches you how to work with datasets, clean data, perform analysis, and create visualizations using Python tools popular in data science.",
    duration: "18 hours",
    level: "Beginner",
    language: "English",
    price: 99,
    ratings: 4.6,
    ratedBy: 760,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    modules: 8,
    syllabus: {
      Beginner: ["Python basics", "data structures", "file I/O"],
      Intermediate: ["pandas dataframes", "data cleaning", "visualization"],
      Advanced: ["machine learning intro", "model evaluation", "project workflow"],
    },
    enrolled: 950,
  },
  {
    id: "c4",
    slug: "full-stack-java",
    title: "Full Stack Java",
    description:
      "Master backend development with Java and Spring Boot, then connect it to a modern frontend using REST APIs and state management.",
    overwiew:
      "This course is perfect for developers who want to build scalable enterprise applications using Java on the server and a modern frontend client.",
    duration: "22 hours",
    level: "Advanced",
    language: "Hindi",
    price: 149,
    ratings: 4.4,
    ratedBy: 540,
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    modules: 10,
    syllabus: {
      Beginner: ["Java fundamentals", "OOP principles"],
      Intermediate: ["Spring Boot", "REST API design"],
      Advanced: ["security", "microservices", "deployment"],
    },
    enrolled: 600,
  },
  {
    id: "c5",
    slug: "ux-ui-design",
    title: "UX/UI Design Fundamentals",
    description:
      "Learn the essential principles of user experience and interface design, including prototyping, visual design, and usability testing.",
    overwiew:
      "This course helps designers and product builders create engaging digital experiences using proven UX/UI methods and tools.",
    duration: "10 hours",
    level: "Beginner",
    language: "Tamil",
    price: 59,
    ratings: 4.8,
    ratedBy: 430,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    modules: 6,
    syllabus: {
      Beginner: ["design thinking", "wireframing", "color theory"],
      Intermediate: ["prototyping", "user research", "accessibility"],
      Advanced: ["design systems", "motion design", "portfolio strategy"],
    },
    enrolled: 500,
  },
];
