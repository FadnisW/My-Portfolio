import React, { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Calendar, Clock, Tag, Share2, BookOpen, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Input } from '../components/ui/input';
import Layout from '../components/layout/layout';
import { getBlogPostBySlug, getBlogPostsByCategory } from '../data/blogs';
import { sendNewsletterSubscription } from '../lib/emailService';
import type { BlogPost } from '../data/blogs';
import type { NewsletterSubscription } from '../lib/emailService';

/**
 * Blog Post Detail Page Component
 * Displays the full content of a blog post
 */
export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscriptionStatus, setSubscriptionStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' })
  
  // Get blog post data
  const blogPost = slug ? getBlogPostBySlug(slug) : null;
  
  if (!blogPost) {
    return (
      <Layout pageType="blogPost">
        <div className="min-h-screen bg-background">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-foreground mb-4">Blog Post Not Found</h1>
              <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
              <Button asChild>
                <Link to="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blog
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Get related posts from the same category
  const relatedPosts = getBlogPostsByCategory(blogPost.category)
    .filter(post => post.id !== blogPost.id)
    .slice(0, 3);

  const handleNewsletterSubscription = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newsletterEmail.trim()) {
      setSubscriptionStatus({ 
        type: 'error', 
        message: 'Please enter a valid email address.' 
      })
      return
    }

    setIsSubscribing(true)
    setSubscriptionStatus({ type: null, message: '' })

    try {
      const subscription: NewsletterSubscription = {
        email: newsletterEmail.trim(),
      }

      const result = await sendNewsletterSubscription(subscription)
      
      if (result.success) {
        setSubscriptionStatus({ type: 'success', message: result.message })
        setNewsletterEmail('') // Clear the input
      } else {
        setSubscriptionStatus({ type: 'error', message: result.message })
      }
    } catch (error) {
      setSubscriptionStatus({ 
        type: 'error', 
        message: 'An unexpected error occurred. Please try again.' 
      })
    } finally {
      setIsSubscribing(false)
    }
  }

  return (
    <Layout pageType="blogPost">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blog
                </Link>
              </Button>
              <div>
                <h1 className="text-xl font-semibold text-foreground line-clamp-1">{blogPost.title}</h1>
                <p className="text-sm text-muted-foreground">{blogPost.category}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Hero Image */}
            <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden mb-8">
              <img
                src={blogPost.image}
                alt={blogPost.title}
                className="w-full h-full object-cover"
              />
              {blogPost.featured && (
                <div className="absolute top-4 left-4">
                  <Badge className="bg-blue-600 text-white">
                    Featured
                  </Badge>
                </div>
              )}
            </div>

            {/* Article Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {blogPost.title}
              </h1>
              
              <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(blogPost.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>{blogPost.readTime}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-4 w-4" />
                  <span>{blogPost.author}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {blogPost.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="flex items-center space-x-1">
                    <Tag className="h-3 w-3" />
                    <span>{tag}</span>
                  </Badge>
                ))}
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {blogPost.excerpt}
              </p>
            </div>

            <Separator className="my-8" />

            {/* Article Content */}
            <article className="prose prose-lg max-w-none">
              <div 
                dangerouslySetInnerHTML={{ __html: blogPost.content }}
                className="text-foreground"
              />
            </article>

            <Separator className="my-8" />

            {/* Author Info */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {blogPost.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{blogPost.author}</h3>
                    <p className="text-muted-foreground text-sm">
                      Full-stack developer passionate about creating meaningful digital experiences.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Category Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Category</h3>
                <Badge variant="outline" className="text-base px-4 py-2">
                  {blogPost.category}
                </Badge>
              </CardContent>
            </Card>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Related Posts</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((post) => (
                      <Link
                        key={post.id}
                        to={`/blog/${post.slug}`}
                        className="block group"
                      >
                        <div className="flex items-start space-x-3">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-16 h-16 object-cover rounded-md flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-foreground group-hover:text-blue-600 transition-colors line-clamp-2 text-sm">
                              {post.title}
                            </h4>
                            <p className="text-muted-foreground text-xs mt-1">
                              {new Date(post.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Newsletter Signup */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Stay Updated</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Get notified when I publish new articles about development, travel, and life.
                </p>
                <form onSubmit={handleNewsletterSubscription} className="space-y-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewsletterEmail(e.target.value)}
                    required
                  />
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={isSubscribing}
                  >
                    {isSubscribing ? 'Subscribing...' : 'Subscribe to Newsletter'}
                  </Button>
                  
                  {/* Subscription Status */}
                  {subscriptionStatus.type && (
                    <div className={`p-3 rounded-lg border text-sm ${
                      subscriptionStatus.type === 'success' 
                        ? 'bg-green-50 border-green-200 text-green-800' 
                        : 'bg-red-50 border-red-200 text-red-800'
                    }`}>
                      <div className="flex items-center space-x-2">
                        {subscriptionStatus.type === 'success' ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <AlertCircle className="h-4 w-4" />
                        )}
                        <span className="font-medium">{subscriptionStatus.message}</span>
                      </div>
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
} 