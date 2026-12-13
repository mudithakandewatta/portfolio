export interface Project {
  title: string
  description: string
  /** Filename (no extension) of an image in src/assets/projects/ — .png, .jpg, .jpeg, .webp, or .svg all work. */
  image: string
  tags: string[]
  github?: string
  demo?: string
  /** Link to a demo video (e.g. YouTube) — shown as "Demo video". */
  video?: string
  featured?: boolean
}

const GITHUB = 'https://github.com/Muditha-Sankalpa'

export const projects: Project[] = [
  {
    title: 'Brain Tumour MRI Classification',
    description:
      'Fine-tuned an ImageNet-pretrained ResNet-50 to classify brain MRI scans into 4 classes, reaching 94% test accuracy (macro F1 0.94) and benchmarked against a custom CNN, VGG-16 and EfficientNet-B0.',
    image: 'brain-tumour-mri',
    tags: ['Python', 'PyTorch', 'ResNet-50', 'Transfer Learning', 'scikit-learn'],
    github: `${GITHUB}/brain-tumour-mri-classification`,
    video: 'https://youtu.be/MhG18jIB7dY',
    featured: true,
  },
  {
    title: 'UniFind – Campus Lost & Found',
    description:
      'A moderated lost-and-found platform for the University of Colombo with RBAC, audit logging, an admin dashboard and a claims review workflow, backed by Git Flow and GitHub Actions CI.',
    image: 'campus-lost-and-found',
    tags: ['Node.js', 'Express.js', 'MongoDB Atlas', 'React 18', 'Vite', 'JWT', 'GitHub Actions'],
    github: `${GITHUB}/campus-lost-and-found`,
    featured: true,
  },
  {
    title: 'HealthLink – Smart Healthcare Platform',
    description:
      'A MERN healthcare platform built for a real client: patient management, appointment scheduling and doctor records, plus a Python ML doctor-recommendation API. Led a team of 4.',
    image: 'healthlink',
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Python (ML API)', 'JWT', 'Docker'],
    github: `${GITHUB}/HealthLink-Secure`,
    featured: true,
  },
  {
    title: 'Crop Disease Detection',
    description:
      'A CNN classifier for 38 crop diseases across 14 crops (87K+ images), deployed as a Streamlit app with confidence-aware predictions and a user feedback loop for continual fine-tuning.',
    image: 'crop-disease-detection',
    tags: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Streamlit', 'scikit-learn'],
    github: `${GITHUB}/crop-disease-detection`,
  },
  {
    title: 'RegressAI – Regression & ANOVA Engine',
    description:
      'A statistical engine built from first principles in Java (matrix-based OLS, ANOVA, diagnostics, stepwise selection) with a Spring AI agent that fits models through tool calling.',
    image: 'anova-engine',
    tags: ['Java', 'Spring Boot', 'Spring AI', 'Spring Data JPA', 'REST APIs'],
    github: `${GITHUB}/RegressAI`,
  },
  {
    title: 'MediShare – Medicine Redistribution Platform',
    description:
      'A platform connecting hospitals, clinics, pharmacies and NGOs to redistribute surplus and near-expiry medicine. Owned the Facility Registration & Profile Management module end-to-end.',
    image: 'medishare',
    tags: ['Java', 'Spring Boot', 'Spring Security (JWT)', 'Hibernate', 'MySQL', 'React'],
    github: `${GITHUB}/Medicine-Redistribution-System`,
  },
]
