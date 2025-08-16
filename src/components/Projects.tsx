import { motion } from 'framer-motion';
import { ExternalLink, Github, Code2, Database, Globe } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Projects() {
  const projects = [
    {
      title: 'Indian Shop Milano',
      description: 'A full-featured e-commerce platform built with the PERN stack, featuring user authentication, product catalog, shopping cart, and payment integration.',
      technologies: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
      liveUrl: 'https://indianshopmilano.com',
      githubUrl: '#',
      icon: Globe,
      featured: true,
    },
    {
      title: 'PharmaPlus',
      description: 'A comprehensive pharmacy management system with inventory tracking, prescription management, and user roles built using the MERN stack.',
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Material-UI'],
      liveUrl: '#',
      githubUrl: 'https://github.com/praveenkumar/pharmaplus',
      icon: Database,
      featured: true,
    },
    {
      title: 'Personal Portfolio',
      description: 'A modern, responsive portfolio website showcasing my projects and skills. Built with React, Tailwind CSS, and Framer Motion for smooth animations.',
      technologies: ['React.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
      liveUrl: 'https://my-profile-eight-mu.vercel.app',
      githubUrl: '#',
      icon: Code2,
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">Projects</h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 rounded-full" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of my development work and technical capabilities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={project.featured ? 'md:col-span-1 lg:col-span-1' : ''}
            >
              <Card className="card-elegant hover:glow-primary h-full group">
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                      <project.icon className="w-6 h-6 text-primary" />
                    </div>
                    {project.featured && (
                      <span className="px-2 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-smooth">
                    {project.title}
                  </h3>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex gap-3 pt-4">
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <Button
                      variant="default"
                      size="sm"
                      asChild
                      className="flex-1"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  
                  {project.githubUrl && project.githubUrl !== '#' && (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="flex-1"
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}