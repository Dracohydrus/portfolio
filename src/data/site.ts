// Short lists used on the page. Longer write-ups live in src/content/.

export const person = {
  name: 'Kris Adams',
  headline: 'I move software teams onto better systems.',
  intro:
    'I’m a senior software engineer in Ontario, Canada. I work across backend, infrastructure and frontend, and lately on making AI useful in real codebases.',
  links: [
    { label: 'GitHub', url: 'https://github.com/Dracohydrus' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kristopher-adams' },
  ],
};

export const moves = [
  { from: 'Subversion', to: 'Git' },
  { from: 'Manual releases', to: 'Automated deploys' },
  { from: 'Amazon ECS', to: 'Kubernetes' },
  { from: 'One container’s load', to: 'Twice the load' },
  { from: 'No AI setup', to: 'Shared AI context' },
];

export const ai = [
  { title: 'Context files', text: 'Writing context that is short, accurate and easy for a team to keep improving.' },
  { title: 'Many repos, one picture', text: 'Global context that lets assistants work across a multi-repo system.' },
  { title: 'Skills and hooks', text: 'Shared skills for repeated work, and simple hooks that run checks automatically.' },
  { title: 'Lower token use', text: 'Compacting context and tightening prompts to get more done with fewer tokens.' },
  { title: 'The right model for the job', text: 'Heavier models for planning and judgement, smaller ones and sub-agents for focused tasks.' },
  { title: 'AI code review', text: 'Every pull request that’s ready for review, or labelled for it, gets an automatic security and code review. People still approve and merge.' },
];

export const repos = [
  { name: 'terraform-basic-examples', text: 'Starter Terraform examples' },
  { name: 'autohotkey-scripts', text: 'Keyboard shortcuts for Windows and Mac' },
  { name: 'python-webscrape', text: 'Selenium stock checker, built to learn scraping' },
  { name: 'budget-tracking', text: 'Spending tracker, built to learn the MERN stack' },
  { name: 'crypto-app', text: 'Reads market prices from a public exchange API' },
  { name: 'simple-popup', text: 'A popup in plain JavaScript' },
];

export const education = {
  school: 'University of Windsor',
  detail: 'Bachelor’s degree in Computer Science, Applied Computing, 2013 to 2018',
};

export const skills = [
  { area: 'Backend', items: 'Python, FastAPI, Django, SQLAlchemy, PostgreSQL, MySQL, GraphQL' },
  { area: 'Frontend', items: 'React, TypeScript, Apollo Client, Tailwind CSS' },
  { area: 'Infrastructure', items: 'AWS, Kubernetes, ECS, Docker, Terraform, GitHub Actions, Jenkins' },
  { area: 'Operating systems', items: 'Linux, Windows with WSL, macOS' },
  { area: 'AI tooling', items: 'Claude, context design, skills, hooks, sub-agents' },
];
