import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Github, ExternalLink, Star, X, Folder, ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'AWS Multi-Tier Cloud Deployment',
    description: 'Built a secure multi-tier AWS environment with custom VPC, EC2 web servers, ALB with URL-based routing, and Multi-AZ Aurora PostgreSQL database.',
    longDescription: 'Designed and deployed a production-ready multi-tier cloud architecture on AWS. Created custom VPC with public/private subnets, deployed Register/Cart web servers on EC2 using automated scripts and custom AMIs. Configured Application Load Balancer with URL-based routing and health checks for high availability. Implemented S3 versioning and lifecycle policies, set up EFS for shared NFS access, and deployed Multi-AZ Aurora PostgreSQL with secure Bastion Host access.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    tags: ['AWS', 'VPC', 'EC2', 'ALB', 'RDS', 'EFS', 'S3', 'Aurora PostgreSQL'],
    category: 'Cloud',
    github: 'https://github.com/',
    featured: true,
    highlights: ['Custom VPC Design', 'Auto-scaling EC2', 'Multi-AZ Database', 'S3 Lifecycle Policies', 'Bastion Host Security', 'EFS Shared Storage'],
  },
  {
    title: 'Automated Web Testing & CI/CD Integration',
    description: 'Streamlined testing workflows using Selenium, reducing deployment errors by 25%. Integrated automated tests into Jenkins pipelines for improved release cycles.',
    longDescription: 'Developed a comprehensive automated testing framework using Selenium to identify UI/UX defects and streamline testing workflows. Collaborated with developers to integrate automated tests into Jenkins CI/CD pipelines, significantly improving release cycle efficiency. Gained hands-on experience with CI/CD principles, troubleshooting, and cross-team collaboration.',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80',
    tags: ['Selenium', 'Jenkins', 'Python', 'CI/CD', 'Testing', 'Automation'],
    category: 'DevOps',
    github: 'https://github.com/',
    featured: true,
    highlights: ['25% Error Reduction', 'Jenkins Integration', 'Automated UI Testing', 'CI/CD Pipeline'],
  },
  {
    title: 'Lakeridge Health - Hospital Management System',
    description: 'Full-stack healthcare management platform with patient records, appointments, billing, and admin dashboard. Built with modern technologies for seamless hospital operations.',
    longDescription: 'Designed and implemented a comprehensive healthcare management system handling patient records, medical history, appointments, and billing operations. Built advanced features including user authentication, appointment scheduling, patient data management, and billing system. Implemented responsive design for all devices with modern UI/UX principles. Features include admin dashboard for hospital staff management and data analytics capabilities.',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80',
    tags: ['Full Stack', 'React', 'Database Design', 'Authentication', 'Dashboard', 'Responsive Design'],
    category: 'Full Stack',
    github: 'https://github.com/jeel3405/Lakeridge-Health',
    live: 'https://lakeridge-health.vercel.app/',
    featured: true,
    highlights: ['Patient Management', 'Appointment Scheduling', 'Billing System', 'Admin Dashboard', 'Responsive Design', 'Data Security'],
  },
  {
    title: 'Harvest Hub',
    description: 'Full-stack farm-to-consumer marketplace where farmers list produce directly and consumers buy without middlemen, powered by role-based access control and CMS-driven content.',
    longDescription: 'Built HarvestHub, a full-stack marketplace platform connecting local farmers directly with consumers for transparent produce discovery and ordering. Implemented RBAC with three roles (consumer, farmer, and admin) to manage dashboard access and workflows securely. Integrated Contentful to manage and serve product images/content dynamically, while MongoDB handles user/account data and platform records. Deployed the frontend to Netlify with a responsive React interface and Node.js backend services.',
    image: '/Harvesthub.png',
    tags: ['React', 'Node.js', 'RBAC', 'Contentful', 'MongoDB', 'Netlify'],
    category: 'Full Stack',
    github: 'https://github.com/Nirmal6120/HarvestHub',
    live: 'https://harvesthub-platform.netlify.app/',
    featured: true,
    highlights: ['Farmer-Consumer Marketplace', '3-Role RBAC (Consumer/Farmer/Admin)', 'Contentful CMS Integration', 'MongoDB User & Account Storage', 'Netlify Deployment', 'Responsive Full-Stack UI'],
  },
  {
    title: 'Elite Motors',
    description: 'A modern car dealership website built with Next.js, featuring dynamic inventory display, responsive design, and seamless user experience for vehicle browsing.',
    longDescription: 'Developed a professional car dealership web application using Next.js framework. The website showcases vehicle inventory with detailed specifications, high-quality images, and an intuitive browsing experience. Features include responsive design for all devices, dynamic content loading, and modern UI/UX principles.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    tags: ['Next.js', 'React', 'JavaScript', 'CSS', 'Responsive Design'],
    category: 'Full Stack',
    github: 'https://gitlab.com/KirtanP23/Assignment_1/-/tree/master/Assignment_1/assignment_1-nextjs?ref_type=heads',
    live: 'https://elite-motors-002.netlify.app/',
    featured: false,
    highlights: ['Next.js Framework', 'Responsive Design', 'Dynamic Content', 'Modern UI/UX'],
  },
  {
    title: 'Portfolio Website',
    description: 'Modern, responsive portfolio website built with React, featuring smooth animations, glassmorphism design, and dynamic content loading.',
    longDescription: 'Designed and developed a personal portfolio website showcasing projects and skills. Features include smooth scroll animations, responsive design, and modern UI/UX principles. The site includes project showcases, skills display, experience timeline, and contact section with interactive animations.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    category: 'Frontend',
    github: 'https://github.com/jeel3405/Portfolio',
    live: 'https://jeel-patel-3405.netlify.app/',
    featured: false,
    highlights: ['Responsive Design', 'Smooth Animations', 'Modern UI/UX', 'Performance Optimized'],
  },
]

