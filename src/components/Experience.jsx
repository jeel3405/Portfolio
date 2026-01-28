import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { GraduationCap, Briefcase, Calendar, MapPin, Award, ChevronRight } from 'lucide-react'

const experiences = [
  {
    type: 'education',
    title: 'Computer Programming & Analysis',
    organization: 'Durham College',
    location: 'Ontario, Canada',
    period: 'Expected May 2026',
    description: [
      'Completing second year of program with current GPA: 4.53/5.0',
      'Learning front-end development with HTML, CSS, JavaScript and responsive web design',
      'Hands-on experience with server-side technologies like Python and PHP',
      'Database design and languages like SQL and PostgreSQL',
    ],
    icon: GraduationCap,
    color: 'from-primary-500 to-primary-400',
  },
  {
    type: 'project',
    title: 'Volunteer Connect',
    organization: 'Full-Stack Web Project',
    period: '2024',
    description: [
      'Developed a full-stack community web application using HTML, CSS, JavaScript, TypeScript, Node.js, and Express.js',
      'Implemented RESTful APIs, AJAX, and MongoDB Atlas for authentication and CRUD functionality',
      'Deployed to cloud hosting platform and managed source control using GitHub',
    ],
    icon: Briefcase,
    color: 'from-secondary-500 to-secondary-400',
  },
  {
    type: 'project',
    title: 'Hospital Management System',
    organization: 'Database Engineering Project',
    period: '2024',
    description: [
      'Engineered SQL healthcare database system',
      'Implemented automated backup systems & stored procedures: 60% reduction in manual tasks',
      'Optimized query performance through indexing: reduced patient wait times by 35%',
      'Maintained data integrity across departments with zero data loss',
    ],
    icon: Briefcase,
    color: 'from-accent-500 to-accent-400',
  },
]

const TimelineItem = ({ item, index, isLast }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative"
    >
      <div className={`flex items-start gap-6 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
        {/* Timeline Dot */}
        <div className="hidden md:flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.3, type: 'spring' }}
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg z-10`}
          >
            <item.icon className="w-6 h-6 text-white" />
          </motion.div>
          {!isLast && (
            <div className="w-0.5 h-full min-h-[100px] bg-gradient-to-b from-primary-500/50 to-transparent mt-4" />
          )}
        </div>

        {/* Content Card */}
        <motion.div
          whileHover={{ y: -5 }}
          className="flex-1 glass-card rounded-2xl p-6 md:p-8"
        >
          {/* Mobile Icon */}
          <div className="md:hidden mb-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
              <item.icon className="w-5 h-5 text-white" />
            </div>
          </div>

          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${item.color} bg-opacity-10 text-white mb-2`}>
                {item.type === 'education' ? 'Education' : 'Project'}
              </span>
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <p className="text-secondary-400 font-medium">{item.organization}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2 text-gray-400 text-sm glass px-3 py-1.5 rounded-lg">
                <Calendar className="w-4 h-4" />
                {item.period}
              </div>
              {item.location && (
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <MapPin className="w-4 h-4" />
                  {item.location}
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <ul className="space-y-3">
            {item.description.map((desc, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-start gap-3 text-gray-300"
              >
                <ChevronRight className="w-4 h-4 text-secondary-400 mt-1 flex-shrink-0" />
                <span>{desc}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  )
}

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary-400 mb-4"
          >
            <Award className="w-4 h-4" />
            My Journey
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Education & <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-secondary-400 mx-auto rounded-full" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            My academic journey and notable projects that have shaped my skills
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-8 md:space-y-12">
          {/* Center Line - Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500/50 via-secondary-500/30 to-transparent transform -translate-x-1/2" />

          {experiences.map((item, index) => (
            <TimelineItem
              key={item.title}
              item={item}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
