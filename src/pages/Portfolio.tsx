import React, { useState } from 'react';
import { Link } from 'react-router';
import Layout from '../components/layout/layout';
import { Button } from '../components/ui/button';
import { Filter, ExternalLink, Github, ArrowRight } from 'lucide-react';
import { projects as allProjects, Project } from '../data/projects';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  // Categories relevant to a fresh developer's journey
  const categories = [
    { id: 'all', name: 'All Projects', count: allProjects.length },
    { id: 'web', name: 'Web Development', count: allProjects.filter(p => p.type === 'web').length },
    { id: 'game', name: 'Game Development', count: allProjects.filter(p => p.type === 'game').length },
    { id: 'learning', name: 'Learning Projects', count: allProjects.filter(p => p.type === 'learning').length }
  ];

  const filteredProjects = activeFilter === 'all'
    ? allProjects
    : allProjects.filter(project => project.type === activeFilter);

  return (
    <Layout pageType="portfolio">
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 text-reveal">
              My Project Portfolio
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-reveal">
              A collection of projects that showcase my learning journey in web development 
              and game development. Each project represents new skills learned and challenges overcome.
            </p>
          </div>
        </div>
      </section>
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="text-gray-700 font-medium">Filter by category:</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeFilter === category.id ? 'default' : 'outline'}
                onClick={() => setActiveFilter(category.id)}
                className="rounded-full"
                aria-pressed={activeFilter === category.id}
              >
                {category.name}
                <span className="ml-2 bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                  {category.count}
                </span>
              </Button>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 card-grid">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="card-item bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group border border-gray-100"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || project.fallbackImage}
                    alt={`${project.title} project screenshot`}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      project.type === 'web' ? 'bg-blue-600 text-white' :
                      project.type === 'game' ? 'bg-purple-600 text-white' :
                      'bg-green-600 text-white'
                    }`}>
                      {project.type === 'web' ? '🌐 Web' :
                        project.type === 'game' ? '🎮 Game' : '📚 Learning'}
                    </span>
                    {project.complexity && (
                      <span className="bg-white/90 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
                        {project.complexity}
                      </span>
                    )}
                  </div>
                  {project.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        ⭐ Featured
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-3">
                      {project.previewUrl && project.type === 'web' && (
                        <a
                          href={project.previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white rounded-full shadow-lg hover:scale-110 transition-transform"
                          aria-label={`View ${project.title} live demo`}
                        >
                          <ExternalLink className="h-5 w-5 text-gray-700" />
                        </a>
                      )}
                      {project.sourceCodeUrl && (
                        <a
                          href={project.sourceCodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white rounded-full shadow-lg hover:scale-110 transition-transform"
                          aria-label={`View ${project.title} source code`}
                        >
                          <Github className="h-5 w-5 text-gray-700" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  {project.learningFocus && (
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-4">
                      <p className="text-blue-800 text-xs font-medium">
                        💡 Learning Focus: {project.learningFocus}
                      </p>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded-md">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-3">
                      <Link
                        to={`/project/${project.id}`}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                      >
                        View Details
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                      {project.sourceCodeUrl && (
                        <a
                          href={project.sourceCodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-700 font-medium text-sm"
                        >
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">No projects found in this category.</p>
              <p className="text-gray-400">More projects coming soon as I continue learning!</p>
            </div>
          )}
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Continuous Learning
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Each project teaches me something new. I&apos;m always working on the next challenge 
            and expanding my skills in both web development and game development.
          </p>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8">
            <p className="text-gray-700 italic">
              &quot;The only way to do great work is to love what you do. And I absolutely love coding!&quot; 
              - Currently exploring advanced React patterns and diving deeper into Unity game development.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}