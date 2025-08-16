import { motion } from 'framer-motion';
import { Code, Database, Globe, Wrench } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code,
      skills: ['JavaScript (ES6+)', 'C++', 'HTML5', 'CSS3', 'TypeScript'],
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      title: 'Frontend',
      icon: Globe,
      skills: ['ReactJS', 'Tailwind CSS', 'Bootstrap', 'Material-UI', 'Responsive Design'],
      color: 'bg-green-500/10 text-green-600',
    },
    {
      title: 'Backend & Database',
      icon: Database,
      skills: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs'],
      color: 'bg-purple-500/10 text-purple-600',
    },
    {
      title: 'Tools & Technologies',
      icon: Wrench,
      skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'AWS', 'Vercel'],
      color: 'bg-orange-500/10 text-orange-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">Skills</h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 rounded-full" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Technologies and tools I work with
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="card-elegant hover:glow-primary h-full group">
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 mx-auto rounded-full ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce`}>
                    <category.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {category.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 group-hover:translate-x-1 transition-smooth"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="text-muted-foreground">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="card-elegant">
            <CardHeader className="text-center">
              <h3 className="text-2xl font-semibold text-gradient">Core Competencies</h3>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-3">Web Development</h4>
                  <p className="text-sm text-muted-foreground">
                    Full-stack development with modern frameworks and best practices
                  </p>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-3">API Development</h4>
                  <p className="text-sm text-muted-foreground">
                    RESTful APIs, JSON handling, and third-party integrations
                  </p>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-3">Responsive Design</h4>
                  <p className="text-sm text-muted-foreground">
                    Mobile-first approach with cross-browser compatibility
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}