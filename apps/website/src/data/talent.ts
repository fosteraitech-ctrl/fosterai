import courseBannerImage from '../assets/img/courses-banner.avif';
import technologyBannerImage from '../assets/img/technologies-banner.jpg';
import servicesBannerImage from '../assets/img/services-banner.avif';
import teamBannerImage from '../assets/img/teams-banner.jpg';

export const fallbackCourseImage = courseBannerImage;

export interface CourseCardData {
  id: string;
  title: string;
  desc: string;
  image: string;
  durationLabel: string;
  technologies: string[];
  price: number | null;
  startDateLabel: string | null;
  startDateValue: number;
}

// Shown only until real courses are added in the admin Course manager — every field here
// mirrors what the admin "Add Program" form actually captures (name, description, duration,
// technologies covered, price/stipend, start date), so the fallback and live data render identically.
export const fallbackCourses: CourseCardData[] = [
  {
    id: 'fallback-ai-ml',
    title: 'AI/ML Engineering Program',
    desc: 'Hands-on training in machine learning, model deployment, Python workflows, and AI project execution.',
    image: technologyBannerImage,
    durationLabel: '16 weeks',
    technologies: ['Python', 'Machine Learning', 'Model Deployment'],
    price: null,
    startDateLabel: '15 July 2026',
    startDateValue: new Date('2026-07-15').getTime(),
  },
  {
    id: 'fallback-mern',
    title: 'MERN Stack Developer Program',
    desc: 'Build scalable full-stack web applications using MongoDB, Express.js, React, and Node.js.',
    image: courseBannerImage,
    durationLabel: '14 weeks',
    technologies: ['React', 'Node.js', 'MongoDB'],
    price: null,
    startDateLabel: '22 July 2026',
    startDateValue: new Date('2026-07-22').getTime(),
  },
  {
    id: 'fallback-data-analytics',
    title: 'Data Analytics Program',
    desc: 'Learn data visualization, SQL, Python, dashboards, and business analytics through real datasets.',
    image: servicesBannerImage,
    durationLabel: '12 weeks',
    technologies: ['SQL', 'Python', 'Power BI'],
    price: null,
    startDateLabel: '29 July 2026',
    startDateValue: new Date('2026-07-29').getTime(),
  },
  {
    id: 'fallback-cloud',
    title: 'AWS & Cloud Engineering Program',
    desc: 'Gain practical experience with cloud infrastructure, deployment workflows, and DevOps fundamentals.',
    image: teamBannerImage,
    durationLabel: '10 weeks',
    technologies: ['AWS', 'CI/CD', 'DevOps'],
    price: null,
    startDateLabel: '5 August 2026',
    startDateValue: new Date('2026-08-05').getTime(),
  },
];

export const fallbackReviews = [
  { text: 'The internship gave me real product exposure and made me interview-ready.', college: 'ABES Engineering College', domain: 'Data Analytics', student: 'Student 1', image: '' },
  { text: 'Mentoring was practical, deep, and aligned to current industry workflows.', college: 'KIET Group of Institutions', domain: 'AWS DevOps', student: 'Student 2', image: '' },
  { text: 'I worked on deployable modules and learned professional engineering habits.', college: 'AKGEC', domain: 'MERN Stack', student: 'Student 3', image: '' },
];
