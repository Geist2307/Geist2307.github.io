import { IconName } from '../ui/icon';

/**
 * Text of the Projects page. The open-source cards are loaded live from
 * GitHub; the private projects are listed here.
 */
export const projects = {
  header: {
    eyebrow: 'Open Source and professional/proprietary work',
    title: 'Personal Projects',
    subtitle:
      'Open source projects pulled live from Github. Private projects listed( code not available)',
  },

  openSource: {
    filterLabel: 'Filter',
    allLabel: 'All',
    loading: 'Loading projects from GitHub…',
    empty: 'No projects found yet — check back soon.',
    emptyTopic: 'No projects with this topic yet.',
    error: "Couldn't load projects right now.",
    errorLink: 'View on GitHub',
    cardLink: 'View on GitHub',
    /** Repositories that never appear in the grid. */
    excluded: ['Geist2307.github.io', 'Geist2307', 'DS-Tutorials'],
  },

  private: {
    label: 'Professional & Coursework',
    title: 'Private Projects',
    subtitle:
      'Code is private or proprietary. Architecture and approach available to verified employers.',
    items: [
      {
        icon: 'cpu',
        language: 'Python',
        name: 'ATLAS Pipeline — Maxibook',
        description:
          'As a contributor to early-stage Maxibook, I built a 6-service production AI pipeline for knowledge extraction. The pipeline builds a comprehensive knowledge base starting from user intent. Includes an end-to-end orchestrator with step caching and retry logic. Built with FastAPI, LangChain, Pydantic, Tavily search, and LLM-as-a-judge evaluation. Deployed on AWS EC2 via systemd.',
        topics: ['RAG', 'FastAPI', 'LangChain', 'AWS EC2', 'LLM-as-a-judge', 'production'],
        note: 'Private codebase',
      },
      {
        icon: 'monitor',
        language: 'Python',
        name: 'Distributed Object Detection — CS5939',
        description:
          'Cloud-Edge system architecture for real-time object detection across two university VMs. Flask API serving YOLO on a cloud node; edge client with a live Dash dashboard on a second node. Includes an automated experiment runner collecting performance results across configurations.',
        topics: ['YOLO', 'Flask', 'client-server', 'distributed-systems', 'computer-vision', 'Dash'],
        note: 'University coursework — code available to verified employers',
      },
      {
        icon: 'send',
        language: 'Python',
        name: 'End-to-end ML pipeline',
        description:
          'EDA, ML model selection, experiments and deployment. Deployment is based on command-line serving of pre-trained Random Forest models via argparse and joblib. Accepts JSON input, routes to the correct stacked model based on cycle count, and returns predictions as JSON. A clean example of wrapping a pickled model in a deployable CLI interface.',
        topics: ['scikit-learn', 'deployment', 'CLI', 'Random Forest', 'JSON API'],
        note: 'University coursework — code available to verified employers',
      },
      {
        icon: 'map',
        language: 'Python',
        name: 'London Fire Brigade — Geospatial Analysis',
        description:
          'Loaded and pre-processed real London Fire Brigade incident data using PySpark, then built a Folium choropleth map visualising fire incident density across London boroughs. Combines distributed data processing with interactive geospatial visualisation.',
        topics: ['PySpark', 'Folium', 'geospatial', 'choropleth', 'data-engineering'],
        note: 'University coursework — code available to verified employers',
      },
    ] as PrivateProject[],
  },

  githubPrompt: {
    text: 'Want to see everything, including works in progress?',
    linkLabel: 'View all on GitHub',
  },
};

export interface PrivateProject {
  icon: IconName;
  language: string;
  name: string;
  description: string;
  topics: string[];
  note: string;
}

/** GitHub's language colours, for the dot beside a project's language. */
export const languageColors: Record<string, string> = {
  Python: '#3572A5',
  'Jupyter Notebook': '#DA5B0B',
  Julia: '#a270ba',
  R: '#198CE7',
  MATLAB: '#e16737',
  JavaScript: '#f1e05a',
  TypeScript: '#2b7489',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  C: '#555555',
  'C++': '#f34b7d',
  Java: '#b07219',
};
