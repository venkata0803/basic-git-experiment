import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const EducationSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const education = [
    {
      degree: 'Bachelor of Technology in Information Technology',
      institution: 'Sri Sivasubramaniya Nadar College of Engineering',
      location: 'Kalavakkam, Chennai, India',
      period: 'October 2022 - Present',
      cgpa: '8.602',
      achievement: 'Ranked 23rd among 160+ students in the department'
    },
    {
      degree: 'Diploma in Programming and Data Science',
      institution: 'Indian Institute of Technology, Madras',
      location: 'Chennai, India',
      period: 'September 2023 - Present',
      cgpa: 'Ongoing',
      achievement: 'Advanced coursework in statistical analysis and machine learning'
    }
  ];

  const certifications = [
    {
      title: 'Programming in Modern C++',
      issuer: 'NPTEL',
      date: 'Dec 2023'
    },
    {
      title: 'R Programming A-Z',
      issuer: 'Udemy',
      date: 'May 2025'
    }
  ];

  return (
    <section className="py-20" id="education">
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
            Education
          </motion.h2>

          {/* Education */}
          <div className="space-y-12 mb-16">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
              >
                <div className="space-y-2">
                  <h3 className="text-2xl font-light text-foreground">
                    {edu.degree}
                  </h3>
                  <div className="text-lg text-muted-foreground">
                    {edu.institution}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {edu.period} • {edu.location}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    CGPA: {edu.cgpa}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {edu.achievement}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h3 className="text-2xl font-light text-foreground mb-8">
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="space-y-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                >
                  <div className="text-lg text-foreground">
                    {cert.title}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {cert.issuer} • {cert.date}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;