export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform with user authentication, product management, and payment integration.',
    image: '/project-placeholder-1.jpg',
    techStack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Stripe'],
    link: 'https://example.com',
    github: 'https://github.com/example'
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates and team collaboration features.',
    image: '/project-placeholder-2.jpg',
    techStack: ['React', 'Redux', 'Firebase', 'Tailwind CSS'],
    link: 'https://example.com',
    github: 'https://github.com/example'
  },
  {
    id: '3',
    title: 'Weather Dashboard',
    description: 'A beautiful weather dashboard with location-based forecasts and interactive maps.',
    image: '/project-placeholder-3.jpg',
    techStack: ['Vue.js', 'TypeScript', 'OpenWeather API', 'Chart.js'],
    link: 'https://example.com',
    github: 'https://github.com/example'
  },
  {
    id: '4',
    title: 'Social Media Dashboard',
    description: 'An analytics dashboard for social media accounts with data visualization and reporting.',
    image: '/project-placeholder-4.jpg',
    techStack: ['React', 'Next.js', 'D3.js', 'PostgreSQL'],
    link: 'https://example.com',
    github: 'https://github.com/example'
  },
  {
    id: '5',
    title: 'Portfolio Website',
    description: 'A responsive portfolio website with smooth animations and modern design.',
    image: '/project-placeholder-5.jpg',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    link: 'https://example.com',
    github: 'https://github.com/example'
  },
  {
    id: '6',
    title: 'Blog Platform',
    description: 'A modern blog platform with markdown support, commenting system, and SEO optimization.',
    image: '/project-placeholder-6.jpg',
    techStack: ['Next.js', 'TypeScript', 'MDX', 'Prisma', 'Vercel'],
    link: 'https://example.com',
    github: 'https://github.com/example'
  }
];
