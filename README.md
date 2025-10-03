# Portfolio Project Detail Page System

## 🌟 Overview

This portfolio website now includes a comprehensive project detail page system that displays detailed information about each project based on its type (Web Development, Game Development, or Learning Projects).

## 📁 Project Structure

### Core Files
- `src/pages/ProjectPage.tsx` - Main project detail page component
- `src/data/projects.ts` - Project data and helper functions
- `src/App.tsx` - Updated with new routing

### Project Data Interface

```typescript
interface Project {
  id: string;                    // Unique identifier (used in URL)
  title: string;                 // Project title
  type: 'web' | 'game' | 'learning'; // Project category
  description: string;           // Short description
  role: string;                 // Your role in the project
  technologies: string[];        // Technologies used
  previewUrl?: string;          // Live preview URL (for web projects)
  fallbackImage?: string;       // Fallback image if preview unavailable
  screenshots?: string[];       // Game screenshots
  wireframes?: string[];        // Design wireframes/mockups
  conceptArt?: string[];        // Game concept art
  blueprints?: {                // Game technical diagrams
    title: string;
    url: string;
    description?: string;
  }[];
  sourceCodeUrl?: string;       // GitHub/repository link
  downloadUrl?: string;         // Game download link
  customEmbeds?: {              // Additional embedded resources
    title: string;
    url: string;
    description: string;
  }[];
}
```

## 🚀 Features

### Dynamic Sections Based on Project Type

#### Web Development Projects
- **Live Preview**: Embedded iframe for interactive preview
- **Wireframes**: Design mockups and wireframes
- **Source Code**: GitHub repository links
- **Technologies**: Badge display of used technologies

#### Game Development Projects
- **Screenshot Gallery**: Carousel of game screenshots
- **Concept Art**: Design artwork and concepts
- **Blueprints**: Technical diagrams and interactive blueprints
- **Download Section**: Direct game download links
- **Source Code**: Repository access

#### Learning Projects
- **Project Overview**: Visual representation
- **Custom Embeds**: Interactive notebooks, courses, etc.
- **Learning Highlights**: Key takeaways and focus areas

### Responsive Design
- Mobile-friendly layout
- Sticky header with project title
- Clean navigation between sections
- Optimized for all screen sizes

## 📝 Adding New Projects

### 1. Update Project Data

Add your project to `src/data/projects.ts`:

```typescript
{
  id: 'your-project-slug',           // URL-friendly identifier
  title: 'Your Project Title',
  type: 'web',                       // 'web', 'game', or 'learning'
  description: 'Brief description...',
  role: 'Solo Developer',
  technologies: ['React', 'TypeScript', 'Tailwind'],
  previewUrl: 'https://your-project.com',
  fallbackImage: 'https://your-image.jpg',
  wireframes: [
    'https://wireframe1.jpg',
    'https://wireframe2.jpg'
  ],
  // For game projects, add blueprints:
  blueprints: [
    {
      title: 'System Architecture',
      url: 'https://your-blueprint-url.com',
      description: 'Technical diagram description'
    }
  ],
  sourceCodeUrl: 'https://github.com/your-repo',
  // Add other fields as needed
}
```

### 2. Routing

Projects are automatically accessible at:
```
/project/your-project-slug
```

### 3. Navigation Integration

The Portfolio page (`/portfolio`) now includes:
- Direct links to project detail pages
- Filtering by project type
- Quick action buttons for live preview and source code

## 🎨 Customization

### Styling
- Uses Tailwind CSS for responsive design
- ShadCN UI components for consistent styling
- Customizable color schemes and layouts

### Adding New Project Types

1. Update the `Project` interface in `src/data/projects.ts`
2. Add conditional rendering in `ProjectPage.tsx`
3. Update the Portfolio page filtering

### Custom Embeds

For learning projects, you can embed:
- Jupyter notebooks
- CodePen demos
- YouTube videos
- Interactive tutorials

```typescript
customEmbeds: [
  {
    title: 'Interactive Demo',
    url: 'https://codepen.io/your-demo',
    description: 'Live coding demonstration'
  }
]
```

## 🔧 Development

### Running the Project

```bash
npm install
npm run dev
```

### Building for Production

```bash
npm run build
```

## 📱 Mobile Optimization

- Responsive grid layouts
- Touch-friendly navigation
- Optimized image loading
- Smooth scrolling behavior

## 🎯 Best Practices

### Project Data
- Use descriptive, URL-friendly IDs
- Provide high-quality images
- Include comprehensive technology lists
- Add meaningful descriptions

### Content Organization
- Group related projects by type
- Use consistent naming conventions
- Include learning highlights for educational value
- Add source code links when available

### Performance
- Optimize images for web
- Use appropriate image formats
- Implement lazy loading for galleries
- Minimize bundle size

## 🔗 Navigation

### From Portfolio Page
- Click "View Details" on any project card
- Use filter buttons to find specific project types
- Quick access to live previews and source code

### Direct URLs
- Navigate directly to `/project/project-id`
- Share direct links to specific projects
- Bookmark favorite projects

## 🚀 Future Enhancements

### Planned Features
- Project search functionality
- Advanced filtering options
- Project comparison tools
- Export project data
- Analytics integration

### Customization Options
- Theme switching
- Layout variations
- Custom animations
- Advanced image galleries

## 📞 Support

For questions or issues:
1. Check the project structure
2. Verify data format in `projects.ts`
3. Ensure all required fields are provided
4. Test routing with valid project IDs

---

**Happy coding! 🎉** 