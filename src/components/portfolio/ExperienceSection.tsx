import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const ExperienceSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const experiences = [
    {
      title: 'Undergraduate Research Assistant',
      company: 'Bright Academy',
      location: 'Hybrid',
      period: 'October 2024 - May 2025',
      type: 'Internship',
      responsibilities: [
        'Machine Learning Research: Developed and fine-tuned machine learning models for regression and classification tasks using diverse datasets',
        'Evaluated models using metrics such as R², MAE, MSE, Accuracy, Precision, Recall, and F1-score',
        'Project Documentation: Authored comprehensive reports detailing research workflow including problem definition, data characterization, preprocessing, feature engineering, model development, and performance analysis',
        'Peer Review and Mentorship: Reviewed peer projects, provided feedback on machine learning pipelines, clarified technical concepts, and supported fellow researchers in statistical analysis and model validation'
      ],
      skills: ['Machine Learning', 'Data Analysis', 'Research', 'Python', 'Statistical Analysis']
    },
    {
      title: 'Research Intern - Medical Image Analysis',
      company: 'IITM Pravartak Technologies Foundation',
      location: 'Online',
      period: 'June 2025 - July 2025',
      type: 'Research',
      responsibilities: [
        'ERM Segmentation: Implemented classical and U-Net-based deep learning methods to segment Epiretinal Membrane (ERM) and Internal Limiting Membrane (ILM) in retinal OCT scans with high accuracy',
        'Gleason Score Prediction: Designed an EfficientNet-based model to predict Gleason scores from prostate cancer Whole Slide Images (WSI) using tile-based processing, normalization, and noise filtering',
        'Model Optimization: Enhanced prediction accuracy through advanced data augmentation, loss function tuning (e.g., dice loss), and ensemble inference across 10 trained shards to ensure robustness and generalization'
      ],
      skills: ['Deep Learning', 'Medical Imaging', 'PyTorch', 'Computer Vision', 'Image Processing']
    }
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
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section className="py-20 relative" id="experience">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-bold text-center mb-16 gradient-text"
          >
            Professional Experience
          </motion.h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative pl-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-6 w-4 h-4 rounded-full bg-primary neon-glow-cyan border-2 border-background"></div>

                  <div className="glass rounded-2xl p-8 hover-glow">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-primary mb-2">
                          <Briefcase size={16} />
                          <span className="font-semibold">{exp.company}</span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 lg:mt-0">
                        <span className="px-4 py-2 glass-strong rounded-full text-sm font-medium text-secondary">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-foreground mb-4">
                        Key Responsibilities & Achievements:
                      </h4>
                      <ul className="space-y-3">
                        {exp.responsibilities.map((resp, respIndex) => (
                          <li
                            key={respIndex}
                            className="flex items-start gap-3 text-muted-foreground"
                          >
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                            <span className="leading-relaxed">{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 glass-strong rounded-full text-xs font-medium text-accent"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;