import {
  AtSign,
  BriefcaseBusiness,
  CodeXml,
  ContactRound,
  FileText,
  PanelsTopLeft,
} from 'lucide-react'

export const links = [
  {
    title: 'My Portfolio',
    description: 'Selected work, experiments & things I’ve made.',
    url: 'https://abdul-kheeyan-portfolio.onrender.com/home',
    label: 'PERSONAL WEBSITE',
    icon: BriefcaseBusiness,
    className: 'portfolio-card',
  },
  {
    title: 'LinkedIn',
    description: 'Let’s connect professionally.',
    url: 'https://www.linkedin.com/in/abdul-kheeyan/',
    label: 'PROFESSIONAL',
    icon: ContactRound,
  },
  {
    title: 'GitHub',
    description: 'Code, projects & experiments.',
    url: 'https://github.com/abdul-kheeyan',
    label: 'SOURCE CODE',
    icon: CodeXml,
  },
  {
    title: 'X / Twitter',
    description: 'Notes from the things I’m exploring.',
    url: 'https://x.com/Abdulkheeyan',
    label: 'SOCIAL',
    icon: AtSign,
  },
  {
    title: 'Techslot',
    description: 'My freelancing agency for websites and digital experiences.',
    url: 'https://techslot.vercel.app',
    label: 'FREELANCE AGENCY',
    icon: PanelsTopLeft,
    className: 'agency-card',
  },
  {
    title: 'Techslot Resources',
    description: 'Useful resources, gathered in one place.',
    url: 'https://techslot-resource-hub.vercel.app/',
    label: 'RESOURCE HUB',
    icon: FileText,
  },
]
