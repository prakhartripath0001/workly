import { Database, FolderKanban, ListChecks, Palette, ShieldCheck, Users, Workflow } from 'lucide-react'

export const navLinks = [
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Resources', to: '/resources' },
]

export const features = [
  {
    icon: FolderKanban,
    title: 'Project Management',
    description: 'Organize projects and track milestones.',
  },
  {
    icon: ListChecks,
    title: 'Task Management',
    description: 'Assign tasks and keep work on track.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Keep everyone connected and informed.',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description: 'Reduce repetitive work and save time.',
  },
]

export const steps = [
  {
    title: 'Create your workspace',
    description: 'Set up your organization and invite your team.',
  },
  {
    title: 'Manage your projects',
    description: 'Create projects, assign tasks and track progress.',
  },
  {
    title: 'Work together',
    description: 'Collaborate, share updates and keep everything in sync.',
  },
]

export const stats = [
  { value: '12', label: 'Active projects' },
  { value: '48', label: 'Open tasks' },
  { value: '32', label: 'Completed' },
  { value: '8', label: 'Team members' },
]

export const tasks = [
  {
    id: 1,
    name: 'Design new dashboard',
    status: 'In Progress',
    icon: Palette,
    iconClass: 'bg-orange-100 text-orange-600',
  },
  {
    id: 2,
    name: 'Implement authentication',
    status: 'To Do',
    icon: ShieldCheck,
    iconClass: 'bg-violet-100 text-violet-600',
  },
  {
    id: 3,
    name: 'Setup backend API',
    status: 'Completed',
    icon: Database,
    iconClass: 'bg-rose-100 text-rose-600',
  },
]

export const statusClass = {
  'In Progress': 'bg-[#cfe5d2] text-[#1f5c3f]',
  'To Do': 'bg-[#ece5c2] text-[#7a6d3a]',
  Completed: 'bg-[#1f5c3f] text-white',
}
