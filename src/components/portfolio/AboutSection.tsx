import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const AboutSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const skills = [
    'Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch',
    , 'JavaScript', 'HTML/CSS', 'Git', 'SQL', 'R', 'Flask'
  ];

  return (
    <section className="py-20" id="about">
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
            About
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Bio Section */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I am a passionate machine learning engineer and research assistant with expertise in 
                developing AI-powered solutions. Currently pursuing my Bachelor's in Information Technology 
                at Sri Sivasubramaniya Nadar College of Engineering, ranked 23rd among 160+ students.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My research focuses on medical imaging, video anomaly detection, and deep learning applications. 
                I have published work on fight recognition using transformer models and developed systems for 
                downtime prediction in IoT devices.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm also pursuing a Diploma in Programming and Data Science from IIT Madras, 
                furthering my expertise in data science and machine learning.
              </p>
            </motion.div>

            {/* Skills Section */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <h3 className="text-2xl font-light text-foreground mb-8">
                Skills
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;