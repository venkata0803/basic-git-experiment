import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ExternalLink, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const ProjectsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const projects = [
    {
      title: 'Video Anomaly Detection System',
      description: 'AI-powered surveillance system for real-time anomaly detection and crowd monitoring using 3D CNN, OpenCV, and PyTorch. Achieved 87% accuracy in detecting security threats.',
      tech: ['Python', 'PyTorch', 'OpenCV', '3D CNN', 'Flask', 'Keras'],
      github: 'https://github.com/venkatagnpathi/video-anomaly-detection',
      demo: '#',
      image: '/api/placeholder/400/250',
      featured: true,
    },
    {
      title: 'Flight Delay Predictor',
      description: 'Machine learning model to predict flight delays using historical data from 15 major U.S. airports. Implemented dual-stage model with 90% accuracy in classification.',
      tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
      github: 'https://github.com/venkatagnpathi/flight-delay-predictor',
      demo: '#',
      image: '/api/placeholder/400/250',
      featured: true,
    },
    {
      title: 'helP - Educational Chatbot',
      description: 'RAG-based chatbot for NCERT textbooks using NVIDIA NIM and vector databases. Reduced query response time by 30% with contextually relevant responses.',
      tech: ['Python', 'NVIDIA NIM', 'Vector DB', 'LLMs', 'Streamlit'],
      github: 'https://github.com/venkatagnpathi/help-chatbot',
      demo: '#',
      image: '/api/placeholder/400/250',
      featured: true,
    },
    {
      title: 'Household Services Platform',
      description: 'Full-stack web application for household service bookings with real-time tracking, rating system, and admin dashboard for service management.',
      tech: ['Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      github: 'https://github.com/venkatagnpathi/household-services',
      demo: '#',
      image: '/api/placeholder/400/250',
      featured: false,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section className="py-20 relative" id="projects">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-7xl mx-auto"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-bold text-center mb-16 gradient-text"
          >
            Featured Projects
          </motion.h2>

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                className={`glass rounded-2xl overflow-hidden hover-glow ${
                  project.featured ? 'neon-glow-cyan' : ''
                }`}
              >
                <div className={`grid ${index % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-2'} gap-0`}>
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="h-64 lg:h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <Play className="w-16 h-16 text-primary" />
                    </div>
                  </div>
                  
                  <div className={`p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-2xl font-bold text-foreground">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <Badge className="bg-primary/20 text-primary border-primary/30">
                          Featured
                        </Badge>
                      )}
                    </div>

                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="glass-strong border-primary/30 text-primary hover:bg-primary/10"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        className="glass hover-glow border-primary/50 hover:border-primary text-primary"
                        asChild
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-2" size={16} />
                          Code
                        </a>
                      </Button>
                      
                      <Button
                        className="bg-primary hover:bg-primary/90 text-primary-foreground hover-glow neon-glow-cyan"
                        asChild
                      >
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="mr-2" size={16} />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <Button
              variant="outline"
              size="lg"
              className="glass hover-glow border-secondary/50 hover:border-secondary text-secondary"
              asChild
            >
              <a
                href="https://github.com/venkatagnpathi"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2" size={20} />
                View All Projects
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;