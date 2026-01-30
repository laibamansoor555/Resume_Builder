import React, { useState, useCallback } from 'react'
import ResumeForm from '@/components/Resume/ResumeForm'
import ResumePreview from '@/components/Resume/ResumePreview'

// Sample data for preview
const sampleData = {
  personalInfo: {
    firstName: 'John',
    lastName: 'Doe',
    title: 'Senior Software Engineer',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'https://linkedin.com/in/johndoe',
    github: 'https://github.com/johndoe',
    portfolio: 'https://johndoe.dev',
  },
  summary:
    'Passionate software engineer with 8+ years of experience building scalable web applications. Expertise in React, Node.js, and cloud technologies. Led teams of 5+ developers and delivered projects that increased revenue by 40%.',
  experience: [
    {
      company: 'Tech Corp',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: 'Jan 2021',
      endDate: '',
      current: true,
      description:
        'Led development of microservices architecture serving 1M+ users\nMentored junior developers and conducted code reviews\nImplemented CI/CD pipelines reducing deployment time by 60%',
    },
    {
      company: 'StartUp Inc',
      position: 'Software Engineer',
      location: 'New York, NY',
      startDate: 'Jun 2018',
      endDate: 'Dec 2020',
      current: false,
      description:
        'Built React-based dashboard improving user engagement by 35%\nDeveloped RESTful APIs handling 100K+ daily requests\nCollaborated with product team to define technical requirements',
    },
  ],
  education: [
    {
      institution: 'Stanford University',
      degree: 'Master of Science',
      field: 'Computer Science',
      location: 'Stanford, CA',
      startDate: 'Sep 2016',
      endDate: 'Jun 2018',
      current: false,
      gpa: '3.9/4.0',
      achievements: "Dean's List\nGraduate Research Assistant",
    },
  ],
  skills: [
    {
      category: 'Programming Languages',
      items: ['JavaScript', 'TypeScript', 'Python', 'Go'],
    },
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'Vue.js', 'Tailwind CSS'],
    },
    {
      category: 'Backend & Cloud',
      items: ['Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    },
  ],
  projects: [
    {
      name: 'E-commerce Platform',
      technologies: 'React, Node.js, PostgreSQL, Stripe',
      url: 'https://github.com/johndoe/ecommerce',
      description:
        'Full-stack e-commerce solution with payment processing\nImplemented real-time inventory management\nAchieved 99.9% uptime with automated monitoring',
    },
  ],
  certifications: [
    {
      name: 'AWS Solutions Architect Professional',
      issuer: 'Amazon Web Services',
      date: 'Mar 2024',
      credentialId: 'AWS-SAP-12345',
    },
  ],
}

const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState(sampleData)

  const handleDataChange = useCallback((data) => {
    setResumeData(data)
  }, [])

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      {/* Main Content - Side by Side Layout */}
      <div className="flex-1 flex min-h-0">
        {/* Left Panel - Form */}
        <div className="w-1/2 border-r overflow-hidden flex flex-col">
          <ResumeForm onDataChange={handleDataChange} initialData={sampleData} />
        </div>

        {/* Right Panel - Preview */}
        <div className="w-1/2 overflow-hidden flex flex-col">
          <ResumePreview data={resumeData} />
        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder
