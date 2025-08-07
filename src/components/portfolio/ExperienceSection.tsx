import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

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
      responsibilities: [
        'Developed and fine-tuned machine learning models for regression and classification tasks using diverse datasets',
        'Evaluated models using metrics such as R², MAE, MSE, Accuracy, Precision, Recall, and F1-score',
        'Authored comprehensive reports detailing research workflow including problem definition, data characteristics, preprocessing, feature engineering, model selection, and performance analysis',
        'Reviewed peer projects, provided feedback on machine learning pipelines, clarified technical concepts, and supported fellow researchers in statistical analysis and model evaluation'
      ]
    },
    {
      title: 'Research Intern - Medical Imaging',
      company: 'IITM Pravartak Technologies Foundation',
      location: 'Online',
      period: 'June 2025 - July 2025',
      responsibilities: [
        'Implemented classical and U-Net-based deep learning methods to segment Epiretinal Membrane (ERM) and Internal Limiting Membrane (ILM) layers in retinal OCT scans with high accuracy',
        'Designed an EfficientNet-based model to predict Gleason scores from prostate cancer Whole Slide Images (WSIs) using tile-based preprocessing, stain normalization, and shard-wise training',
        'Enhanced prediction accuracy through advanced data augmentation, loss function tuning (e.g., dice loss), and ensemble inference across 10 trained shards to ensure robustness and generalization'
      ]
    }
  ];

  return (
    <section className="py-20" id="experience">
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
            Experience
          </motion.h2>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
              >
                <div className="space-y-2">
                  <h3 className="text-2xl font-light text-foreground">
                    {exp.title}
                  </h3>
                  <div className="text-lg text-muted-foreground">
                    {exp.company}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {exp.period} • {exp.location}
                  </div>
                </div>

                <ul className="space-y-3 pl-4">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <li
                      key={respIndex}
                      className="text-muted-foreground leading-relaxed"
                    >
                      {resp}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;