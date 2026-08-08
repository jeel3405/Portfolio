import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Briefcase, Calendar, ChevronRight, Award } from 'lucide-react'

const workExperiences = [
  {
    title: 'AI Software Engineer',
    organization: 'Northern Trust, Canada',
    period: 'Jan 2026 – Present',
    location: 'Canada',
    description: [
      'Designed and deployed AI-powered credit risk scoring microservices using Python, XGBoost, Scikit-learn, FastAPI, and REST APIs for real-time loan decisioning.',
      'Engineered feature engineering and distributed inference pipelines processing 2,500+ financial transactions weekly, improving prediction accuracy and reducing false positives.',
      'Developed LLM-powered document intelligence services using LangChain, Hugging Face Transformers, and RAG for compliance verification and fraud detection across 300+ reports per week.',
      'Implemented Explainable AI capabilities using SHAP and LIME to improve model transparency, regulatory compliance, and auditability.',
      'Built FAISS-based semantic search services with vector embeddings, reducing document retrieval latency by 60% and enabling sub-30-second contextual search.',
      'Established end-to-end MLOps pipelines on AWS SageMaker with Docker, Kubernetes, MLflow, GitHub Actions, Prometheus, and Grafana for deployment, monitoring, and drift detection.',
    ],
    icon: Briefcase,
    color: 'from-secondary-500 to-secondary-400',
  },
  {
    title: 'Software Engineer Intern',
    organization: 'Coforge, Canada',
    period: 'Aug 2025 – Nov 2025',
    location: 'Canada',
    description: [
      'Developed AI-powered risk prediction services using Python, XGBoost, FastAPI, and REST APIs across 250K+ transaction records.',
      'Implemented event-driven pipelines with Apache Kafka for high-throughput feature ingestion and low-latency model inference.',
      'Built and optimized fraud detection models using Isolation Forest, XGBoost, and PyTorch across 3M+ simulated financial events.',
      'Created LLM-powered knowledge retrieval applications using LangChain, vector embeddings, and semantic search with secure API endpoints.',
      'Integrated AI models into backend microservices and improved testing, API performance, and deployment reliability in Agile workflows.',
    ],
    icon: Briefcase,
    color: 'from-primary-500 to-primary-400',
  },
  {
    title: 'Software Engineer Intern',
    organization: 'HCL Tech, Canada',
    period: 'Feb 2025 – May 2025',
    location: 'Canada',
    description: [
      'Developed document intelligence pipelines using OpenCV, TensorFlow, Keras CNNs, and Scikit-learn to process 1,200+ financial documents daily.',
      'Implemented RAG pipelines using LangChain, FAISS, and vector embeddings for low-latency retrieval of enterprise financial knowledge.',
      'Built time-series forecasting models with LSTM and Prophet for liquidity forecasting and FX risk analysis, reducing simulation runtime from 6 hours to 40 minutes.',
      'Optimized predictive analytics with Random Forest, Gradient Boosting, and LightGBM across 800+ macroeconomic simulations.',
      'Supported MLOps workflows with MLflow, Docker, and GitHub Actions, reducing manual reporting effort by 75%.',
    ],
    icon: Briefcase,
    color: 'from-accent-500 to-accent-400',
  },
]

const WorkExperienceCard = ({ item, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-56 h-56 bg-gradient-to-br from-secondary-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-primary-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[auto,1fr] lg:items-start">
        <div className="flex lg:flex-col items-center lg:items-start gap-4">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
            <item.icon className="w-6 h-6 text-white" />
          </div>
          <div className="hidden lg:block w-0.5 flex-1 min-h-24 bg-gradient-to-b from-secondary-500/60 to-transparent ml-7" />
        </div>

        <div>
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${item.color} bg-opacity-10 text-white mb-2`}>
                Work Experience
              </span>
              <h3 className="text-2xl font-bold text-white">{item.title}</h3>
              <p className="text-secondary-400 font-medium">{item.organization}</p>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-2">
              <div className="flex items-center gap-2 text-gray-400 text-sm glass px-3 py-1.5 rounded-lg">
                <Calendar className="w-4 h-4" />
                {item.period}
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                {item.location}
              </div>
            </div>
          </div>

          <ul className="space-y-3">
            {item.description.map((desc, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.35 + i * 0.1 }}
                className="flex items-start gap-3 text-gray-300"
              >
                <ChevronRight className="w-4 h-4 text-secondary-400 mt-1 flex-shrink-0" />
                <span>{desc}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

const WorkExperience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="work-experience" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <Award className="w-4 h-4" />
            Professional Experience
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-secondary-400 mx-auto rounded-full" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            Industry experience building production AI platforms, intelligent microservices, and cloud-native ML systems
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary-500/60 to-transparent" />
          <div className="space-y-8">
            {workExperiences.map((item, index) => (
              <WorkExperienceCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkExperience
