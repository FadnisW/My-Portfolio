import { Users, Award, Coffee, Clock } from 'lucide-react'

/**
 * Statistics section component
 * Displays achievements and metrics appropriate for a fresh developer
 * Focuses on learning progress, projects completed, and dedication
 * 
 * Content Guidelines:
 * - Keep numbers realistic for a fresh developer
 * - Emphasize learning journey and commitment
 * - Show progress and dedication rather than extensive experience
 */
export default function Stats() {
  // Statistics data tailored for a fresh developer's journey
  // Focuses on learning, growth, and small but meaningful achievements
  const stats = [
    {
      icon: Award,
      value: '10+',
      label: 'Projects Completed',
      description: 'Learning projects and applications built',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Coffee,
      value: '500+',
      label: 'Hours of Learning',
      description: 'Dedicated study and practice time',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Clock,
      value: '3+',
      label: 'Year Learning',
      description: 'Consistent growth in development',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      value: '10+',
      label: 'Technologies',
      description: 'Languages and frameworks explored',
      color: 'from-purple-500 to-violet-500'
    }
  ]

  // Achievement badges relevant to a fresh developer
  const achievements = [
    '📚 Continuous Learner',
    '💻 Code Every Day',
    '🎯 Goal Oriented',
    '🤝 Team Player',
    '🔍 Problem Solver',
    '🚀 Quick Learner'
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
      {/* Standard container with consistent spacing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section header with encouraging tone */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-reveal">
            My Learning Progress
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto text-reveal">
            These numbers represent my commitment to learning and growing as a developer. 
            Every line of code is a step forward in my journey!
          </p>
        </div>

        {/* Statistics grid - responsive layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 stats-section">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="text-center group"
              >
                {/* Stat card with hover effects */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 group-hover:transform group-hover:scale-105">
                  
                  {/* Icon with gradient background */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Statistical value with emphasis */}
                  <div className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform stat-number">
                    {stat.value}
                  </div>
                  
                  {/* Stat label */}
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {stat.label}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-blue-100 text-sm">
                    {stat.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Achievement badges section */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold text-white mb-6">
            My Developer Qualities
          </h3>
          <p className="text-blue-100 mb-8">
            What I bring to every project and learning opportunity
          </p>
        </div>

        {/* Achievement badges in flexible grid */}
        <div className="flex flex-wrap justify-center gap-4">
          {achievements.map((badge, index) => (
            <div
              key={badge}
              className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full text-white font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {badge}
            </div>
          ))}
        </div>

        {/* Motivational quote */}
        <div className="text-center mt-12">
          <blockquote className="text-lg text-blue-100 italic">
            "Every expert was once a beginner. Every pro was once an amateur. 
            Every icon was once an unknown." - Robin Sharma
          </blockquote>
        </div>
      </div>
    </section>
  )
}