import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Experience() {
  const experiences = [
    {
      title: 'Full Stack Developer',
      company: 'Infyair',
      location: 'Remote',
      period: 'Jun 2025 – Present',
      type: 'Full-time',
      description: 'Developing and maintaining full-stack web applications using modern technologies.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      current: true,
    },
    {
      title: 'MERN Developer',
      company: 'Coding Blocks',
      location: 'New Delhi, India',
      period: 'Jan 2025 – Jun 2025',
      type: 'Skill-Up Program',
      description: 'Intensive skill development program focusing on MERN stack technologies and modern web development practices.',
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript'],
      current: false,
    },
    {
      title: 'Frontend Developer Intern',
      company: 'Zettabyte Plus',
      location: 'Remote',
      period: 'Aug 2024 – Dec 2024',
      type: 'Internship',
      description: 'Developed responsive web interfaces and collaborated with senior developers on client projects.',
      technologies: ['React', 'Tailwind CSS', 'JavaScript', 'Git'],
      current: false,
    },
  ];

  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">Experience</h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 rounded-full" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My professional journey in web development
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 timeline-line" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:items-stretch`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-4 md:left-1/2 transform ${
                  index % 2 === 0 ? 'md:-translate-x-6' : 'md:-translate-x-6'
                } -translate-y-1/2 top-1/2 w-4 h-4 rounded-full border-4 border-background ${
                  exp.current ? 'bg-primary glow-primary' : 'bg-accent'
                } z-10`} />

                {/* Content */}
                <div className={`w-full md:w-5/12 ml-12 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                }`}>
                  <Card className="card-elegant hover:glow-primary h-full">
                    <CardContent className="p-6">
                      {exp.current && (
                        <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary mb-3">
                          Current
                        </div>
                      )}
                      
                      <div className="flex items-start gap-3 mb-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Briefcase className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-foreground mb-1">
                            {exp.title}
                          </h3>
                          <p className="text-primary font-medium mb-2">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {exp.location} • {exp.type}
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}