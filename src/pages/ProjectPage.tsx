import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Download, Github, Play, Image as ImageIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../components/ui/carousel';
import Layout from '../components/layout/layout';
import { getProjectById } from '../data/projects';
import type { Project } from '../data/projects';

/**
 * Project Detail Page Component
 * Displays comprehensive project information with dynamic sections based on project type
 */
export default function ProjectPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Get project data
  const project = projectId ? getProjectById(projectId) : null;
  
  if (!project) {
    return (
      <Layout pageType="projectPage">
        <div className="min-h-screen bg-background">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-foreground mb-4 project-title">Project Not Found</h1>
              <p className="text-muted-foreground mb-8 text-reveal">The project you're looking for doesn't exist.</p>
              <Button asChild className="button-reveal">
                <Link to="/portfolio">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Portfolio
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout pageType="projectPage">
      <div className="min-h-screen bg-background">
        {/* Sticky Header */}
        <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/portfolio">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Link>
                </Button>
                <div>
                  <h1 className="text-xl font-semibold project-title">{project.title}</h1>
                  <p className="text-sm text-muted-foreground project-meta">{project.shortDescription}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {project.sourceUrl && (
                  <Button size="sm" variant="outline" asChild>
                    <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Source
                    </a>
                  </Button>
                )}
                {project.liveUrl && (
                  <Button size="sm" variant="outline" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Hero Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="rounded-lg overflow-hidden mb-4 project-hero-image">
                <img 
                  src={project.coverImage} 
                  alt={project.title} 
                  className="w-full h-auto object-cover"
                />
              </div>
              <h1 className="text-3xl font-bold mb-2 project-title">{project.title}</h1>
              <p className="text-muted-foreground mb-4 project-meta">{project.shortDescription}</p>
            </div>

            <div className="space-y-4 project-sidebar">
              {/* Technologies Used */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Technologies Used</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <Badge key={index} variant="secondary">{tech}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Role and Details */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Role & Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Role:</span>
                    <span className="font-medium">{project.role || 'Lead Developer'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Timeline:</span>
                    <span className="font-medium">{project.timeline || '3 months'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Team Size:</span>
                    <span className="font-medium">{project.teamSize || 'Solo Project'}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Project Type */}
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Project Type:</span>
                <Badge variant="outline" className="capitalize">
                  {project.type} Development
                </Badge>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {project.sourceUrl && (
                    <Button variant="outline" className="w-full justify-start button-reveal" asChild>
                      <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        View Source Code
                      </a>
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button variant="outline" className="w-full justify-start button-reveal" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Preview
                      </a>
                    </Button>
                  )}
                  {project.downloadUrl && (
                    <Button variant="outline" className="w-full justify-start button-reveal" asChild>
                      <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer">
                        <Download className="mr-2 h-4 w-4" />
                        Download Project
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Learning Highlights */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Learning Highlights</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-reveal">
                    {project.learnings ? (
                      project.learnings.map((learning, index) => (
                        <li key={index}>{learning}</li>
                      ))
                    ) : (
                      <>
                        <li>Implemented responsive design principles</li>
                        <li>Optimized performance for mobile devices</li>
                        <li>Integrated third-party APIs seamlessly</li>
                      </>
                    )}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 project-content">
            <div className="md:col-span-2 space-y-8">
              {/* Overview */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-reveal">Project Overview</h2>
                <div className="prose max-w-none text-reveal">
                  <p>{project.description || 'Detailed project description will appear here.'}</p>
                </div>
              </section>

              {/* Preview Section */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-reveal">Preview</h2>
                
                {/* Web Project Preview */}
                {project.type === 'web' && (
                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted p-2 flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="flex-1 text-center text-xs text-muted-foreground">
                        {project.liveUrl || 'example.com'}
                      </div>
                    </div>
                    <div className="aspect-video bg-background">
                      {project.previewImage ? (
                        <img 
                          src={project.previewImage} 
                          alt={`${project.title} preview`} 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          Preview image not available
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Game Project Preview */}
                {project.type === 'game' && (
                  <div className="space-y-4">
                    <div className="rounded-lg overflow-hidden">
                      {project.previewImage ? (
                        <img 
                          src={project.previewImage} 
                          alt={`${project.title} preview`} 
                          className="w-full h-auto"
                        />
                      ) : (
                        <div className="aspect-video bg-muted flex items-center justify-center text-muted-foreground">
                          Game preview image not available
                        </div>
                      )}
                    </div>
                    <div className="flex justify-center">
                      {project.downloadUrl && (
                        <Button className="button-reveal" asChild>
                          <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer">
                            <Play className="mr-2 h-4 w-4" />
                            Play Now
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                )}

                {/* Learning Project Preview */}
                {project.type === 'learning' && (
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <ImageIcon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Learning Project</h3>
                          <p className="text-sm text-muted-foreground">Focused on skill development</p>
                        </div>
                      </div>
                      <div className="prose max-w-none text-sm text-reveal">
                        <p>This project was created as part of a learning journey to master new technologies and concepts.</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </section>

              {/* Design & Visual Assets */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-reveal">Design & Visual Assets</h2>
                <Tabs defaultValue="screenshots">
                  <TabsList className="mb-4">
                    <TabsTrigger value="wireframes">Wireframes</TabsTrigger>
                    <TabsTrigger value="concept-art">Concept Art</TabsTrigger>
                    <TabsTrigger value="screenshots">Screenshots</TabsTrigger>
                    <TabsTrigger value="blueprints">Blueprints</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="wireframes" className="space-y-4">
                    {project.wireframes && project.wireframes.length > 0 ? (
                      <Carousel>
                        <CarouselContent>
                          {project.wireframes.map((image, index) => (
                            <CarouselItem key={index} className="md:basis-1/2">
                              <div className="p-1">
                                <div className="rounded-lg overflow-hidden">
                                  <img 
                                    src={image} 
                                    alt={`Wireframe ${index + 1}`} 
                                    className="w-full h-auto object-cover aspect-video"
                                  />
                                </div>
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                      </Carousel>
                    ) : (
                      <Card>
                        <CardContent className="p-6 text-center">
                          <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                          <p className="text-muted-foreground">No wireframes available for this project</p>
                        </CardContent>
                      </Card>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="concept-art" className="space-y-4">
                    {project.conceptArt && project.conceptArt.length > 0 ? (
                      <Carousel>
                        <CarouselContent>
                          {project.conceptArt.map((image, index) => (
                            <CarouselItem key={index} className="md:basis-1/2">
                              <div className="p-1">
                                <div className="rounded-lg overflow-hidden">
                                  <img 
                                    src={image} 
                                    alt={`Concept Art ${index + 1}`} 
                                    className="w-full h-auto object-cover aspect-video"
                                  />
                                </div>
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                      </Carousel>
                    ) : (
                      <Card>
                        <CardContent className="p-6 text-center">
                          <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                          <p className="text-muted-foreground">No concept art available for this project</p>
                        </CardContent>
                      </Card>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="screenshots" className="space-y-4">
                    {project.screenshots && project.screenshots.length > 0 ? (
                      <Carousel>
                        <CarouselContent>
                          {project.screenshots.map((image, index) => (
                            <CarouselItem key={index} className="md:basis-1/2">
                              <div className="p-1">
                                <div className="rounded-lg overflow-hidden">
                                  <img 
                                    src={image} 
                                    alt={`Screenshot ${index + 1}`} 
                                    className="w-full h-auto object-cover aspect-video"
                                  />
                                </div>
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                      </Carousel>
                    ) : (
                      <Card>
                        <CardContent className="p-6 text-center">
                          <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                          <p className="text-muted-foreground">No screenshots available for this project</p>
                        </CardContent>
                      </Card>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="blueprints" className="space-y-4">
                    {project.blueprints && project.blueprints.length > 0 ? (
                      <Carousel>
                        <CarouselContent>
                          {project.blueprints.map((blueprint, index) => (
                            <CarouselItem key={index} className="md:basis-1/2">
                              <div className="p-1">
                                <div className="rounded-lg overflow-hidden border">
                                  <iframe 
                                    src={blueprint.url} 
                                    title={blueprint.title || `Blueprint ${index + 1}`} 
                                    className="w-full aspect-video" 
                                    frameBorder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen
                                  ></iframe>
                                </div>
                                {blueprint.title && (
                                  <p className="text-sm font-medium text-center mt-2">{blueprint.title}</p>
                                )}
                                {blueprint.description && (
                                  <p className="text-sm text-center mt-1 text-muted-foreground">{blueprint.description}</p>
                                )}
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                      </Carousel>
                    ) : (
                      <Card>
                        <CardContent className="p-6 text-center">
                          <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                          <p className="text-muted-foreground">No blueprints available for this project</p>
                        </CardContent>
                      </Card>
                    )}
                  </TabsContent>
                </Tabs>
              </section>

              {/* Custom Embeds */}
              {project.customEmbeds && project.customEmbeds.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-reveal">Interactive Demos</h2>
                  <div className="space-y-6">
                    {project.customEmbeds.map((embed, index) => (
                      <Card key={index}>
                        <CardContent className="p-6">
                          <h3 className="text-xl font-semibold mb-2">{embed.title}</h3>
                          {embed.description && (
                            <p className="text-sm text-muted-foreground mb-4">{embed.description}</p>
                          )}
                          <div className="rounded-lg overflow-hidden border">
                            <iframe 
                              src={embed.url} 
                              className="w-full aspect-video" 
                              frameBorder="0" 
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                              allowFullScreen
                            ></iframe>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </section>
              )}

              {/* Source Code */}
              {project.sourceCodeUrl && (
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-reveal">Source Code</h2>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <Github className="h-5 w-5" />
                          <span className="font-semibold">GitHub Repository</span>
                        </div>
                        <Button variant="outline" size="sm" className="button-reveal" asChild>
                          <a href={project.sourceCodeUrl} target="_blank" rel="noopener noreferrer">
                            View Code
                          </a>
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground text-reveal">
                        The complete source code for this project is available on GitHub. Feel free to explore, fork, or contribute to the repository.
                      </p>
                    </CardContent>
                  </Card>
                </section>
              )}

              {/* Download/Play (for games) */}
              {project.type === 'game' && project.downloadUrl && (
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-reveal">Download & Play</h2>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <Play className="h-5 w-5" />
                          <span className="font-semibold">Game Download</span>
                        </div>
                        <Button className="button-reveal" asChild>
                          <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer">
                            <Download className="mr-2 h-4 w-4" />
                            Download Now
                          </a>
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground text-reveal">
                        Download the game and experience it firsthand. Installation instructions are included in the download package.
                      </p>
                    </CardContent>
                  </Card>
                </section>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Footer */}
        <Separator className="my-8" />
        <section className="container mx-auto px-4 pb-8 flex justify-between items-center">
          <Button variant="outline" asChild className="button-reveal">
            <Link to="/portfolio">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>Project Type:</span>
            <Badge variant="outline" className="capitalize">
              {project.type} Development
            </Badge>
          </div>
        </section>
      </div>
    </Layout>
  );
}