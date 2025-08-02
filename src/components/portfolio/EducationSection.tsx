import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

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
      period: 'Oct 2022 - Present',
      cgpa: '8.602',
      achievements: [
        'Ranked 23rd among 160+ students in the department',
        'Specialized in Machine Learning and Data Science',
        'Active participant in coding competitions and hackathons'
      ],
      relevantCourses: [
        'Data Structures & Algorithms',
        'Machine Learning',
        'Database Management Systems',
        'Software Engineering',
        'Computer Networks',
        'Operating Systems'
      ]
    },
    {
      degree: 'Diploma in Programming and Data Science',
      institution: 'Indian Institute of Technology, Madras',
      location: 'Chennai, India',
      period: 'Sep 2023 - Present',
      cgpa: 'Ongoing',
      achievements: [
        'Advanced coursework in statistical analysis and machine learning',
        'Hands-on experience with real-world data science projects',
        'Focus on Python programming and data analytics'
      ],
      relevantCourses: [
        'Statistics for Data Science',
        'Machine Learning Techniques',
        'Programming, Data Structures and Algorithms using Python',
        'Business Data Management',
        'Tools in Data Science'
      ]
    }
  ];

  const certifications = [
    {
      title: 'Programming in Modern C++',
      issuer: 'NPTEL',
      date: 'Dec 2023',
      score: '85%'
    },
    {
      title: 'R Programming A-Z',
      issuer: 'Udemy',
      date: 'May 2023',
      score: 'Completed'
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
    <section className="py-20 relative" id="education">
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
            Education & Certifications
          </motion.h2>

          {/* Education */}
          <div className="mb-16">
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-bold text-primary mb-8 flex items-center gap-3"
            >
              <GraduationCap className="w-8 h-8" />
              Academic Background
            </motion.h3>

            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass rounded-2xl p-8 hover-glow"
                >
                  <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <h4 className="text-xl font-bold text-foreground mb-3">
                        {edu.degree}
                      </h4>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-primary">
                          <GraduationCap size={16} />
                          <span className="font-semibold">{edu.institution}</span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>{edu.period}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>{edu.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <span className="inline-flex items-center gap-2 px-4 py-2 glass-strong rounded-full text-sm font-medium text-secondary">
                          <Award size={14} />
                          CGPA: {edu.cgpa}
                        </span>
                      </div>

                      <div className="mb-6">
                        <h5 className="font-semibold text-foreground mb-3">Achievements:</h5>
                        <ul className="space-y-2">
                          {edu.achievements.map((achievement, achIndex) => (
                            <li
                              key={achIndex}
                              className="flex items-start gap-3 text-muted-foreground"
                            >
                              <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-semibold text-foreground mb-3">Relevant Coursework:</h5>
                      <div className="flex flex-wrap gap-2">
                        {edu.relevantCourses.map((course) => (
                          <span
                            key={course}
                            className="px-3 py-1 glass-strong rounded-full text-xs text-accent"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <motion.div variants={itemVariants}>
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-bold text-primary mb-8 flex items-center gap-3"
            >
              <Award className="w-8 h-8" />
              Certifications
            </motion.h3>

            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass rounded-xl p-6 hover-glow"
                >
                  <h4 className="text-lg font-bold text-foreground mb-2">
                    {cert.title}
                  </h4>
                  <p className="text-primary font-semibold mb-2">{cert.issuer}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{cert.date}</span>
                    <span className="px-3 py-1 glass-strong rounded-full text-xs text-secondary">
                      {cert.score}
                    </span>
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