// Blog data structure and content
// Centralized blog data for the blog page and detail pages

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Web Development' | 'Mobile Development' | 'Design' | 'Career Tips' | 'Personal' | 'Travel' | 'Technology' | 'Lifestyle';
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  featured: boolean;
  slug: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'building-scalable-react-applications',
    title: 'Building Scalable React Applications: Best Practices and Patterns',
    excerpt: 'Learn how to structure React applications for maintainability and performance as your team and codebase grows.',
    content: `
      <h2>Introduction</h2>
      <p>Building scalable React applications requires careful planning and adherence to best practices. As your application grows, maintaining code quality and performance becomes increasingly important.</p>
      
      <h2>Project Structure</h2>
      <p>A well-organized project structure is the foundation of any scalable application. Here's how I structure my React projects:</p>
      <ul>
        <li><strong>src/components/</strong> - Reusable UI components</li>
        <li><strong>src/pages/</strong> - Page-level components</li>
        <li><strong>src/hooks/</strong> - Custom React hooks</li>
        <li><strong>src/utils/</strong> - Utility functions</li>
        <li><strong>src/types/</strong> - TypeScript type definitions</li>
      </ul>
      
      <h2>Component Architecture</h2>
      <p>When building components, I follow these principles:</p>
      <ul>
        <li>Single Responsibility Principle</li>
        <li>Composition over Inheritance</li>
        <li>Props Interface Definition</li>
        <li>Error Boundaries</li>
      </ul>
      
      <h2>State Management</h2>
      <p>For state management, I prefer using React's built-in hooks for local state and Context API for global state. For complex applications, I consider Redux Toolkit or Zustand.</p>
      
      <h2>Performance Optimization</h2>
      <p>Key performance optimizations include:</p>
      <ul>
        <li>React.memo for component memoization</li>
        <li>useMemo and useCallback for expensive calculations</li>
        <li>Code splitting with React.lazy</li>
        <li>Virtual scrolling for large lists</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Building scalable React applications is an ongoing process. Start with a solid foundation and iterate based on your specific needs.</p>
    `,
    category: 'Web Development',
    author: 'John Doe',
    date: '2024-03-15',
    readTime: '8 min read',
    image: 'https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/ea9e2e93-45c8-4ffd-88ea-4d34b9e77862.jpg',
    tags: ['React', 'JavaScript', 'Architecture', 'Performance'],
    featured: true
  },
  {
    id: '2',
    slug: 'my-journey-to-japan',
    title: 'My Journey to Japan: A Month of Discovery and Growth',
    excerpt: 'Exploring the beautiful country of Japan, from the bustling streets of Tokyo to the serene temples of Kyoto.',
    content: `
      <h2>The Beginning of an Adventure</h2>
      <p>Last month, I embarked on what would become one of the most transformative experiences of my life - a month-long journey through Japan. From the moment I stepped off the plane at Narita Airport, I knew this trip would change my perspective on life, work, and culture.</p>
      
      <h2>Tokyo: The City That Never Sleeps</h2>
      <p>My first week was spent in Tokyo, a city that perfectly blends tradition with cutting-edge technology. Walking through Shibuya Crossing during rush hour was like being in a living, breathing organism. The energy was infectious.</p>
      
      <p>I spent hours exploring Akihabara, the electronics district, marveling at the latest gadgets and gaming culture. As a developer, seeing how technology is integrated into daily life in Japan was fascinating.</p>
      
      <h2>Kyoto: Where Tradition Meets Beauty</h2>
      <p>Kyoto was a complete contrast to Tokyo. The ancient temples, traditional gardens, and slower pace of life allowed me to reflect on my own journey. Visiting the Fushimi Inari Shrine at sunrise was a spiritual experience I'll never forget.</p>
      
      <h2>Lessons Learned</h2>
      <p>This trip taught me several valuable lessons:</p>
      <ul>
        <li><strong>Attention to Detail:</strong> Japanese craftsmanship and attention to detail in everything they do</li>
        <li><strong>Work-Life Balance:</strong> The importance of finding harmony between work and personal life</li>
        <li><strong>Cultural Appreciation:</strong> Understanding and respecting different cultures</li>
        <li><strong>Personal Growth:</strong> Stepping out of your comfort zone leads to incredible growth</li>
      </ul>
      
      <h2>Impact on My Work</h2>
      <p>Surprisingly, this trip had a profound impact on my approach to web development. The Japanese philosophy of "kaizen" (continuous improvement) and their attention to detail in design has influenced how I approach user experience and code quality.</p>
      
      <h2>Conclusion</h2>
      <p>Traveling to Japan was more than just a vacation - it was a journey of self-discovery and professional growth. I returned home with a renewed sense of purpose and a deeper appreciation for different cultures and perspectives.</p>
    `,
    category: 'Travel',
    author: 'John Doe',
    date: '2024-03-10',
    readTime: '12 min read',
    image: 'https://dummyimage.com/800x400/4f46e5/ffffff&text=Japan+Travel',
    tags: ['Travel', 'Japan', 'Culture', 'Personal Growth'],
    featured: true
  },
  {
    id: '3',
    slug: 'finding-balance-in-remote-work',
    title: 'Finding Balance in Remote Work: My Personal Experience',
    excerpt: 'How I learned to maintain work-life balance while working remotely and staying productive.',
    content: `
      <h2>The Remote Work Reality</h2>
      <p>When I first started working remotely, I thought it would be the perfect solution to work-life balance. No commute, flexible hours, and the ability to work from anywhere. However, I quickly learned that remote work comes with its own unique challenges.</p>
      
      <h2>The Challenges I Faced</h2>
      <p>Initially, I struggled with:</p>
      <ul>
        <li>Blurring boundaries between work and personal time</li>
        <li>Feeling isolated from colleagues</li>
        <li>Difficulty maintaining a consistent routine</li>
        <li>Overworking due to lack of physical separation</li>
      </ul>
      
      <h2>My Solution: Creating Structure</h2>
      <p>I developed a system that works for me:</p>
      
      <h3>1. Dedicated Workspace</h3>
      <p>I created a dedicated home office that I only use for work. This physical separation helps me mentally switch between work and personal time.</p>
      
      <h3>2. Strict Schedule</h3>
      <p>I maintain regular working hours (9 AM - 6 PM) and stick to them as much as possible. This helps me maintain a healthy work-life balance.</p>
      
      <h3>3. Regular Breaks</h3>
      <p>I take regular breaks throughout the day, including a proper lunch break away from my desk. This helps me stay focused and productive.</p>
      
      <h3>4. Social Connection</h3>
      <p>I make an effort to stay connected with colleagues through regular video calls and virtual coffee chats.</p>
      
      <h2>Tools That Help</h2>
      <p>I use several tools to maintain productivity and balance:</p>
      <ul>
        <li><strong>Pomodoro Timer:</strong> For focused work sessions</li>
        <li><strong>Time Tracking:</strong> To monitor my work hours</li>
        <li><strong>Task Management:</strong> To stay organized</li>
        <li><strong>Communication Tools:</strong> To stay connected with the team</li>
      </ul>
      
      <h2>Lessons Learned</h2>
      <p>Remote work has taught me the importance of:</p>
      <ul>
        <li>Self-discipline and time management</li>
        <li>Clear communication</li>
        <li>Setting boundaries</li>
        <li>Taking care of mental health</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Remote work can be incredibly rewarding when approached with the right mindset and tools. It's all about finding what works for you and being willing to adapt and improve continuously.</p>
    `,
    category: 'Personal',
    author: 'John Doe',
    date: '2024-03-05',
    readTime: '10 min read',
    image: 'https://dummyimage.com/800x400/10b981/ffffff&text=Remote+Work',
    tags: ['Remote Work', 'Work-Life Balance', 'Productivity', 'Personal'],
    featured: false
  },
  {
    id: '4',
    slug: 'my-fitness-journey',
    title: 'My Fitness Journey: How Exercise Transformed My Life',
    excerpt: 'How incorporating regular exercise into my routine improved not just my physical health, but also my mental well-being and work performance.',
    content: `
      <h2>The Wake-Up Call</h2>
      <p>Two years ago, I was your typical developer - spending 8-10 hours a day sitting at a desk, often skipping meals, and rarely exercising. My health was declining, and I knew something had to change.</p>
      
      <h2>Starting Small</h2>
      <p>I began with simple changes:</p>
      <ul>
        <li>30-minute walks every morning</li>
        <li>Basic stretching exercises</li>
        <li>Regular meal times</li>
        <li>Better sleep schedule</li>
      </ul>
      
      <h2>The Transformation</h2>
      <p>Over the next few months, I gradually increased my activity level:</p>
      
      <h3>Month 1-3: Building Habits</h3>
      <p>I focused on consistency rather than intensity. Even 15 minutes of exercise was better than nothing.</p>
      
      <h3>Month 4-6: Increasing Intensity</h3>
      <p>I started incorporating strength training and cardio workouts into my routine.</p>
      
      <h3>Month 7-12: Finding My Passion</h3>
      <p>I discovered that I really enjoy running and weightlifting. These became my primary forms of exercise.</p>
      
      <h2>Impact on My Work</h2>
      <p>The benefits extended far beyond physical health:</p>
      <ul>
        <li><strong>Better Focus:</strong> Exercise improved my concentration and mental clarity</li>
        <li><strong>Reduced Stress:</strong> Physical activity became my stress relief</li>
        <li><strong>More Energy:</strong> I had more energy throughout the day</li>
        <li><strong>Better Sleep:</strong> Regular exercise improved my sleep quality</li>
      </ul>
      
      <h2>My Current Routine</h2>
      <p>Today, my fitness routine includes:</p>
      <ul>
        <li><strong>Monday:</strong> Upper body strength training</li>
        <li><strong>Tuesday:</strong> 5K run</li>
        <li><strong>Wednesday:</strong> Lower body strength training</li>
        <li><strong>Thursday:</strong> Rest day with light stretching</li>
        <li><strong>Friday:</strong> Full body workout</li>
        <li><strong>Weekend:</strong> Long run or outdoor activities</li>
      </ul>
      
      <h2>Tips for Getting Started</h2>
      <p>If you're thinking about starting your fitness journey:</p>
      <ol>
        <li>Start small and be consistent</li>
        <li>Find activities you enjoy</li>
        <li>Set realistic goals</li>
        <li>Track your progress</li>
        <li>Don't be afraid to ask for help</li>
      </ol>
      
      <h2>Conclusion</h2>
      <p>Fitness has become an integral part of my life, not just for physical health, but for mental well-being and work performance. It's never too late to start, and the benefits are truly life-changing.</p>
    `,
    category: 'Lifestyle',
    author: 'John Doe',
    date: '2024-02-28',
    readTime: '12 min read',
    image: 'https://dummyimage.com/800x400/f59e0b/ffffff&text=Fitness+Journey',
    tags: ['Fitness', 'Health', 'Lifestyle', 'Personal Growth'],
    featured: false
  },
  {
    id: '5',
    slug: 'optimizing-web-performance',
    title: 'Optimizing Web Performance: A Complete Guide',
    excerpt: 'Comprehensive guide to making your web applications faster and more efficient.',
    content: `
      <h2>Why Performance Matters</h2>
      <p>Web performance is crucial for user experience, SEO, and business success. Users expect fast-loading websites, and search engines prioritize performance in their rankings.</p>
      
      <h2>Key Performance Metrics</h2>
      <p>Understanding these metrics is essential:</p>
      <ul>
        <li><strong>First Contentful Paint (FCP):</strong> When the first content appears</li>
        <li><strong>Largest Contentful Paint (LCP):</strong> When the main content loads</li>
        <li><strong>First Input Delay (FID):</strong> Time to interactive</li>
        <li><strong>Cumulative Layout Shift (CLS):</strong> Visual stability</li>
      </ul>
      
      <h2>Optimization Techniques</h2>
      
      <h3>1. Image Optimization</h3>
      <p>Images often account for the largest portion of page weight:</p>
      <ul>
        <li>Use modern formats (WebP, AVIF)</li>
        <li>Implement lazy loading</li>
        <li>Provide appropriate sizes</li>
        <li>Use CDNs for delivery</li>
      </ul>
      
      <h3>2. Code Splitting</h3>
      <p>Split your JavaScript bundles to load only what's needed:</p>
      <pre><code>// React.lazy for component-level splitting
const LazyComponent = React.lazy(() => import('./LazyComponent'));</code></pre>
      
      <h3>3. Caching Strategies</h3>
      <p>Implement effective caching:</p>
      <ul>
        <li>Browser caching</li>
        <li>Service worker caching</li>
        <li>CDN caching</li>
        <li>API response caching</li>
      </ul>
      
      <h3>4. Bundle Optimization</h3>
      <p>Reduce bundle sizes:</p>
      <ul>
        <li>Tree shaking</li>
        <li>Code minification</li>
        <li>Dead code elimination</li>
        <li>Dependency optimization</li>
      </ul>
      
      <h2>Tools and Monitoring</h2>
      <p>Essential tools for performance monitoring:</p>
      <ul>
        <li><strong>Lighthouse:</strong> Comprehensive performance audit</li>
        <li><strong>WebPageTest:</strong> Detailed performance analysis</li>
        <li><strong>Core Web Vitals:</strong> Google's performance metrics</li>
        <li><strong>Bundle Analyzer:</strong> Analyze bundle composition</li>
      </ul>
      
      <h2>Best Practices</h2>
      <ol>
        <li>Measure performance regularly</li>
        <li>Optimize for mobile first</li>
        <li>Use performance budgets</li>
        <li>Implement progressive enhancement</li>
        <li>Monitor real user metrics</li>
      </ol>
      
      <h2>Conclusion</h2>
      <p>Performance optimization is an ongoing process. Start with the basics, measure your improvements, and continuously iterate based on real user data.</p>
    `,
    category: 'Web Development',
    author: 'John Doe',
    date: '2024-02-20',
    readTime: '15 min read',
    image: 'https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/75a8408b-5b14-42e2-90d1-257268089a4c.jpg',
    tags: ['Performance', 'Optimization', 'Web', 'JavaScript'],
    featured: true
  },
  {
    id: '6',
    slug: 'learning-new-programming-languages',
    title: 'How I Learn New Programming Languages: My Approach',
    excerpt: 'My systematic approach to learning new programming languages and technologies effectively.',
    content: `
      <h2>My Learning Philosophy</h2>
      <p>Learning new programming languages is essential for staying relevant in the tech industry. Over the years, I've developed a systematic approach that works for me.</p>
      
      <h2>Step 1: Understanding the Why</h2>
      <p>Before diving into a new language, I ask myself:</p>
      <ul>
        <li>What problems does this language solve?</li>
        <li>What are its strengths and weaknesses?</li>
        <li>How does it fit into my current skill set?</li>
        <li>What projects can I build with it?</li>
      </ul>
      
      <h2>Step 2: Setting Up the Environment</h2>
      <p>I always start by setting up a proper development environment:</p>
      <ul>
        <li>Install the language and tools</li>
        <li>Configure my IDE/editor</li>
        <li>Set up version control</li>
        <li>Create a learning project structure</li>
      </ul>
      
      <h2>Step 3: The Learning Process</h2>
      
      <h3>Week 1: Fundamentals</h3>
      <p>I focus on basic syntax, data types, and control structures. I write simple programs to understand the language's core concepts.</p>
      
      <h3>Week 2: Intermediate Concepts</h3>
      <p>I explore more advanced features like functions, classes, error handling, and the standard library.</p>
      
      <h3>Week 3: Real Projects</h3>
      <p>I build small projects that solve real problems. This helps me understand practical usage and best practices.</p>
      
      <h3>Week 4: Advanced Topics</h3>
      <p>I dive into advanced features, frameworks, and ecosystem tools.</p>
      
      <h2>My Learning Resources</h2>
      <p>I use a combination of resources:</p>
      <ul>
        <li><strong>Official Documentation:</strong> Always my first stop</li>
        <li><strong>Online Courses:</strong> Structured learning paths</li>
        <li><strong>Books:</strong> Deep dive into concepts</li>
        <li><strong>Open Source Projects:</strong> Learn from real code</li>
        <li><strong>Community:</strong> Forums, Discord, Reddit</li>
      </ul>
      
      <h2>Practice Projects</h2>
      <p>I always build these types of projects when learning a new language:</p>
      <ol>
        <li><strong>Hello World:</strong> Basic setup and syntax</li>
        <li><strong>Calculator:</strong> Basic operations and user input</li>
        <li><strong>Todo App:</strong> Data structures and CRUD operations</li>
        <li><strong>API Client:</strong> HTTP requests and JSON handling</li>
        <li><strong>Web Scraper:</strong> File I/O and external libraries</li>
      </ol>
      
      <h2>Common Challenges and Solutions</h2>
      
      <h3>Challenge: Syntax Overwhelm</h3>
      <p><strong>Solution:</strong> Focus on one concept at a time and practice extensively.</p>
      
      <h3>Challenge: Paradigm Differences</h3>
      <p><strong>Solution:</strong> Understand the language's philosophy and design principles.</p>
      
      <h3>Challenge: Ecosystem Complexity</h3>
      <p><strong>Solution:</strong> Start with core language features before diving into frameworks.</p>
      
      <h2>Tips for Success</h2>
      <ul>
        <li>Be patient with yourself</li>
        <li>Practice coding every day</li>
        <li>Build projects, not just exercises</li>
        <li>Join communities and ask questions</li>
        <li>Teach others what you learn</li>
        <li>Review and refactor your code</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Learning new programming languages is a skill that improves with practice. The key is consistency, practical application, and a growth mindset.</p>
    `,
    category: 'Technology',
    author: 'John Doe',
    date: '2024-02-15',
    readTime: '9 min read',
    image: 'https://dummyimage.com/800x400/8b5cf6/ffffff&text=Learning+Languages',
    tags: ['Learning', 'Programming', 'Technology', 'Career Growth'],
    featured: false
  },
  {
    id: '7',
    slug: 'my-cooking-adventure',
    title: 'My Cooking Adventure: From Microwave Meals to Gourmet Chef',
    excerpt: 'How learning to cook transformed my relationship with food and became a creative outlet in my life.',
    content: `
      <h2>The Beginning: Microwave Dinners</h2>
      <p>Two years ago, my cooking skills were limited to heating up frozen meals in the microwave. I was spending a fortune on takeout and feeling unhealthy. Something had to change.</p>
      
      <h2>The First Steps</h2>
      <p>I started with simple recipes:</p>
      <ul>
        <li>Scrambled eggs (yes, I had to learn this!)</li>
        <li>Basic pasta dishes</li>
        <li>Simple salads</li>
        <li>Grilled cheese sandwiches</li>
      </ul>
      
      <h2>Discovering the Joy of Cooking</h2>
      <p>As I became more comfortable in the kitchen, I discovered that cooking is incredibly therapeutic. The process of chopping vegetables, measuring ingredients, and watching a dish come together is meditative.</p>
      
      <h2>My Favorite Recipes</h2>
      
      <h3>Breakfast: Shakshuka</h3>
      <p>A Middle Eastern dish of eggs poached in tomato sauce. It's become my go-to weekend breakfast.</p>
      
      <h3>Lunch: Buddha Bowl</h3>
      <p>A healthy, colorful bowl with quinoa, roasted vegetables, and tahini dressing.</p>
      
      <h3>Dinner: Thai Curry</h3>
      <p>I love making Thai green curry with coconut milk, vegetables, and tofu.</p>
      
      <h2>Kitchen Essentials</h2>
      <p>My must-have kitchen tools:</p>
      <ul>
        <li><strong>Chef's Knife:</strong> A good knife makes all the difference</li>
        <li><strong>Cast Iron Pan:</strong> Versatile and durable</li>
        <li><strong>Food Processor:</strong> For sauces and dips</li>
        <li><strong>Digital Scale:</strong> For precise measurements</li>
        <li><strong>Herb Garden:</strong> Fresh herbs elevate any dish</li>
      </ul>
      
      <h2>Learning Resources</h2>
      <p>I learned cooking from various sources:</p>
      <ul>
        <li><strong>YouTube Channels:</strong> Binging with Babish, Joshua Weissman</li>
        <li><strong>Cooking Apps:</strong> Tasty, Allrecipes</li>
        <li><strong>Cookbooks:</strong> "Salt, Fat, Acid, Heat" by Samin Nosrat</li>
        <li><strong>Cooking Classes:</strong> Local community college</li>
      </ul>
      
      <h2>The Social Aspect</h2>
      <p>Cooking has become a social activity. I love hosting dinner parties and cooking for friends and family. It's a way to show love and care for others.</p>
      
      <h2>Health Benefits</h2>
      <p>Cooking at home has improved my health:</p>
      <ul>
        <li>Better control over ingredients</li>
        <li>Reduced sodium and processed foods</li>
        <li>More vegetables in my diet</li>
        <li>Mindful eating habits</li>
      </ul>
      
      <h2>Creative Expression</h2>
      <p>Cooking has become a form of creative expression. I love experimenting with flavors, trying new cuisines, and putting my own spin on traditional recipes.</p>
      
      <h2>Tips for Beginners</h2>
      <ol>
        <li>Start with simple recipes</li>
        <li>Don't be afraid to make mistakes</li>
        <li>Invest in good quality tools</li>
        <li>Learn basic knife skills</li>
        <li>Practice mise en place (preparation)</li>
        <li>Taste as you cook</li>
      </ol>
      
      <h2>Conclusion</h2>
      <p>Cooking has become one of my favorite hobbies and a source of joy in my life. It's taught me patience, creativity, and the importance of taking care of myself and others.</p>
    `,
    category: 'Lifestyle',
    author: 'John Doe',
    date: '2024-02-10',
    readTime: '11 min read',
    image: 'https://dummyimage.com/800x400/ef4444/ffffff&text=Cooking+Adventure',
    tags: ['Cooking', 'Lifestyle', 'Health', 'Hobbies'],
    featured: false
  },
  {
    id: '8',
    slug: 'building-progressive-web-apps',
    title: 'Building Your First Progressive Web App',
    excerpt: 'Step-by-step guide to creating PWAs that work offline and provide native-like experiences.',
    content: `
      <h2>What is a Progressive Web App?</h2>
      <p>A Progressive Web App (PWA) is a web application that provides a native app-like experience. PWAs can work offline, be installed on devices, and provide push notifications.</p>
      
      <h2>Key Features of PWAs</h2>
      <ul>
        <li><strong>Offline Functionality:</strong> Work without internet connection</li>
        <li><strong>Installable:</strong> Can be added to home screen</li>
        <li><strong>Responsive:</strong> Work on all device sizes</li>
        <li><strong>Fast:</strong> Load quickly and respond to user interactions</li>
        <li><strong>Secure:</strong> Served over HTTPS</li>
      </ul>
      
      <h2>Building Your First PWA</h2>
      
      <h3>Step 1: Create the Web App</h3>
      <p>Start with a basic web application. For this example, I'll use React:</p>
      <pre><code>npx create-react-app my-pwa
cd my-pwa</code></pre>
      
      <h3>Step 2: Add a Web App Manifest</h3>
      <p>Create a manifest.json file in the public folder:</p>
      <pre><code>{
  "name": "My PWA",
  "short_name": "PWA",
  "description": "My first Progressive Web App",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "icons": [
    {
      "src": "icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}</code></pre>
      
      <h3>Step 3: Register a Service Worker</h3>
      <p>Service workers enable offline functionality:</p>
      <pre><code>// In your index.js
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}</code></pre>
      
      <h3>Step 4: Create the Service Worker</h3>
      <p>Create a sw.js file in the public folder:</p>
      <pre><code>const CACHE_NAME = 'my-pwa-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});</code></pre>
      
      <h2>Testing Your PWA</h2>
      <p>Use these tools to test your PWA:</p>
      <ul>
        <li><strong>Lighthouse:</strong> Audit PWA features</li>
        <li><strong>Chrome DevTools:</strong> Test service workers</li>
        <li><strong>PWA Builder:</strong> Generate app packages</li>
      </ul>
      
      <h2>Best Practices</h2>
      <ol>
        <li>Design for mobile first</li>
        <li>Implement proper caching strategies</li>
        <li>Provide offline fallbacks</li>
        <li>Use HTTPS in production</li>
        <li>Test on multiple devices</li>
      </ol>
      
      <h2>Conclusion</h2>
      <p>PWAs represent the future of web applications, combining the best of web and native apps. Start building your first PWA today!</p>
    `,
    category: 'Web Development',
    author: 'John Doe',
    date: '2024-02-05',
    readTime: '9 min read',
    image: 'https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/f887e3ea-e918-4eb3-9b00-828ab71d9049.jpg',
    tags: ['PWA', 'JavaScript', 'Service Workers', 'Web'],
    featured: false
  }
];

// Helper function to get blog post by slug
export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

// Helper function to get all blog posts by category
export const getBlogPostsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter(post => post.category === category);
};

// Helper function to get featured blog posts
export const getFeaturedBlogPosts = (): BlogPost[] => {
  return blogPosts.filter(post => post.featured);
};

// Helper function to get all categories with counts
export const getCategoriesWithCounts = () => {
  const categories = [
    { name: 'All', count: blogPosts.length },
    { name: 'Web Development', count: blogPosts.filter(p => p.category === 'Web Development').length },
    { name: 'Mobile Development', count: blogPosts.filter(p => p.category === 'Mobile Development').length },
    { name: 'Design', count: blogPosts.filter(p => p.category === 'Design').length },
    { name: 'Career Tips', count: blogPosts.filter(p => p.category === 'Career Tips').length },
    { name: 'Personal', count: blogPosts.filter(p => p.category === 'Personal').length },
    { name: 'Travel', count: blogPosts.filter(p => p.category === 'Travel').length },
    { name: 'Technology', count: blogPosts.filter(p => p.category === 'Technology').length },
    { name: 'Lifestyle', count: blogPosts.filter(p => p.category === 'Lifestyle').length }
  ];
  
  return categories;
}; 