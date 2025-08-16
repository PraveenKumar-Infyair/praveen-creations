import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Trophy } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Sinhgad Institute of Management & Computer Application',
      period: '2022 – 2024',
      gpa: '7.44',
      icon: GraduationCap,
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'PDM University',
      period: '2018 – 2021',
      gpa: '7.61',
      icon: GraduationCap,
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">About Me</h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Passionate Full Stack Developer
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a dedicated Full Stack Web Developer with a strong foundation in modern web technologies. 
              My journey in software development began during my BCA studies and has evolved through hands-on 
              experience with the MERN and PERN stacks.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Based in New Delhi, India, I'm passionate about creating efficient, scalable web applications 
              that solve real-world problems. I enjoy learning new technologies and staying updated with 
              the latest industry trends.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My goal is to contribute to innovative projects that make a positive impact while continuously 
              growing as a developer in a collaborative environment.
            </p>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-primary" />
              Education
            </h3>
            
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="card-elegant hover:glow-primary">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <edu.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-muted-foreground mb-2">
                          {edu.institution}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {edu.period}
                          </div>
                          <div className="flex items-center gap-1">
                            <Trophy className="w-4 h-4" />
                            GPA: {edu.gpa}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}