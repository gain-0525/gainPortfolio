export type Project = {
  title: string;
  service?: string;
  context?: string;
  role: string;
  description: string;
  image: string;
  buttonText?: string;

  period?: string;
  team?: string;
  stacks?: string[];
  contributions?: string[];

  troubleshooting?: {
    problem: string;
    solution: string;
    result?: string;
  }[];

  links: {
    demo: string;
    github: string;
    npm?: string;
  };

  highlights: string[];

  details?: {
    image: string;
    description: string;
  }[];
};
