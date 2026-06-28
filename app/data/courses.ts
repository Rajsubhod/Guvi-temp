export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Instructor {
  name: string;
  bio: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  instructor: Instructor;
  duration: string;
  level: CourseLevel;
  price: string;
  image: string;
  syllabus: string[];
}

export const courses: Course[] = [
  {
    id: 'c1',
    slug: 'react-basics',
    title: 'React for Beginners',
    description: 'Learn the fundamentals of React, components, props, and state.',
    instructor: { name: 'Aisha Khan', bio: 'Frontend engineer and instructor.' },
    duration: '6h 30m',
    level: 'Beginner',
    price: '$39',
    image: 'https://via.placeholder.com/800x450?text=React+for+Beginners',
    syllabus: [
      'Introduction to React',
      'JSX and Rendering',
      'Components and Props',
      'State and Lifecycle',
      'Basic Hooks'
    ]
  },
  {
    id: 'c2',
    slug: 'typescript-fundamentals',
    title: 'TypeScript Fundamentals',
    description: 'Get comfortable with TypeScript types, interfaces, and generics.',
    instructor: { name: 'Diego Martinez', bio: 'Full-stack developer and TS enthusiast.' },
    duration: '5h',
    level: 'Intermediate',
    price: '$49',
    image: 'https://via.placeholder.com/800x450?text=TypeScript+Fundamentals',
    syllabus: [
      'Type system basics',
      'Interfaces and Types',
      'Generics',
      'Advanced types',
      'Tooling and config'
    ]
  },
  {
    id: 'c3',
    slug: 'node-advanced',
    title: 'Advanced Node.js',
    description: 'Build scalable servers and learn advanced Node.js patterns.',
    instructor: { name: 'Priya Patel', bio: 'Backend engineer and architect.' },
    duration: '8h',
    level: 'Advanced',
    price: '$79',
    image: 'https://via.placeholder.com/800x450?text=Advanced+Node.js',
    syllabus: [
      'Streams and buffers',
      'Performance tuning',
      'Clustering and scaling',
      'Testing and monitoring'
    ]
  },
  {
    id: 'c4',
    slug: 'css-layouts',
    title: 'Modern CSS Layouts',
    description: 'Master Flexbox, Grid and responsive design techniques.',
    instructor: { name: 'Lina Gomez', bio: 'UI engineer and designer.' },
    duration: '3h 45m',
    level: 'Beginner',
    price: 'Free',
    image: 'https://via.placeholder.com/800x450?text=Modern+CSS+Layouts',
    syllabus: [
      'Flexbox fundamentals',
      'CSS Grid basics',
      'Responsive patterns',
      'Practical examples'
    ]
  },
  {
    id: 'c5',
    slug: 'testing-react',
    title: 'Testing React Applications',
    description: 'Write reliable tests for React with Jest and testing-library.',
    instructor: { name: 'Samir Roy', bio: 'QA engineer and developer.' },
    duration: '4h 20m',
    level: 'Intermediate',
    price: '$59',
    image: 'https://via.placeholder.com/800x450?text=Testing+React',
    syllabus: [
      'Unit testing with Jest',
      'Testing components',
      'Mocking and integration tests',
      'CI testing'
    ]
  },
  {
    id: 'c6',
    slug: 'fullstack-project',
    title: 'Fullstack Project: Build a SaaS',
    description: 'Apply everything by building and deploying a fullstack SaaS app.',
    instructor: { name: 'Elena Rossi', bio: 'Startup CTO and mentor.' },
    duration: '12h',
    level: 'Advanced',
    price: '$129',
    image: 'https://via.placeholder.com/800x450?text=Fullstack+Project',
    syllabus: [
      'Project planning',
      'Frontend implementation',
      'Backend and APIs',
      'Deployment and scaling'
    ]
  }
];

