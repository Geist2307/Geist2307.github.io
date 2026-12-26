import { IconName } from '../ui/icon';

/**
 * Text of the home page. Edit the strings here; the layout picks them up.
 * `about.body` may use <strong>…</strong> for emphasis, and `about.title`
 * <mark>…</mark> for the highlighted words.
 */
export const home = {
  hero: {
    nameLines: ['Andrei-Ioan', 'Bleahu'],
    tagline: 'Creating robust AI products.',
    photo: 'AI.jpg',
    photoAlt: 'Andrei-Ioan Bleahu',
  },

  about: {
    eyebrow: 'AI Product Engineer',
    title: 'My journey from Physics to <mark>building AI products</mark>',
    body: `As a teenager I had a curious nature. Believing that physics is key to understanding our world, I started out by distinguishing  myself in Romania's <strong>National Physics Olympiads</strong>. Then, I trained as a physicist at Southampton, and after completing a master in Semiotics, 
    I joined the University of Tartu as a <strong>Junior Research Fellow</strong>  in computational imaging.
     Publishing in peer-reviewed optics journals meant solving real technical challenges, but the results were interesting for restricted academic audiences. I wanted to use my skills to reach real customers, so I pivoted fully into data science by completing an <strong>MSc with Distinction at the University of St Andrews</strong>. 
     My dissertation was a very useful engineering exercise in Machine Learning, as I implemented and evaluated  Bayesian Neural Networks, discovering that they can be compressed up to <strong>90%</strong> by using Bayesian rather than Frequentist methods.  Practically, this means smaller, more efficient models with no significant loss of performance.
     My education in Data Science and Machine Learning allowed to pursue real engineering roles in industry, and today I am very fortunate to build AI products at Tanuma by Rendin. combining my passion for AI with my desire to bringing reliable renovation assitants to every home.`,
  },

  timeline: {
    label: 'Career path',
    title: 'The Journey So Far',
    /** The two steps of the wheel, and what they say at either end. */
    laterLabel: 'Later',
    earlierLabel: 'Earlier',
    atLatest: 'Latest step',
    atStart: 'Where it started',
    /** The items are listed oldest first; the page opens on the last one. */
    items: [
      {
        icon: 'award',
        period: '2009 – 2013',
        title: 'National Physics Olympiads',
        place: 'Romania',
        description:
          'Consistently ranked top 10 nationally per year group; twice selected among the top 20 students of all years eligible to represent Romania internationally — placing in the top 0.25% of my generation in Physics.',
        badge: '',
      },
      {
        icon: 'graduation',
        period: '2014 – 2019',
        title: 'MPhys Physics',
        place: 'University of Southampton',
        description:
          'Integrated Masters in Physics (2:1). Final-year project with the Optoelectronics Research Centre: experimental analysis of Hollow-Core fibres for phase stability in Quantum Repeater Architectures -- awarded first-class honours (71%) for this project, and a strong 2.1 overall for my degree.',
        badge: '2:1 Honours',
      },
      {
        icon: 'message',
        period: '2020 – 2022',
        title: 'MA Semiotics',
        place: 'University of Tartu',
        description:
          'Semiotics is the study of logic, signs and communication. In retrospect, studying semiotics seems less like a detour and more like an essential stepping stone: building great products in the age of AI requires more than technical acumen — it takes the ability to understand the systems of language and thought that make for good customer experiences.',
        badge: 'Grade B',
      },
      {
        icon: 'eye',
        period: 'Aug 2022 – Jul 2023',
        title: 'Junior Research Fellow — Computational Imaging',
        place: 'University of Tartu, Physics Dept.',
        description:
          'Developed the Lucy-Richardson-Rosen deconvolution algorithm; improved I-COACH and FINCH holographic techniques. First author on two peer-reviewed papers. Presented at SPIE Photonics Europe 2023 (Prague). Co-organised a 48-hr Computational Imaging Hackathon. Secured a French Government bursary to collaborate with the SINGULAR group at the University of Bordeaux.',
        badge: '2 publications · 1st author',
      },
      {
        icon: 'star',
        period: '2023 – 2025',
        title: 'MSc Data Science',
        place: 'University of St Andrews',
        description:
          'Graduated with Distinction (highest classification), GPA 18.1/20. Dissertation: Practical Bayesian Neural Networks that can be compressed up to 90% with no significant accuracy loss which opens the posibility of deplyoment on edge devices. End-to-end ML workflows with PyTorch, PySpark, and Scikit-Learn on real, anonymized datasets. In CS5959 (End-to-End Machinbe Learning) and CS5939 (Data-Driven Systems) I created end-to-end workflow for the full ML cicle, from problem definition and EDA to tuning models and deploying them',
        badge: "Distinction · Dean's List ×2",
      },
      {
        icon: 'chart',
        period: 'Sept 2025 – Jan 2026',
        title: 'Data Analyst',
        place: 'Car Rental Gateway · Tartu, Estonia',
        description:
          'Designed reporting workflows via Python and SQL for car rental KPI monitoring, built to be reproducible and auditable.',
        badge: '',
      },
      {
        icon: 'cpu',
        period: 'Feb 2026 – Apr 2026',
        title: 'AI Engineer (Contributor)',
        place: 'Maxibook · Early-stage startup, remote',
        description:
          "Designed and implemented several core components of Maxibook's platform, particularly the AI engine behind its adaptive learning capabilities, including an end-to-end evaluation pipeline focused on prompt and hyperparameter tuning.",
        badge: '',
      },
      {
        icon: 'home',
        period: 'Jun 2026 – Present',
        title: 'AI Product Engineer',
        place: 'Rendin · Tallinn, Estonia',
        description:
          'Designed and build the AI agents at the core of the Tanuma product, balancing cost, latency and intelligence. I report directly to the CTO and work closely with co-founders on the main product. Gave the internal property assistant that Operations relies on financial and book-keeping tools and the ability to ask for clarification, with deterministic retrieval that eliminated duplicate costs and hallucination. Built the tanuma furniture search tool for the main agent with the co-founders. Designed and implemented the AI consultation workflow — from video consultation to clean, well-vetted quotes — from first prototype to production.',
        badge: 'Present',
      },
    ] as TimelineItem[],
  },

  skills: {
    label: 'Technical toolkit',
    title: 'Skills & Technologies',
    groups: [
      {
        icon: 'activity',
        name: 'Bayesian & Probabilistic ML',
        tags: ['Bayesian Neural Nets', 'Fixed Basis Expansion', 'Bayesian Logistic Rregression'],
      },
      {
        icon: 'layers',
        name: 'Deep Learning',
        tags: ['PyTorch', 'CNNs', 'GANs', 'YOLO', 'Transformers', 'AutoEncoders'],
      },
      {
        icon: 'chart',
        name: 'Classical ML & Data',
        tags: ['Scikit-Learn', 'PySpark', 'Pandas', 'NumPy', 'Dash', 'Plotly'],
      },
      {
        icon: 'image',
        name: 'Computer Vision',
        tags: ['Image reconstruction', 'Deconvolution', 'Holography', 'MATLAB'],
      },
      {
        icon: 'code',
        name: 'Programming',
        tags: ['Python', 'Julia', 'MATLAB', 'SQL', 'Git'],
      },
      {
        icon: 'message',
        name: 'Communication',
        tags: ['Stakeholder reporting', 'Conference talks', 'Workshop facilitation'],
      },
    ] as SkillGroup[],
  },

  publications: {
    label: 'Research',
    title: 'Peer-Reviewed Publications',
    linkLabel: 'Read',
    items: [
      {
        journal: 'Optics Express',
        title: 'First-authored paper on computational holographic imaging',
        meta: 'Optics Express, Vol. 31, Issue 16 · 2023',
        url: 'https://opg.optica.org/oe/fulltext.cfm?uri=oe-31-16-26120&id=535384',
      },
      {
        journal: 'Results in Physics',
        title: 'First-authored paper on image reconstruction algorithms',
        meta: 'Results in Physics · 2023',
        url: 'https://www.sciencedirect.com/science/article/pii/S2211379723006320',
      },
    ],
  },
};

export interface TimelineItem {
  icon: IconName;
  period: string;
  title: string;
  place: string;
  description: string;
  /** Leave empty for no badge. */
  badge: string;
}

export interface SkillGroup {
  icon: IconName;
  name: string;
  tags: string[];
}
