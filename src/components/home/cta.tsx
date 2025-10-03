import { ArrowRight, Mail, MessageCircle } from 'lucide-react'
import { Button } from '../ui/button'
import { Link } from 'react-router'

/**
 * Call-to-action section component
 * Encourages visitors to connect and collaborate with a fresh developer
 * Emphasizes learning opportunities and growth potential
 * 
 * Tone Guidelines:
 * - Enthusiastic but humble
 * - Focus on collaboration and learning
 * - Highlight potential and eagerness to contribute
 */
export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background decoration for visual appeal */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-black/10"></div>
      </div>
      
      {/* Standard container with consistent spacing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          
          {/* Main heading - encouraging collaboration */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Let's Build Something
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              {" "}Amazing Together!
            </span>
          </h2>
          
          {/* Description emphasizing learning and collaboration */}
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            I'm always excited to collaborate on new projects, learn from experienced developers, 
            or contribute to interesting web and game development projects. Let's create something great!
          </p>

          {/* Primary action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg group">
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <a
              href="https://calendly.com/your-calendar"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 text-lg">
                <MessageCircle className="mr-2 h-5 w-5" />
                Schedule a Chat
              </Button>
            </a>
          </div>

          {/* Contact information cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            
            {/* Collaboration focus */}
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-3xl mb-3" role="img" aria-label="Collaboration">🤝</div>
                <h3 className="text-lg font-semibold text-white mb-2">Open to Collaboration</h3>
                <p className="text-gray-300 text-sm">Always eager to learn and contribute</p>
              </div>
            </div>
            
            {/* Learning enthusiasm */}
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-3xl mb-3" role="img" aria-label="Learning">📚</div>
                <h3 className="text-lg font-semibold text-white mb-2">Fast Learner</h3>
                <p className="text-gray-300 text-sm">Quick to adapt and grow with new challenges</p>
              </div>
            </div>
            
            {/* Fresh perspective */}
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-3xl mb-3" role="img" aria-label="Fresh Ideas">💡</div>
                <h3 className="text-lg font-semibold text-white mb-2">Fresh Perspective</h3>
                <p className="text-gray-300 text-sm">Bringing new ideas and enthusiasm</p>
              </div>
            </div>
          </div>

          {/* Additional contact methods for fresh developers */}
          <div className="mt-12 text-center">
            <p className="text-blue-200 mb-4">
              Prefer other ways to connect? Find me on:
            </p>
            <div className="flex justify-center space-x-6">
              <a 
                href="https://github.com/FadnisW" 
                className="text-blue-300 hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                GitHub
              </a>
              <a 
                href="linkedin.com/in/waqar-fadnis-8623bb264" 
                className="text-blue-300 hover:text-white transition-colors"
                aria-label="LinkedIn Profile"
              >
                LinkedIn
              </a>
              <a 
                href="mailto:fadnisw@gmail.com" 
                className="text-blue-300 hover:text-white transition-colors"
                aria-label="Email Contact"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}