import { Code2, Palette, Smartphone, Zap, CheckCircle, ArrowRight } from 'lucide-react'
import Layout from '../components/layout/layout'
import { Button } from '../components/ui/button'
import { Link } from 'react-router'

/**
 * Services page component
 * Showcases offered services with detailed descriptions and pricing
 */
export default function Services() {
  const services = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Full-stack web applications built with modern technologies like React, Node.js, and cloud services.',
      features: ['Responsive Design', 'SEO Optimization', 'Performance Optimization', 'Database Design', 'API Integration'],
      startingPrice: '₹40,000',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Cross-platform mobile applications for iOS and Android using React Native and Flutter.',
      features: ['Cross-Platform', 'Native Performance', 'Push Notifications', 'Offline Support', 'App Store Deployment'],
      startingPrice: '₹55,000',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'User-centered design solutions that combine aesthetics with functionality and usability.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Usability Testing'],
      startingPrice: '₹15,000',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Speed up your existing applications and improve user experience with technical optimizations.',
      features: ['Speed Optimization', 'SEO Improvements', 'Code Refactoring', 'Database Optimization', 'Monitoring Setup'],
      startingPrice: '₹10,000',
      color: 'from-orange-500 to-amber-500'
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We start by understanding your goals, requirements, and target audience to create a detailed project plan.'
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Creating wireframes and prototypes to visualize the solution before development begins.'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'Building your solution with clean, maintainable code and thorough testing throughout the process.'
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'Deploying your project and providing ongoing support to ensure everything runs smoothly.'
    }
  ]

  return (
    <Layout pageType="services">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 text-reveal">
              Services I Offer
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-reveal">
              From concept to deployment, I provide comprehensive digital solutions 
              that help businesses grow and succeed in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 card-grid">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  className="card-item bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group hover:-translate-y-2"
                >
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {service.title}
                    </h3>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Starting at</div>
                      <div className="text-2xl font-bold text-blue-600">
                        {service.startingPrice}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact">
                    <Button className="w-full group-hover:bg-blue-700 transition-colors">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              My Work Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A proven approach that ensures successful project delivery and client satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full text-xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="px-8">
                Start a Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8">
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
