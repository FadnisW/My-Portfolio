// Centralized project data for homepage and portfolio modal dialogs
// Add new projects here following this structure

export interface Project {
  id: string;
  title: string;
  type: 'web' | 'game' | 'learning';
  description: string;
  role: string;
  technologies: string[];
  previewUrl?: string;
  fallbackImage?: string;
  screenshots?: string[];
  wireframes?: string[];
  conceptArt?: string[];
  blueprints?: {
    title: string;
    url: string;
    description?: string;
  }[];
  sourceCodeUrl?: string;
  downloadUrl?: string;
  customEmbeds?: {
    title: string;
    url: string;
    description: string;
  }[];
  // Legacy fields for backward compatibility
  category?: 'web' | 'game' | 'learning';
  detailedDescription?: string;
  image?: string;
  keyFeatures?: string[];
  previewType?: 'web' | 'game';
  previewImages?: string[];
  githubUrl?: string;
  playUrl?: string;
  learningHighlight?: string;
  learningFocus?: string;
  complexity?: string;
  featured?: boolean;
  shortDescription?: string;
  sourceUrl?: string;
  liveUrl?: string;
  coverImage?: string;
  timeline?: string;
  teamSize?: string;
  learnings?: string[];
  previewImage?: string;
}

export const projects: Project[] = [
  {
    id: 'personal-task-manager',
    title: 'Personal Task Manager',
    type: 'web',
    description: 'A simple web app to manage daily tasks built with HTML, CSS, and vanilla JavaScript. Features local storage and responsive design. My first JavaScript project!',
    detailedDescription: 'This project was my introduction to web development. I learned how to manipulate the DOM, use local storage for persistence, and create a responsive layout. The app allows users to add, edit, and delete tasks, and stores them in the browser.',
    image: 'https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/efbafbf8-88c1-403a-8427-f36d777ac492.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
    keyFeatures: ['Add/Edit/Delete Tasks', 'Local Storage', 'Responsive Design'],
    role: 'Solo Developer',
    previewUrl: 'https://example.com',
    fallbackImage: 'https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/efbafbf8-88c1-403a-8427-f36d777ac492.jpg',
    wireframes: [
      'https://dummyimage.com/600x400/cccccc/000000&text=Wireframe+1',
      'https://dummyimage.com/600x400/cccccc/000000&text=Wireframe+2'
    ],
    sourceCodeUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    learningHighlight: 'Learned DOM manipulation and local storage',
    learningFocus: 'JavaScript fundamentals',
    complexity: 'Beginner',
    featured: true
  },
  {
    id: '2d-platformer-game',
    title: '2D Platformer Game',
    type: 'game',
    description: 'A basic 2D platformer created in Unity following online tutorials. Features player movement, simple enemies, and collectible items. First dive into game development!',
    detailedDescription: 'My first game development project using Unity and C#. I implemented player movement, basic AI for enemies, collectibles, and level design. This project helped me understand game loops, physics, and animation.',
    image: 'https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/99d80e3a-5112-4fcd-85c5-54412643184f.jpg',
    technologies: ['Unity', 'C#', 'Game Physics', 'Sprite Animation'],
    keyFeatures: ['Player Movement', 'Enemy AI', 'Collectibles', 'Level Design'],
    role: 'Solo Developer',
    screenshots: [
      'https://dummyimage.com/600x400/000/fff&text=Game+Screenshot+1',
      'https://dummyimage.com/600x400/000/fff&text=Game+Screenshot+2',
      'https://dummyimage.com/600x400/000/fff&text=Game+Screenshot+3'
    ],
    conceptArt: [
      'https://dummyimage.com/600x400/cccccc/000000&text=Concept+Art+1',
      'https://dummyimage.com/600x400/cccccc/000000&text=Concept+Art+2'
    ],
    blueprints: [
      {
        title: 'Level Design Blueprint',
        url: 'https://dummyimage.com/800x600/4f46e5/ffffff&text=Level+Design+Blueprint',
        description: 'Interactive level design diagram showing platform layouts and enemy placement'
      },
      {
        title: 'Player Movement System',
        url: 'https://dummyimage.com/800x600/10b981/ffffff&text=Player+Movement+System',
        description: 'Technical diagram of player movement mechanics and physics implementation'
      },
      {
        title: 'Game State Machine',
        url: 'https://dummyimage.com/800x600/f59e0b/ffffff&text=Game+State+Machine',
        description: 'Flowchart showing game states, transitions, and UI management'
      }
    ],
    sourceCodeUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    downloadUrl: 'https://mega.nz/game-download-link',
    learningHighlight: 'Introduction to Unity and C# scripting',
    learningFocus: 'Game physics and OOP',
    complexity: 'Beginner',
    featured: true
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    type: 'web',
    description: 'A responsive weather application using a weather API. Built with React to practice component-based development and API integration.',
    detailedDescription: 'A React-based weather dashboard that fetches real-time weather data from an API. I learned about API integration, async/await, and responsive UI design.',
    image: 'https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/0a9a5ed9-6d53-4c29-bac4-78d0bd359b00.jpg',
    technologies: ['React', 'API Integration', 'CSS3', 'Responsive Design'],
    keyFeatures: ['Current Weather', '5-Day Forecast', 'Location Search'],
    role: 'Solo Developer',
    previewUrl: 'https://example.com',
    fallbackImage: 'https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/0a9a5ed9-6d53-4c29-bac4-78d0bd359b00.jpg',
    wireframes: [
      'https://dummyimage.com/600x400/cccccc/000000&text=Weather+Wireframe'
    ],
    sourceCodeUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    learningHighlight: 'First React project with API calls',
    learningFocus: 'API integration and async JavaScript',
    complexity: 'Intermediate',
    featured: true
  },
  {
    id: 'machine-learning-course',
    title: 'Machine Learning Fundamentals',
    type: 'learning',
    description: 'A comprehensive study of machine learning algorithms and their applications. Includes hands-on projects with Python and popular ML libraries.',
    detailedDescription: 'This learning project involved studying various machine learning algorithms, implementing them from scratch, and working with real datasets. I learned about supervised and unsupervised learning, neural networks, and model evaluation.',
    image: 'https://dummyimage.com/600x400/4f46e5/ffffff&text=ML+Project',
    technologies: ['Python', 'Scikit-learn', 'TensorFlow', 'Pandas', 'NumPy'],
    keyFeatures: ['Linear Regression', 'Classification', 'Neural Networks', 'Data Preprocessing'],
    role: 'Student',
    fallbackImage: 'https://dummyimage.com/600x400/4f46e5/ffffff&text=ML+Project',
    wireframes: [
      'https://dummyimage.com/600x400/cccccc/000000&text=ML+Workflow+Diagram',
      'https://dummyimage.com/600x400/cccccc/000000&text=Algorithm+Comparison'
    ],
    sourceCodeUrl: 'https://github.com',
    customEmbeds: [
      {
        title: 'Jupyter Notebook Demo',
        url: 'https://example.com/notebook',
        description: 'Interactive notebook showing the ML workflow'
      },
      {
        title: 'Kaggle Competition',
        url: 'https://kaggle.com/competition',
        description: 'Real-world dataset analysis and prediction'
      }
    ],
    learningHighlight: 'Mastered core ML algorithms and Python libraries',
    learningFocus: 'Statistical learning and data science',
    complexity: 'Advanced',
    featured: true
  }
]

// Helper function to get project by ID
export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

// Helper function to get all projects by type
export const getProjectsByType = (type: 'web' | 'game' | 'learning'): Project[] => {
  return projects.filter(project => project.type === type);
};
