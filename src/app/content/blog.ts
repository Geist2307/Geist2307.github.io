/** Text of the Data Science Corner page. Edit the strings here; the layout picks them up. */
export const blog = {
  header: {
    eyebrow: 'Tutorials & Notebooks',
    title: 'Data Science Corner',
    subtitle:
      'First-principles Bayesian ML — from the mathematics to working code, one notebook at a time.',
  },
  sectionLabel: 'Jupyter Notebooks',
  conceptsLabel: 'Concepts Covered',
  linkLabel: 'Open Notebook',
  sourceLabel: 'Source on GitHub',
  tutorials: [
    {
      title: 'Laplace Approximation for Logistic Regression',
      language: 'Python · Jupyter',
      description:
        'A ground-up implementation of the Laplace approximation applied to logistic regression — turning a point estimate into a full posterior distribution with minimal overhead.',
      concepts: [
        'Laplace Approximation',
        'Logistic Regression',
        'Posterior Estimation',
        'Bayesian Inference',
      ],
      /** The rendered notebook, served from public/notebooks. */
      page: 'notebooks/LaplaceApproximationLogisticRegression.html',
      url: 'https://github.com/Geist2307/DS-Tutorials/blob/master/Notebooks/LaplaceApproximationLogisticRegression.ipynb',
    },
    {
      title: 'Fixed Basis Regression & Variational Inference',
      language: 'Julia · Jupyter',
      description:
        'Synthetic univariate data is used as a playground to implement four inference methods entirely from first principles — with emphasis on translating mathematical derivations directly into code.',
      concepts: [
        'Maximum Likelihood (MLE)',
        'Maximum a Posteriori (MAP)',
        'Gibbs Sampling',
        'Mean Field Variational Inference',
        'Fixed Basis Functions',
      ],
      /** The rendered notebook, served from public/notebooks. */
      page: 'notebooks/FixedBasisRegression_Bayesian.html',
      url: 'https://github.com/Geist2307/DS-Tutorials/blob/master/Notebooks/FixedBasisRegression_Bayesian.ipynb',
    },
    {
      title: 'Bayesian Logistic Regression via Metropolis–Hastings',
      language: 'Python · Jupyter',
      description:
        'A real Kaggle dataset drives this end-to-end walkthrough: preprocessing for i.i.d. assumptions, a scratch-built binary logistic regression, full Bayesian uncertainty estimation, and a head-to-head comparison with the GLM package.',
      concepts: [
        'Metropolis–Hastings MCMC',
        'Data Preprocessing',
        'Binary Logistic Regression',
        'Uncertainty Estimation',
        'GLM Comparison',
      ],
      /** The rendered notebook, served from public/notebooks. */
      page: 'notebooks/BayesLogReg_Metropolis.html',
      url: 'https://github.com/Geist2307/DS-Tutorials/blob/master/Notebooks/BayesLogReg_Metropolis.ipynb',
    },
  ],
  comingSoon:
    'More notebooks on the way — Variational Autoencoders, Gaussian Processes, and Bayesian Neural Networks.',
  githubPrompt: {
    text: 'All notebooks are open source — browse or fork the full repo.',
    linkLabel: 'View DS-Tutorials on GitHub',
    url: 'https://github.com/Geist2307/DS-Tutorials',
  },
};
