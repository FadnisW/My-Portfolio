import { ReactNode, useEffect } from 'react'
import Header from './header'
import Footer from './footer'
import ThreeOverlay from '../animations/ThreeOverlay'
import FloatingParticles from '../animations/FloatingParticles'
import { initializePageAnimations, cleanupAnimations } from '../../lib/animations'

/**
 * Layout component that wraps all pages with consistent header and footer
 * Provides consistent spacing and structure across the entire portfolio
 * 
 * Usage: Wrap page components with this layout to maintain consistency
 * Future modifications: Add global providers, theme context, or loading states here
 */

interface LayoutProps {
  /** Child components to be rendered within the layout */
  children: ReactNode
  /** Optional custom CSS classes for the main content area */
  className?: string
  /** Page type for animations and overlay effects */
  pageType?: 'home' | 'about' | 'portfolio' | 'blog' | 'blogPost' | 'contact' | 'services' | 'projectPage'
}

export default function Layout({ children, className = '', pageType = 'home' }: LayoutProps) {
  useEffect(() => {
    // Initialize page animations
    initializePageAnimations(pageType);

    // Cleanup on unmount
    return () => {
      cleanupAnimations();
    };
  }, [pageType]);

  // Page-specific particle configurations
  const getParticleConfig = () => {
    switch (pageType) {
      case 'home':
        return { count: 30, color: '#4f46e5', size: 'medium' as const, speed: 'medium' as const };
      case 'portfolio':
        return { count: 25, color: '#10b981', size: 'small' as const, speed: 'fast' as const };
      case 'blog':
        return { count: 20, color: '#f59e0b', size: 'medium' as const, speed: 'slow' as const };
      case 'contact':
        return { count: 15, color: '#ef4444', size: 'large' as const, speed: 'medium' as const };
      case 'about':
        return { count: 35, color: '#06b6d4', size: 'small' as const, speed: 'slow' as const };
      case 'services':
        return { count: 28, color: '#8b5cf6', size: 'medium' as const, speed: 'fast' as const };
      default:
        return { count: 20, color: '#6b7280', size: 'medium' as const, speed: 'medium' as const };
    }
  };

  const particleConfig = getParticleConfig();

  return (
    <div className="min-h-screen flex flex-col bg-white relative overflow-hidden">
      {/* Three.js Overlay */}
      <ThreeOverlay pageType={pageType} />
      
      {/* Floating Particles */}
      <FloatingParticles {...particleConfig} />
      
      {/* Main Content */}
      <div className="relative z-10 flex flex-col flex-1">
        {/* Fixed header for navigation - stays consistent across all pages */}
        <Header />
        
        {/* Main content area with consistent spacing and responsive design */}
        <main className={`flex-1 page-content ${className}`}>
          {children}
        </main>
        
        {/* Footer with contact info and social links */}
        <Footer />
      </div>
    </div>
  )
}