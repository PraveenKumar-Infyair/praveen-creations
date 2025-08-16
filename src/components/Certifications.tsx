import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Certifications() {
  const certifications = [
    {
      title: 'React & Redux Professional Certification',
      issuer: 'Professional Development Institute',
      date: '2024',
      description: 'Advanced certification covering React ecosystem, state management with Redux, and modern development practices.',
      skills: ['React.js', 'Redux', 'JavaScript', 'State Management'],
      verified: true,
    },
    {
      title: 'Advanced CSS & Responsive Design',
      issuer: 'Web Design Academy',
      date: '2024',
      description: 'Comprehensive certification in modern CSS techniques, responsive design principles, and UI/UX best practices.',
      skills: ['CSS3', 'Responsive Design', 'Flexbox', 'Grid', 'SASS'],
      verified: true,
    },
    {
      title: 'SAP ABAP (TAW 10 & TAW 12)',
      issuer: 'SAP Training Center',
      date: '2023',
      description: 'Enterprise-level certification in SAP ABAP programming, covering fundamental and advanced development concepts.',
      skills: ['ABAP', 'SAP', 'Enterprise Software', 'Database Programming'],
      verified: true,
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">Certifications</h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 rounded-full" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional certifications and continuous learning achievements
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="card-elegant hover:glow-primary h-full group">
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-smooth">
                      <Award className="w-6 h-6 text-accent" />
                    </div>
                    {cert.verified && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-medium rounded-full">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                        Verified
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-smooth leading-tight">
                    {cert.title}
                  </h3>
                  
                  <div className="space-y-2">
                    <p className="text-primary font-medium">{cert.issuer}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {cert.date}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-foreground">Skills Covered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="card-elegant max-w-2xl mx-auto">
            <CardContent className="p-8">
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Continuous Learning
              </h3>
              <p className="text-muted-foreground mb-6">
                I'm committed to staying updated with the latest technologies and best practices 
                in web development through continuous learning and certification programs.
              </p>
              <Button variant="outline" className="group">
                View All Credentials
                <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}