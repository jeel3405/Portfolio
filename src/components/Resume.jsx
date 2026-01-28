import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FileText, Download, ExternalLink, Linkedin, Eye, Sparkles, FileCode, Award } from 'lucide-react'

const Resume = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const resumeHighlights = [
    { icon: FileCode, label: 'Technical Skills', value: '15+', color: 'from-primary-500 to-primary-400' },
    { icon: Award, label: 'Certifications', value: '3+', color: 'from-secondary-500 to-secondary-400' },
    { icon: Sparkles, label: 'Projects', value: '10+', color: 'from-accent-500 to-accent-400' },
  ]

  const resumeActions = [
    {
      icon: Eye,
      label: 'View Resume',
      description: 'Preview in browser',
      href: '/resume.pdf',
      color: 'from-primary-500 to-primary-400',
      target: '_blank',
    },
    {
      icon: Download,
      label: 'Download PDF',
      description: 'Get a copy',
      href: '/resume.pdf',
      color: 'from-secondary-500 to-secondary-400',
      download: true,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      description: 'View full profile',
      href: 'https://www.linkedin.com/in/jeel-patel-05128a28a/',
      color: 'from-blue-500 to-blue-400',
      target: '_blank',
    },
  ]

  return (
    <section id="resume" className="py-24 relative">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary-400 mb-4"
          >
            <FileText className="w-4 h-4" />
            My Resume
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Resume</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-secondary-400 mx-auto rounded-full" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            Download my resume to learn more about my qualifications and experience
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Resume Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative group"
          >
            <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-500/20 to-transparent rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-secondary-500/20 to-transparent rounded-full blur-2xl" />
              
              {/* Resume Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-6 relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl opacity-20 blur-xl animate-pulse" />
                <div className="relative w-full h-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-2xl flex items-center justify-center border border-white/10">
                  <FileText className="w-12 h-12 text-primary-400" />
                </div>
              </motion.div>

              {/* Resume Info */}
              <div className="text-center mb-8 relative z-10">
                <h3 className="text-2xl font-bold text-white mb-2">Jeel Patel</h3>
                <p className="text-gray-400 mb-4">Full Stack Developer & Software Engineer</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-green-400 text-sm font-medium">Open to Work</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {resumeHighlights.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="text-center p-4 rounded-xl bg-dark-400/30 border border-white/5"
                  >
                    <div className={`w-10 h-10 mx-auto mb-2 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-2xl font-bold text-white">{item.value}</p>
                    <p className="text-xs text-gray-500">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Actions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Action Cards */}
            {resumeActions.map((action, index) => (
              <motion.a
                key={action.label}
                href={action.href}
                target={action.target}
                download={action.download ? 'Jeel_Patel_Resume.pdf' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glass-card rounded-2xl p-6 flex items-center gap-5 group cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110`}>
                  <action.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-white group-hover:text-secondary-400 transition-colors">
                    {action.label}
                  </h4>
                  <p className="text-gray-500">{action.description}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-600 group-hover:text-secondary-400 transition-all group-hover:translate-x-1" />
              </motion.a>
            ))}

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Looking for something specific?</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Feel free to reach out directly if you need any additional information 
                    about my experience, skills, or references.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Resume
