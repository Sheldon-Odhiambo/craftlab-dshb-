
import { UserRole, PostType, WorkMode, OpportunityType, Organization, Student, Post, Opportunity, CandidateMatch } from './types';

export const MOCK_ORG: Organization = {
  id: 'org1',
  name: 'Kijana Amazing Tech Solutions',
  logo: 'https://picsum.photos/seed/tech/100/100',
  industry: 'Software & AI',
  location: 'San Francisco, CA',
  isVerified: true,
  mission: 'Empowering the next generation of engineers through hands-on learning.',
  workModes: [WorkMode.REMOTE, WorkMode.HYBRID],
  website: 'kamazing.io',
  contact: {
    name: 'Sarah Jenkins',
    email: 'kamazing@futuretch.io',
    phone: '+1 (555) 123-4567'
  },
  tags: ['Artificial Intelligence', 'SaaS', 'FinTech'],
  skillsGrown: ['React', 'Node.js', 'PyTorch', 'System Architecture'],
  followers: 1250,
  following: 84
};

export const MOCK_STUDENT: Student = {
  id: 'std1',
  name: 'Alex Rivera',
  avatar: 'https://picsum.photos/seed/alex/100/100',
  headline: 'Full Stack Developer | Aspiring AI Researcher',
  location: 'Boston, MA',
  completeness: 85,
  summary: 'Dedicated computer science student with a focus on web technologies and machine learning.',
  education: 'MIT, B.S. in Computer Science',
  skills: ['JavaScript', 'React', 'Python', 'Tailwind CSS'],
  interests: ['Open Source', 'UX Design', 'Cloud Computing'],
  availability: {
    start: '2024-06-01',
    end: '2024-08-31',
    hoursPerWeek: 40,
    mode: WorkMode.REMOTE,
    notes: 'Available for full-time summer internship.'
  },
  followers: 342,
  following: 156
};

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    authorId: 'org1',
    authorName: 'Kijana Amazing Tech Solutions',
    authorType: UserRole.ORGANIZATION,
    authorAvatar: 'https://picsum.photos/seed/tech/100/100',
    type: PostType.UPDATE,
    title: 'Just launched our new Open Source UI Kit!',
    content: 'We are excited to share our internal components with the community. Check it out on GitHub.',
    tags: ['OpenSource', 'DesignSystems', 'React'],
    likes: 45,
    comments: [],
    timestamp: new Date(Date.now() - 3600000)
  },
  {
    id: 'p2',
    authorId: 'std2',
    authorName: 'Emma Watson',
    authorType: UserRole.STUDENT,
    authorAvatar: 'https://picsum.photos/seed/emma/100/100',
    type: PostType.SHOWCASE,
    title: 'Visualizing Climate Data with D3.js',
    content: 'My latest project uses real-time NOAA data to show global temperature trends over the last decade.',
    tags: ['DataVis', 'D3', 'ClimateAction'],
    likes: 120,
    comments: [],
    timestamp: new Date(Date.now() - 7200000)
  }
];

export const CANDIDATE_MATCHES: CandidateMatch[] = [
  {
    studentId: 'std1',
    studentName: 'Alex Rivera',
    studentAvatar: 'https://picsum.photos/seed/alex/100/100',
    institution: 'MIT',
    topSkills: ['React', 'Python', 'JavaScript'],
    matchScore: 92,
    timelineFit: 'Fits',
    alignment: {
      matching: ['React', 'JavaScript', 'Tailwind CSS'],
      missingRequired: ['TypeScript'],
      missingPreferred: ['Next.js'],
      bonus: ['Python', 'ML Fundamentals']
    },
    reasons: ['Strong foundation in web core', 'Aligned with internship dates'],
    gaps: ['Requires TypeScript onboarding']
  },
  {
    studentId: 'std2',
    studentName: 'Emma Watson',
    studentAvatar: 'https://picsum.photos/seed/emma/100/100',
    institution: 'Harvard',
    topSkills: ['Data Visualization', 'D3.js', 'Python'],
    matchScore: 84,
    timelineFit: 'Partial',
    alignment: {
      matching: ['React', 'JavaScript'],
      missingRequired: ['Tailwind CSS', 'TypeScript'],
      missingPreferred: [],
      bonus: ['D3.js expert', 'Data Analysis']
    },
    reasons: ['Exceptional portfolio in DataViz'],
    gaps: ['Technical stack mismatch in CSS framework']
  }
];

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp1',
    title: 'Frontend Engineering Intern',
    orgId: 'org1',
    orgName: 'Kijana Amazing Tech Solutions',
    type: OpportunityType.INTERNSHIP,
    skillsRequired: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    skillsPreferred: ['D3.js', 'Next.js'],
    startDate: '2024-06-15',
    endDate: '2024-09-15',
    hoursPerWeek: 40,
    isPublic: true
  }
];