const categories = ['All', 'Cloud', 'DevOps', 'Full Stack', 'Frontend', 'Database']

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 modal-overlay" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative modal-content rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-dark-500/50 to-transparent" />
          {project.featured && (
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-primary-500 to-secondary-400 text-white text-xs font-semibold">
                <Star className="w-3 h-3" />
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-14rem)]">
          <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-400 mb-4">
            {project.category}
          </span>
          <p className="text-gray-300 mb-6 leading-relaxed">{project.longDescription}</p>

          {/* Highlights */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Key Highlights</h4>
            <div className="grid grid-cols-2 gap-2">
              {project.highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-2 text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary-400" />
                  {highlight}
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="skill-tag px-3 py-1 rounded-full text-xs text-primary-300">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 btn-secondary py-3 rounded-xl text-center text-primary-400 font-medium inline-flex items-center justify-center gap-2"
            >
              <Github className="w-5 h-5" />
              View Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-primary py-3 rounded-xl text-center text-white font-medium inline-flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-5 h-5" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const ProjectCard = ({ project, index, onClick }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => onClick(project)}
      className="group relative project-card glass-card rounded-2xl overflow-hidden cursor-pointer"
    >
      {/* Featured Badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.3, type: 'spring' }}
            className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-primary-500 to-secondary-400 text-white text-xs font-semibold shadow-lg"
          >
            <Star className="w-3 h-3" />
            Featured
          </motion.div>
        </div>
      )}

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="project-card-image w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-dark-500/30 to-transparent" />
        
        {/* Overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-dark-500/70">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white"
          >
            <ArrowUpRight className="w-6 h-6" />
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">
              {project.category}
            </span>
            <h3 className="text-xl font-bold text-white mt-1 group-hover:text-secondary-400 transition-colors">
              {project.title}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-dark-400 flex items-center justify-center text-gray-500 group-hover:text-primary-400 transition-colors">
            <Folder className="w-5 h-5" />
          </div>
        </div>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-dark-400 text-gray-400"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-dark-400 text-gray-500">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <Folder className="w-4 h-4" />
            My Work
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-secondary-400 mx-auto rounded-full" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            A selection of projects I've worked on, showcasing my skills in web development,
            database engineering, and automation.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-400 text-white shadow-lg shadow-primary-500/25'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                onClick={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 btn-secondary px-8 py-4 rounded-xl text-primary-400 font-semibold"
          >
            <Github className="w-5 h-5" />
            View All on GitHub
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
