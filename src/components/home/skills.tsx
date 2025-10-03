import { Code2, Palette, Smartphone, Database, Gamepad2, Zap } from 'lucide-react'

/**
 * Skills section component showcasing technical abilities
 * Designed for a fresh developer with honest skill levels and learning focus
 * Features web development as primary, game development as secondary emphasis
 * 
 * Customization Notes:
 * - Update skill levels as you progress in your career
 * - Add new technologies as you learn them
 * - Maintain honest proficiency percentages
 */
export default function Skills() {
  // Skills data with focus on current learning and interests
  // Primary: Web Development, Secondary: Game Development, Tertiary: Other interests
  const skills = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description: 'HTML, CSS, JavaScript, ReactJs',
      color: 'from-blue-500 to-cyan-500',
      priority: 'primary'
    },
    {
      icon: Database,
      title: 'Backend Basics',
      description: 'Node.js fundamentals, API concepts',
      color: 'from-green-500 to-emerald-500',
      priority: 'primary'
    },
    {
      icon: Gamepad2,
      title: 'Game Development',
      description: 'Unreal Engine, Unity Engine exploration ',
      color: 'from-purple-500 to-violet-500',
      priority: 'secondary'
    },
    {
      icon: Palette,
      title: 'UI/UX Interest',
      description: 'Design principles, Figma basics',
      color: 'from-pink-500 to-rose-500',
      priority: 'tertiary'
    },
    {
      icon: Smartphone,
      title: 'Mobile Learning',
      description: 'Exploring React Native concepts',
      color: 'from-orange-500 to-amber-500',
      priority: 'tertiary'
    },
    {
      icon: Zap,
      title: 'Problem Solving',
      description: 'Algorithms, debugging, optimization',
      color: 'from-indigo-500 to-blue-500',
      priority: 'primary'
    }
  ]

  // Skill proficiency levels - honest assessment for a fresh developer
  const proficiencyData = [
    { skill: 'JavaScript', level: 60, category: 'Web Development' },
    { skill: 'React', level: 55, category: 'Web Development' },
    { skill: 'Node.js', level: 50, category: 'Backend' },
    { skill: 'NextJs', level: 60, category: 'Framework' },
    { skill: 'C++', level: 65, category: 'Programming Language' },
    { skill: 'Git/GitHub', level: 55, category: 'Tools' },
    { skill: 'Tailwind CSS', level: 65, category: 'Framework' },
    { skill: 'ASP.NET', level: 70, category: 'Framework' },
    { skill: 'Express.js', level: 50, category: 'Backend' },
    { skill: 'RESTful APIs', level: 50, category: 'Web Development' }, 
    { skill: 'Python', level: 55, category: 'Programming Language' },     
    { skill: 'Java', level: 50, category: 'Programming Language' },
    { skill: 'C#', level: 60, category: 'Programming Language' },
    { skill: 'Full-Stack Development', level: 70, category: 'Web Development' },
    { skill: 'Game Development', level: 50, category: 'Hobbies' }
  ]

  return (
    <section className="py-20 bg-gray-50">
      {/* Standard container with consistent spacing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section header with encouraging tone for fresh developers */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-reveal">
            My Learning Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-reveal">
            Currently further consolidating my foundation in web development while exploring 
            the exciting world of game development. Every day brings new learning opportunities!
          </p>
        </div>

        {/* Skills grid - responsive layout for all screen sizes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 card-grid">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <div
                key={skill.title}
                className={`card-item bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group ${
                  skill.priority === 'primary' ? 'ring-2 ring-blue-100' : 
                  skill.priority === 'secondary' ? 'ring-2 ring-purple-100' : ''
                }`}
              >
                {/* Icon with gradient background and hover animation */}
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${skill.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                
                {/* Skill title with priority indicator */}
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {skill.title}
                  </h3>
                  {skill.priority === 'primary' && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Primary</span>
                  )}
                  {skill.priority === 'secondary' && (
                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Interest</span>
                  )}
                </div>
                
                {/* Skill description */}
                <p className="text-gray-600">
                  {skill.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Skills proficiency section - honest self-assessment */}
        <div className="bg-white rounded-xl p-8 shadow-sm">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Current Skill Levels
          </h3>
          <p className="text-center text-gray-600 mb-8">
            Honest self-assessment of my current abilities - always growing and improving!
          </p>
          
          {/* Skills progress bars in responsive grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {proficiencyData.map((item) => (
              <div key={item.skill} className="space-y-2">
                {/* Skill name and percentage */}
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{item.skill}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{item.category}</span>
                    <span className="text-sm text-gray-500">{item.level}%</span>
                  </div>
                </div>
                
                {/* Progress bar with animated fill */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Learning commitment statement */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 italic">
              "The best time to plant a tree was 20 years ago. The second best time is now." - Continuously learning and growing!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}