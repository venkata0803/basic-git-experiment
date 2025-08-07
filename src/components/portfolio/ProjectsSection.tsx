import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ProjectsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const projects = [
    {
      title: 'Video Anomaly Detection for Fight Recognition',
      description: 'Built a deep learning pipeline using the RWF-2000 surveillance dataset. Trained three transformer-based video classification models: Vision Transformer (ViT), TimeSformer, and SwinVideoClassifier, to detect violent activities with high precision. Achieved 87% accuracy by integrating models into an ensemble learning framework.',
      tech: ['Python', 'Keras', '3D CNN', 'OpenCV', 'Flask'],
      status: 'Submitted for publication (Jan 2025 - Apr 2025)'
    },
    {
      title: 'Downtime Prediction in IoT Devices',
      description: 'Applied machine learning and Bayesian belief networks to predict failures in IoT appliances by analyzing real-time metrics like CPU, RAM, and power. Achieved high accuracy in downtime classification and estimation. Developed an AI-based system for anomaly detection and failure anticipation.',
      tech: ['Python', 'Machine Learning', 'Bayesian Networks', 'IoT'],
      status: 'Ongoing (Mar 2025 - Present)'
    },
    {
      title: 'Freezing of Gait (FoG) Detection',
      description: 'Designed a deep learning model combining CNN, BiLSTM, and multi-head attention mechanisms to detect freezing episodes in Parkinson\'s patients. Used time-series EEG, EMG, ACC, and SC sensor data. Achieved over 86% test accuracy using balanced datasets via SMOTE.',
      tech: ['Deep Learning', 'CNN', 'BiLSTM', 'Attention Mechanisms', 'SMOTE'],
      status: 'Ongoing (May 2025 - Present)'
    },
    {
      title: 'Flight Delay Predictor',
      description: 'Developed a dual-stage machine learning model to classify and predict flight delays at 15 major U.S. airports using 2016-2017 flight and weather data. Implemented classifier for delay detection and a regression model for delay duration estimation. Achieved 90% accuracy in classification and 93% accuracy in regression.',
      tech: ['Python', 'scikit-learn', 'numpy', 'pandas', 'matplotlib', 'seaborn'],
      status: 'Completed'
    },
    {
      title: 'help Your Helper Chatbot',
      description: 'Designed a Retrieval-Augmented Generation (RAG) application to assist with NCERT textbooks using NVIDIA NIM and vector databases. Reduced query response time by 30%, processing pages for detailed, contextually relevant responses. Developed an interactive and user-friendly interface using Streamlit.',
      tech: ['Python', 'NVIDIA NIM', 'Vector Database', 'LLMs', 'Streamlit'],
      status: 'Completed'
    },
    {
      title: 'Household Services Platform',
      description: 'Implemented features for service request handling, real-time status tracking, and a rating system, enhancing customer-professional interactions. Designed an admin dashboard to manage users, services, and monitor professional performance based on customer ratings.',
      tech: ['Flask', 'Jinja2', 'Bootstrap', 'SQLite', 'HTML', 'CSS', 'Python'],
      status: 'Completed'
    }
  ];

  return (
    <section className="py-20" id="projects">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-3xl md:text-5xl font-light text-center mb-16 text-foreground"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Projects
          </motion.h2>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
              >
                <div className="space-y-2">
                  <h3 className="text-2xl font-light text-foreground">
                    {project.title}
                  </h3>
                  <div className="text-sm text-muted-foreground">
                    {project.status}
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-muted-foreground border border-muted-foreground px-2 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;