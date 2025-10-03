import { Download, Award, Users, Coffee, Calendar } from 'lucide-react'
import Layout from '../components/layout/layout'
import { Button } from '../components/ui/button'

/**
 * About page component
 * Tells the story of a fresh developer's journey into programming
 * Emphasizes learning, growth potential, and passion for both web and game development
 * 
 * Content Strategy:
 * - Be authentic about being new to the field
 * - Show enthusiasm and commitment to learning
 * - Highlight both web development and game development interests
 * - Demonstrate growth mindset and adaptability
 */
export default function About() {
  // Learning journey timeline for a fresh developer
  const learningJourney = [
    {
      period: '2022 - Present',
      role: 'Learning Full-Stack Development',
      company: 'Self-Study & Online Courses',
      description: 'Dedicated to mastering modern web development technologies and building practical projects to strengthen my skills.',
      achievements: ['Completed 10+ coding projects', 'Learned JavaScript fundamentals, React, & NextJS Frameworks, etc ', 'Started exploring Node.js and databases'],
      status: 'current'
    },
    {
      period: '2024 - Present',
      role: 'Game Development Exploration',
      company: 'Unreal Engine Learning & YouTube Tutorials',
      description: 'Began exploring game development as a creative outlet, learning Unreal Engine and C++ advanced programming fundamentals. Explored Unity for 2D Game Development.',
      achievements: ['Created first 3D platformer game', 'Learned Advanced concepts of C++ & C# programming for game development', 'Understood game machanics and systems', 'Explored game design principles', 'Achieved experience in Unreal Engine Blueprints'],
      status: 'current'
    },
    {
      period: '2021 - 2022',
      role: 'Introduction to Programming',
      company: 'Coding Bootcamp, institution coaching & Tutorials',
      description: 'Started my coding journey with C, and c++ for strong foundation, then moved to HTML, CSS, and JavaScript basics. Discovered my passion for creating interactive web experiences.',
      achievements: ['Built first interactive websites', 'Mastered responsive design principles', 'Completed coding bootcamp curriculum', 'Achived certification in web development and other programming technologies'],
      status: 'completed'
    }
  ]

  // Skills organized by proficiency level and category
  const skillCategories = [
    { 
      category: 'Web Development (Primary Focus)', 
      items: ['React (Funcdamentals & Hooks)', 'JavaScript (ES6+)', 'Database & Basic API Consumption', 'Responsive Web Design with Tailwind CSS', 'Git/GitHub', 'NextJS & ASP.NET Frameworks'],
      color: 'blue'
    },
    { 
      category: 'Game Development (Secondary Interest)', 
      items: ['Game Design Principles', 'C++ & C# for Game Dev', 'Game Mechanics & Systems', 'Unity (Basics & Projects)', '3D Game Development', 'Unreal Engine Blueprints'],
      color: 'purple'
    },
    { 
      category: 'Currently Learning', 
      items: ['Node.js', 'Authentication Basics (JWT or Firebase)', 'API Integration', 'TypeScript', 'Testing Basics'],
      color: 'green'
    },
    { 
      category: 'Soft Skills', 
      items: ['Analytical & Problem-Solving Skills', 'Quick & Independent Learning', 'Collaborative Teamwork', 'Effective Communication', 'Attention to Detail'],
      color: 'amber'
    }
  ]

  // Achievements appropriate for a fresh developer
  const achievements = [
    { 
      icon: Award, 
      title: 'Institution Certified', 
      description: 'Completed intensive web development program',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: Coffee, 
      title: '500+ Hours Learning', 
      description: 'Dedicated study and practice time',
      color: 'from-amber-500 to-orange-500'
    },
    { 
      icon: Calendar, 
      title: 'Daily Coding Habit', 
      description: 'Consistent practice and improvement',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      icon: Users, 
      title: 'First Game Published', 
      description: 'Created and shared my first Unity game',
      color: 'from-purple-500 to-violet-500'
    }
  ]

  return (
    <Layout pageType="about">
      {/* Hero Section with consistent container */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content Column */}
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 text-reveal">
                About My Journey
              </h1>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed text-reveal">
                I'm a passionate fresh developer who discovered the joy of coding through 
                building my first website. What started as curiosity has grown into a 
                genuine love for creating digital experiences.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed text-reveal">
                My primary focus is web development, where I'm building solid foundations 
                in React and JavaScript. I'm also exploring game development with Unreal Engine as a creative outlet and to understand interactive design.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed text-reveal">
                While I'm new to the field, I bring enthusiasm, dedication, and a growth 
                mindset to every project. I'm always eager to learn from experienced 
                developers and contribute to meaningful projects.
              </p>
              
              {/* Resume download button */}
              <Button 
                size="lg" 
                className="group button-reveal"
                onClick={() => {
                  // Redirect to MegaDrive link
                  window.open('https://mega.nz/file/your-mega-link-here', '_blank');
                }}
              >
                <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                Download Resume
              </Button>
            </div>
            
            {/* Image Column */}
            <div className="relative">
              <img
                src="https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/b6ca2771-a0cd-4740-a7e4-918f6acaf26b.jpg"
                alt="Learning web development"
                className="image-reveal w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              {/* Status indicator */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="font-medium text-gray-700">Ready to learn & contribute</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section with improved visual hierarchy */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-reveal">
              Skills & Technologies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto text-reveal">
              Building my knowledge in web development while exploring game development. 
              Each skill represents dedicated learning and practical application.
            </p>
          </div>

          {/* Skills grid with color-coded categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 card-grid">
            {skillCategories.map((skillGroup) => (
              <div
                key={skillGroup.category}
                className={`card-item bg-gradient-to-br ${
                  skillGroup.color === 'blue' ? 'from-blue-50 to-blue-100' :
                  skillGroup.color === 'purple' ? 'from-purple-50 to-purple-100' :
                  skillGroup.color === 'green' ? 'from-green-50 to-green-100' :
                  'from-amber-50 to-amber-100'
                } rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-105`}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  {skillGroup.category}
                  {skillGroup.color === 'blue' && <span className="ml-2 text-blue-600">🎯</span>}
                  {skillGroup.color === 'purple' && <span className="ml-2 text-purple-600">🎮</span>}
                  {skillGroup.color === 'green' && <span className="ml-2 text-green-600">📚</span>}
                  {skillGroup.color === 'amber' && <span className="ml-2 text-amber-600">💪</span>}
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {skillGroup.items.map((skill) => (
                    <div
                      key={skill}
                      className="bg-white px-3 py-2 rounded-lg text-sm text-gray-700 shadow-sm border border-gray-100"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Journey Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              My Learning Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every step has been an exciting discovery. Here's how my passion for 
              development has evolved over time.
            </p>
          </div>

          {/* Timeline of learning journey */}
          <div className="space-y-8">
            {learningJourney.map((phase, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 ${
                  phase.status === 'current' ? 'ring-2 ring-blue-500 ring-offset-2' : ''
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Timeline indicator */}
                  <div className="lg:col-span-1">
                    <div className={`${
                      phase.status === 'current' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700'
                    } rounded-lg p-4 text-center`}>
                      <div className="font-semibold text-sm mb-1">
                        {phase.period}
                      </div>
                      <div className="text-xs opacity-75">
                        {phase.status === 'current' ? 'In Progress' : 'Completed'}
                      </div>
                      {phase.status === 'current' && (
                        <div className="mt-2">
                          <div className="w-2 h-2 bg-white rounded-full mx-auto animate-pulse"></div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="lg:col-span-3">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {phase.role}
                      </h3>
                      <p className="text-blue-600 font-medium">{phase.company}</p>
                    </div>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {phase.description}
                    </p>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Key Accomplishments:</h4>
                      <ul className="space-y-1">
                        {phase.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-gray-700 text-sm">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Early Achievements
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Small milestones that mark the beginning of an exciting journey in development.
            </p>
          </div>

          {/* Achievements grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <div
                  key={index}
                  className="text-center group"
                >
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-full text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{achievement.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Future Goals Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Looking Forward
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            I'm excited about the journey ahead and the opportunities to grow as a developer.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="text-lg font-semibold text-white mb-2">Short-term Goals</h3>
              <p className="text-blue-100 text-sm">Master React, learn Node.js, build full-stack applications</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="text-lg font-semibold text-white mb-2">Career Aspiration</h3>
              <p className="text-blue-100 text-sm">Junior Full-Stack Developer role at an innovative company</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-3xl mb-3">🎮</div>
              <h3 className="text-lg font-semibold text-white mb-2">Side Projects</h3>
              <p className="text-blue-100 text-sm">Develop indie games and contribute to open source</p>
            </div>
          </div>
          
          <blockquote className="text-lg text-blue-100 italic">
            "The journey of a thousand miles begins with one step. I'm excited to take each step 
            in this amazing world of development!" 
          </blockquote>
        </div>
      </section>
    </Layout>
  )
}