// Import assets so Vite includes them in build (avoids broken /src paths on Netlify)
import kitchenImg from '../assets/kitchen.png';
import budgetImg from '../assets/budget.png';
import attendanceImg from '../assets/attendance.png';
import learningImg from '../assets/learning.png';

export const projects = [
  {
    slug: 'ai-kitchen-pantry',
    title: 'AI Kitchen Pantry',
    description:
      'Smart kitchen management system that tracks pantry items, suggests recipes based on available ingredients, and uses AI to reduce waste and optimize daily cooking.',
    tech: ['React', 'Spring Boot', 'SQL', 'AI/ML', 'AI Agent', 'n8n'],
    repo: 'https://github.com/example/ai-kitchen-pantry',
    external: 'https://aikitchenpantry.netlify.app/',
    image: kitchenImg,
  },
  {
    slug: 'budget-planner',
    title: 'Budget Planner',
    description:
      'Me and My Team developed full-stack budgeting application (React + Spring Boot) with expense categorization, monthly summaries, Dockerized deployment, and automated CI/CD via GitHub Actions.',
    tech: ['Spring Boot', 'React', 'MySQL', 'Tailwind', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/CharanTeja-6825/GIT-ACTIONS-DOCKER-SDP-DEVOPS',
    external: 'https://budgetplanner123.netlify.app/',
    image: budgetImg,
  },
  {
    slug: 'attendance-tracker',
    title: 'Attendance Tracker',
    description:
      'Built to replace the time-consuming manual attendance checks in Tier-3 colleges. Students can mark attendance in under 10 seconds, while the backend auto-calculates subject-wise percentages with customizable hours—giving instant, accurate insights.',
    tech: ['React', 'Firebase', 'TypeScript', 'Material-UI'],
    repo: 'https://github.com/mohaneswar123/AttendanceTrackerfront',
    external: 'https://attendanceinhand.netlify.app/',
    image: attendanceImg,
  },
  {
    slug: 'internship-project',
    title: 'Learning Path Integration',
    description:
      'Integrated a personalized Learning Path feature and completely rebuilt the company’s frontend for a modern, responsive, and user-friendly experience.',
    tech: ['React', 'SQL', 'Spring Boot', 'Tailwind', 'REST APIs'],
    repo: '',
    external: 'https://solvency.in/',
    image: learningImg,
  },
];
