import { IconName } from '../ui/icon';

/** Text of the Education page. Edit the strings here; the layout picks them up. */
export const education = {
  header: {
    eyebrow: 'Academic Background',
    title: 'Education',
    subtitle: 'All completed degrees.',
  },
  modulesLabel: 'Key Modules',
  degrees: [
    {
      title: 'MSc in Data Science',
      result: 'Distinction · 18.1 / 20',
      university: 'University of St Andrews',
      period: 'Sep 2023 – Sep 2025',
      honour: "Dean's List × 2",
      modules: [
        'End-to-end Machine Learning',
        'ML Algorithms',
        'Numeric Optimisation',
        'Data-Driven Systems',
      ],
      thesis: {
        label: 'Dissertation',
        title: 'Practical Variational Inference of Bayesian Neural Networks',
        grade: 'Grade: 18 / 20',
      },
      documents: [
        { label: 'View Transcript', path: 'transcripts/StAndrews_DS.pdf', icon: 'file', download: false },
        { label: 'Degree Certificate', path: 'transcripts/StAndrews_DC.pdf', icon: 'file', download: false },
        {
          label: 'Download Dissertation',
          path: 'assets/Andrei_Bleahu_Dissertation.pdf',
          icon: 'download',
          download: true,
        },
      ],
    },
    {
      title: 'MPhys in Physics',
      result: '2:1 Honours',
      university: 'University of Southampton',
      period: 'Oct 2014 – Jul 2019',
      honour: '',
      modules: [
        'Linear Algebra II',
        'Vector Calculus & Complex Variables',
        'Signal Processing',
        'Computer Techniques in Physics',
      ],
      thesis: {
        label: 'Final Year Project',
        title: 'Application of Hollow-Core Fibres in Quantum Repeater Architectures',
        grade: 'Grade: 71% (First Class)',
      },
      documents: [
        { label: 'Diploma Supplement', path: 'transcripts/Southampton_DS.pdf', icon: 'file', download: false },
        { label: 'Degree Certificate', path: 'transcripts/Southampton_DC.pdf', icon: 'file', download: false },
      ],
    },
  ] as Degree[],
};

export interface Degree {
  title: string;
  result: string;
  university: string;
  period: string;
  /** Leave empty for none. */
  honour: string;
  modules: string[];
  thesis: { label: string; title: string; grade: string };
  documents: { label: string; path: string; icon: IconName; download: boolean }[];
}
