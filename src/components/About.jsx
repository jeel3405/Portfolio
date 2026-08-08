import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Code2, Database, Globe, Cloud, Server, TestTube, Sparkles } from 'lucide-react'

const skills = [
  {
    category: 'AI/ML & Generative AI',
    icon: Cloud,
    color: 'from-orange-500 to-orange-400',
    items: [
      { name: 'PyTorch / TensorFlow', level: 88 },
      { name: 'Scikit-learn / XGBoost', level: 90 },
      { name: 'Transformers / Hugging Face', level: 86 },
      { name: 'LangChain / LlamaIndex', level: 87 },
      { name: 'RAG / Prompt Engineering', level: 89 },
    ],
  },
  {
    category: 'AI Systems & Serving',
    icon: Server,
    color: 'from-primary-500 to-primary-400',
    items: [
      { name: 'FastAPI / Flask Model APIs', level: 90 },
      { name: 'Real-time Inference APIs', level: 89 },
      { name: 'Batch & Streaming Inference', level: 86 },
      { name: 'FAISS / Pinecone / Weaviate', level: 84 },
      { name: 'Feature Stores / AI Pipelines', level: 82 },
    ],
  },
  {
    category: 'Programming & Backend',
    icon: Code2,
    color: 'from-secondary-500 to-secondary-400',
    items: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 85 },
      { name: 'SQL / Bash', level: 86 },
      { name: 'REST APIs / Microservices', level: 89 },
      { name: 'Kafka / RabbitMQ / Redis', level: 84 },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    icon: Globe,
    color: 'from-accent-500 to-accent-400',
    items: [
      { name: 'AWS (SageMaker, Lambda, EC2, S3)', level: 88 },
      { name: 'Docker / Kubernetes / EKS', level: 86 },
      { name: 'Terraform / Serverless', level: 82 },
      { name: 'Distributed Systems / Load Balancing', level: 84 },
    ],
  },
  {
    category: 'MLOps & LLMOps',
    icon: Database,
    color: 'from-green-500 to-green-400',
    items: [
      { name: 'MLflow / Model Versioning', level: 87 },
      { name: 'CI/CD (GitHub Actions, Jenkins)', level: 85 },
      { name: 'Prometheus / Grafana / ELK', level: 82 },
      { name: 'Drift Detection / Experiment Tracking', level: 81 },
    ],
  },
  {
    category: 'Data & Security',
    icon: TestTube,
    color: 'from-purple-500 to-purple-400',
    items: [
      { name: 'PostgreSQL / MongoDB / Redis', level: 86 },
      { name: 'ETL Pipelines / Data Modeling', level: 84 },
      { name: 'OAuth2 / JWT / RBAC', level: 82 },
      { name: 'Scalable System & API Design', level: 86 },
    ],
  },
]

const SkillCircle = ({ level, size = 100, inView }) => {
  const circumference = 2 * Math.PI * 42
  const offset = circumference - (level / 100) * circumference

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r="42"
          fill="none"
          stroke="rgba(99, 102, 241, 0.1)"
          strokeWidth="8"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r="42"
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={inView ? { strokeDashoffset: offset } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xl font-bold gradient-text">{level}%</span>
      </div>
    </div>
  )
}

const SkillCard = ({ category, icon: Icon, items, color, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card rounded-2xl p-6 group"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} bg-opacity-20 flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h4 className="text-lg font-semibold text-white">{category}</h4>
      </div>
      <div className="space-y-4">
        {items.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-300 font-medium">{skill.name}</span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="text-secondary-400 font-semibold"
              >
                {skill.level}%
              </motion.span>
            </div>
            <div className="h-2 bg-dark-400 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.level}%` } : {}}
                transition={{ duration: 1, delay: index * 0.1 + i * 0.1, ease: 'easeOut' }}
                className="h-full progress-bar rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [bioRef, bioInView] = useInView({ triggerOnce: true, threshold: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <Sparkles className="w-4 h-4" />
            Get to know me
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-secondary-400 mx-auto rounded-full" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            Passionate about turning ideas into reality through code
          </p>
        </motion.div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Left Column - Bio */}
          <motion.div
            ref={bioRef}
            initial={{ opacity: 0, x: -50 }}
            animate={bioInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-10 h-1 bg-gradient-to-r from-primary-500 to-secondary-400 rounded-full" />
              Who I Am
            </h3>
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>
                I'm an aspiring <span className="text-primary-400 font-medium">Software & Systems Developer</span> currently pursuing my Advanced
                Diploma in Computer Programming & Analysis at Durham College with a <span className="text-secondary-400 font-semibold">GPA of 4.53/5.0</span>.
              </p>
              <p>
                With hands-on experience in <span className="text-secondary-400">full-stack web development</span>, <span className="text-secondary-400">database engineering</span>,
                and <span className="text-secondary-400">mainframe COBOL programming</span>, I bring a diverse skill set to every project I work on.
              </p>
              <p>
                I'm passionate about designing responsive user interfaces, building data-driven
                applications, automating testing workflows, and optimizing system performance.
              </p>
            </div>

            {/* Featured Skills Circles */}
            <div className="mt-10 flex flex-wrap gap-8 justify-center lg:justify-start">
              {[
                { name: 'Frontend', level: 90 },
                { name: 'Backend', level: 80 },
                { name: 'Database', level: 85 },
              ].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={bioInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <SkillCircle level={skill.level} inView={bioInView} />
                  <p className="mt-3 text-sm font-medium text-gray-400">{skill.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={bioInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl border-2 border-primary-500/20" />
              <div className="absolute -bottom-4 -left-4 w-full h-full rounded-3xl border-2 border-secondary-500/20" />
              
              {/* Main Card */}
              <div className="relative glass rounded-3xl p-8 overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-500/20 to-transparent rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-secondary-500/20 to-transparent rounded-full blur-2xl" />
                
                <div className="relative text-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-500 to-secondary-400 flex items-center justify-center shadow-2xl shadow-primary-500/30"
                  >
                    <span className="text-6xl font-bold text-white">JP</span>
                  </motion.div>
                  <h4 className="text-2xl font-bold text-white mb-2">Jeel Patel</h4>
                  <p className="text-secondary-400 font-medium mb-6">Software Developer</p>
                  
                  {/* Quick Info */}
                  <div className="space-y-3 text-left">
                    {[
                      { label: 'Location', value: 'Ontario, Canada' },
                      { label: 'Education', value: 'Durham College' },
                      { label: 'Focus', value: 'Full-Stack Development' },
                    ].map((info) => (
                      <div key={info.label} className="flex justify-between items-center py-2 border-b border-white/5">
                        <span className="text-gray-500 text-sm">{info.label}</span>
                        <span className="text-gray-300 text-sm font-medium">{info.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => (
            <SkillCard key={skill.category} {...skill} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
