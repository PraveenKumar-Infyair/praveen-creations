import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Certifications from '@/components/Certifications';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Portfolio() {
  return (
    <>
      <Helmet>
        <title>Praveen Kumar - Full Stack Developer | Portfolio</title>
        <meta 
          name="description" 
          content="Praveen Kumar is a Full Stack Web Developer specializing in MERN & PERN stack development. Based in New Delhi, India. View my projects, experience, and skills." 
        />
        <meta name="keywords" content="Praveen Kumar, Full Stack Developer, MERN Stack, PERN Stack, React, Node.js, Web Developer, New Delhi" />
        <meta name="author" content="Praveen Kumar" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="Praveen Kumar - Full Stack Developer" />
        <meta property="og:description" content="Full Stack Web Developer specializing in MERN & PERN stack. Based in New Delhi, India." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://my-profile-eight-mu.vercel.app" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Praveen Kumar - Full Stack Developer" />
        <meta name="twitter:description" content="Full Stack Web Developer specializing in MERN & PERN stack. Based in New Delhi, India." />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Praveen Kumar",
            "jobTitle": "Full Stack Web Developer",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "New Delhi",
              "addressCountry": "India"
            },
            "email": "praveenbaghelmaurya@gmail.com",
            "telephone": "+91 9958545704",
            "url": "https://my-profile-eight-mu.vercel.app",
            "sameAs": [
              "https://linkedin.com/in/praveen-kumar",
              "https://github.com/praveenkumar",
              "https://leetcode.com/praveenkumar"
            ],
            "knowsAbout": [
              "JavaScript",
              "React",
              "Node.js",
              "MongoDB",
              "PostgreSQL",
              "Express.js",
              "Web Development",
              "Full Stack Development"
            ]
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}