import { motion } from 'framer-motion';
import { Heart, ArrowUp, Mail, Phone, MapPin, Linkedin, Github, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/praveen-kumar-847808208/',
      label: 'LinkedIn',
    },
    {
      icon: Github,
      href: 'https://github.com/PraveenBaghelMaurya',
      label: 'GitHub',
    },
    {
      icon: Code,
      href: 'https://leetcode.com/u/PraveenBaghelMaurya/',
      label: 'LeetCode',
    },
  ];

  const contactInfo = [
    {
      icon: Mail,
      text: 'praveenbaghelmaurya@gmail.com',
      href: 'mailto:praveenbaghelmaurya@gmail.com',
    },
    {
      icon: Phone,
      text: '+91 9958545704',
      href: 'tel:+919958545704',
    },
    {
      icon: MapPin,
      text: 'New Delhi, India',
      href: '#',
    },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-gradient mb-3">Praveen Kumar</h3>
              <p className="text-muted-foreground leading-relaxed">
                Full Stack Web Developer passionate about creating efficient, scalable 
                web applications using modern technologies. Based in New Delhi, India.
              </p>
            </div>
            
            <div className="space-y-2">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-smooth group"
                  {...(item.href.startsWith('http') && {
                    target: '_blank',
                    rel: 'noopener noreferrer'
                  })}
                >
                  <item.icon className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  {item.text}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-sm text-muted-foreground hover:text-primary transition-smooth hover:translate-x-1"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </motion.div>

          {/* Social & Resources */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-foreground mb-4">Connect</h4>
            <div className="space-y-4">
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-muted rounded-lg text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-smooth hover:scale-110"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                asChild
                className="w-full"
              >
                <a
                  href="https://drive.google.com/file/d/160iJWQloqiDJCoNFGLnwYUanuGn8l7qB/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground flex items-center gap-1"
          >
            © {currentYear} Praveen Kumar. Made with
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            using React & Tailwind CSS
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <p className="text-xs text-muted-foreground">
              Built with modern web technologies
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="p-2 hover:bg-primary/10 group"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}