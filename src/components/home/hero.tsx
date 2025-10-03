import { ArrowRight, Download, Github, Linkedin } from 'lucide-react'
import { Button } from '../ui/button'
import { Link } from 'react-router'

/**
 * Hero section component for the home page
 * Introduces the portfolio owner as a fresh developer with enthusiasm for learning
 * Features responsive design with consistent spacing and visual hierarchy
 * 
 * Content Guidelines:
 * - Keep tone enthusiastic but humble
 * - Emphasize learning journey and potential
 * - Highlight both web and game development interests
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Container with consistent max-width and padding used throughout portfolio */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        
        {/* Background decoration - subtle visual enhancement */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full blur-3xl opacity-20"></div>
        </div>

        {/* Two-column layout on large screens, single column on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content Column - Left side on desktop */}
          <div>
            {/* Introduction badge - friendly and approachable */}
            <div className="mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                👋 Hello, I'm a Budding Developer
              </span>
            </div>
            
            {/* Main heading - emphasizes learning and passion */}
            <h1 className="hero-title text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Building My
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                {" "}Coding Journey
              </span>
            </h1>
            
            {/* Description - honest about experience level while showing enthusiasm */}
            <p className="hero-subtitle text-lg text-gray-600 mb-8 leading-relaxed">
              I'm an enthusiastic Budding developer passionate about creating web applications 
              and game experiences. Currently building my skills in AngularJs, NextJs, and 
              exploring game development with Unity and Unreal Engine.
            </p>

            {/* Call-to-action buttons - encourage exploration of work */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link to="/portfolio">
                <Button size="lg" className="hero-cta w-full sm:w-auto">
                  View My Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              
              {/* Resume download - standard for portfolios */}
              <Button 
                variant="outline" 
                size="lg" 
                className="hero-cta w-full sm:w-auto" 
                onClick={() => {
                  // Redirect to MegaDrive link
                  window.open('https://mega.nz/file/your-mega-link-here', '_blank');
                }}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>

            {/* Social links - important for networking as a fresh developer */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Connect with me:</span>
              <div className="flex space-x-3">
                <a
                  href="https://github.com/FadnisW"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="linkedin.com/in/waqar-fadnis-8623bb264"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Image Column - Right side on desktop */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              {/* Animated background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
              
              {/* Profile image with consistent styling */}
              <img
                src="https://pub-cdn.sider.ai/u/U04XH6JN202/web-coder/686423ec235f86442e3ceccc/resource/20f1d7c5-7f97-4e46-8bc3-cf7d7421fa2a.jpg"
                alt="Young developer at computer"
                className="hero-image relative w-full h-96 object-cover rounded-full border-4 border-white shadow-2xl"
              />
            </div>

            {/* Floating elements - add personality and visual interest */}
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 animate-bounce">
              <span className="text-2xl" role="img" aria-label="Computer">💻</span>
            </div>
            <div className="absolute bottom-8 left-4 bg-white rounded-lg shadow-lg p-3 animate-bounce" style={{animationDelay: '0.5s'}}>
              <span className="text-2xl" role="img" aria-label="Learning">📚</span>
            </div>
            <div className="absolute top-1/2 left-0 bg-white rounded-lg shadow-lg p-3 animate-bounce" style={{animationDelay: '1s'}}>
              <span className="text-2xl" role="img" aria-label="Game">🎮</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}