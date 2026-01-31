import React, { useState, useEffect, useCallback } from 'react'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  FolderGit2,
  Award,
  Plus,
  Trash2,
  Save,
  Download,
  FileText,
} from 'lucide-react'
import { pdf } from '@react-pdf/renderer'
import ResumePDF from './ResumePDF'

// Default form values
const defaultValues = {
  personalInfo: {
    firstName: '',
    lastName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
}

const STEPS = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Code },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certifications', label: 'Certifications', icon: Award },
]

const ResumeForm = ({ onDataChange, initialData }) => {
  const [activeTab, setActiveTab] = useState('personal')
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [resumeId, setResumeId] = useState(null)

  const { register, control, watch, handleSubmit, setValue, reset, formState: { errors } } = useForm({
    defaultValues: initialData || defaultValues,
    mode: 'onChange',
  })
// ResumeForm.jsx ke top par
const [selectedTemplate, setSelectedTemplate] = useState("modern");
  // Field arrays for dynamic sections
  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({ control, name: 'experience' })

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({ control, name: 'education' })

  const {
    fields: skillsFields,
    append: appendSkills,
    remove: removeSkills,
  } = useFieldArray({ control, name: 'skills' })

  const {
    fields: projectsFields,
    append: appendProjects,
    remove: removeProjects,
  } = useFieldArray({ control, name: 'projects' })

  const {
    fields: certificationsFields,
    append: appendCertifications,
    remove: removeCertifications,
  } = useFieldArray({ control, name: 'certifications' })

  // Watch all form data and update parent
  const formData = watch()

  useEffect(() => {
    if (onDataChange) {
    // Template ko bhi bhejein taake Preview component update ho
    onDataChange({ ...formData, template: selectedTemplate })
  }
}, [formData, selectedTemplate, onDataChange])

  // Calculate progress
  const calculateProgress = useCallback(() => {
    let filledSections = 0
    const totalSections = 6

    if (formData.personalInfo?.firstName && formData.personalInfo?.email) filledSections++
    if (formData.summary?.length > 20) filledSections++
    if (formData.experience?.length > 0) filledSections++
    if (formData.education?.length > 0) filledSections++
    if (formData.skills?.length > 0) filledSections++
    if (formData.projects?.length > 0 || formData.certifications?.length > 0) filledSections++

    return Math.round((filledSections / totalSections) * 100)
  }, [formData])

  // Save to Supabase
  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage('')

    try {
      if (resumeId) {
        await resumeService.updateResume(resumeId, formData)
        setSaveMessage('Resume updated successfully!')
      } else {
        const result = await resumeService.createResume(formData)
        setResumeId(result.id)
        setSaveMessage('Resume saved successfully!')
      }
    } catch (error) {
      console.error('Error saving resume:', error)
      setSaveMessage('Error saving resume. Please check your Supabase configuration.')
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(''), 3000)
    }
  }
  

  // Download PDF
  const handleDownloadPDF = async () => {
    try {
      const blob = await pdf(<ResumePDF data={formData} template={selectedTemplate} />).toBlob()
    const url = URL.createObjectURL(blob)
    
      const link = document.createElement('a')
      link.href = url
      link.download = `${formData.personalInfo?.firstName || 'resume'}_${formData.personalInfo?.lastName || ''}_resume.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error generating PDF:', error)
    }
  }

  // Add new experience entry
  const addExperience = () => {
    appendExperience({
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    })
  }

  // Add new education entry
  const addEducation = () => {
    appendEducation({
      institution: '',
      degree: '',
      field: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      gpa: '',
      achievements: '',
    })
  }

  // Add new skill category
  const addSkillCategory = () => {
    appendSkills({
      category: '',
      items: [],
    })
  }

  // Add new project
  const addProject = () => {
    appendProjects({
      name: '',
      description: '',
      technologies: '',
      url: '',
    })
  }

  // Add new certification
  const addCertification = () => {
    appendCertifications({
      name: '',
      issuer: '',
      date: '',
      credentialId: '',
    })
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header with Progress */}
      <div className="p-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Resume Builder
          </h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSave}
              disabled={isSaving}
            >
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
            <Button size="sm" onClick={handleDownloadPDF}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
        {/* Template Selection UI */}
<div className="mb-6">
  <label className="block text-sm font-bold text-gray-700 mb-2">Choose Template</label>
  <div className="flex gap-4">
    <button 
      onClick={() => setSelectedTemplate("modern")}
      className={`px-4 py-2 rounded-lg border-2 ${selectedTemplate === 'modern' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}
    >
      Modern (Blue)
    </button>
    <button 
      onClick={() => setSelectedTemplate("classic")}
      className={`px-4 py-2 rounded-lg border-2 ${selectedTemplate === 'classic' ? 'border-black bg-gray-50' : 'border-gray-200'}`}
    >
      Classic (Black)
    </button>
    <button 
      onClick={() => setSelectedTemplate("minimal")}
      className={`px-4 py-2 rounded-lg border-2 ${selectedTemplate === 'minimal' ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}
    >
      Minimal (Green)
    </button>
  </div>
</div>

        {saveMessage && (
          <p className={`text-sm mb-2 ${saveMessage.includes('Error') ? 'text-destructive' : 'text-green-600'}`}>
            {saveMessage}
          </p>
        )}

        <div className="flex items-center gap-3">
          <Progress value={calculateProgress()} className="h-2 flex-1" />
          <span className="text-sm text-muted-foreground">{calculateProgress()}%</span>
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-6">
            {STEPS.map((step) => (
              <TabsTrigger
                key={step.id}
                value={step.id}
                className="flex items-center gap-1 text-xs sm:text-sm"
              >
                <step.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{step.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Personal Information */}
          <TabsContent value="personal" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Enter your contact details and professional title
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      {...register('personalInfo.firstName', { required: true })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      {...register('personalInfo.lastName', { required: true })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Professional Title</Label>
                  <Input
                    id="title"
                    placeholder="Senior Software Engineer"
                    {...register('personalInfo.title')}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john.doe@example.com"
                      {...register('personalInfo.email', { required: true })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      placeholder="+1 (555) 123-4567"
                      {...register('personalInfo.phone')}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="San Francisco, CA"
                    {...register('personalInfo.location')}
                  />
                </div>

                <Separator className="my-4" />

                <h4 className="font-medium">Online Presence</h4>
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="linkedin">LinkedIn URL</Label>
                    <Input
                      id="linkedin"
                      placeholder="https://linkedin.com/in/johndoe"
                      {...register('personalInfo.linkedin')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="github">GitHub URL</Label>
                    <Input
                      id="github"
                      placeholder="https://github.com/johndoe"
                      {...register('personalInfo.github')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="portfolio">Portfolio URL</Label>
                    <Input
                      id="portfolio"
                      placeholder="https://johndoe.dev"
                      {...register('personalInfo.portfolio')}
                    />
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <Label htmlFor="summary">Professional Summary</Label>
                  <Textarea
                    id="summary"
                    placeholder="A brief summary of your professional background, key achievements, and career goals..."
                    className="min-h-[120px]"
                    {...register('summary')}
                  />
                  <p className="text-xs text-muted-foreground">
                    Write 2-4 sentences highlighting your experience and value proposition
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Experience */}
          <TabsContent value="experience" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Professional Experience</CardTitle>
                  <CardDescription>Add your work history</CardDescription>
                </div>
                <Button onClick={addExperience} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Experience
                </Button>
              </CardHeader>
              <CardContent>
                {experienceFields.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No experience added yet</p>
                    <p className="text-sm">Click "Add Experience" to get started</p>
                  </div>
                ) : (
                  <Accordion type="single" collapsible className="w-full">
                    {experienceFields.map((field, index) => (
                      <AccordionItem key={field.id} value={`exp-${index}`}>
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center gap-2 text-left">
                            <span className="font-medium">
                              {formData.experience?.[index]?.position || 'New Position'}
                            </span>
                            <span className="text-muted-foreground text-sm">
                              @ {formData.experience?.[index]?.company || 'Company'}
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Job Title *</Label>
                              <Input
                                placeholder="Software Engineer"
                                {...register(`experience.${index}.position`)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Company *</Label>
                              <Input
                                placeholder="Tech Company Inc."
                                {...register(`experience.${index}.company`)}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label>Location</Label>
                            <Input
                              placeholder="San Francisco, CA"
                              {...register(`experience.${index}.location`)}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Start Date</Label>
                              <Input
                                placeholder="Jan 2022"
                                {...register(`experience.${index}.startDate`)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>End Date</Label>
                              <Input
                                placeholder="Present"
                                disabled={formData.experience?.[index]?.current}
                                {...register(`experience.${index}.endDate`)}
                              />
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Controller
                              name={`experience.${index}.current`}
                              control={control}
                              render={({ field }) => (
                                <Checkbox
                                  id={`current-${index}`}
                                  checked={field.value || false}
                                  onCheckedChange={field.onChange}
                                />
                              )}
                            />
                            <Label htmlFor={`current-${index}`} className="cursor-pointer">I currently work here</Label>
                          </div>

                          <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea
                              placeholder="Describe your responsibilities and achievements. Use new lines for bullet points."
                              className="min-h-[120px]"
                              {...register(`experience.${index}.description`)}
                            />
                            <p className="text-xs text-muted-foreground">
                              Each line will become a bullet point in the PDF
                            </p>
                          </div>

                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => removeExperience(index)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Education */}
          <TabsContent value="education" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Education</CardTitle>
                  <CardDescription>Add your educational background</CardDescription>
                </div>
                <Button onClick={addEducation} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Education
                </Button>
              </CardHeader>
              <CardContent>
                {educationFields.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <GraduationCap className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No education added yet</p>
                    <p className="text-sm">Click "Add Education" to get started</p>
                  </div>
                ) : (
                  <Accordion type="single" collapsible className="w-full">
                    {educationFields.map((field, index) => (
                      <AccordionItem key={field.id} value={`edu-${index}`}>
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center gap-2 text-left">
                            <span className="font-medium">
                              {formData.education?.[index]?.degree || 'New Degree'}
                            </span>
                            <span className="text-muted-foreground text-sm">
                              @ {formData.education?.[index]?.institution || 'Institution'}
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Degree *</Label>
                              <Input
                                placeholder="Bachelor of Science"
                                {...register(`education.${index}.degree`)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Field of Study</Label>
                              <Input
                                placeholder="Computer Science"
                                {...register(`education.${index}.field`)}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label>Institution *</Label>
                            <Input
                              placeholder="Stanford University"
                              {...register(`education.${index}.institution`)}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Location</Label>
                            <Input
                              placeholder="Stanford, CA"
                              {...register(`education.${index}.location`)}
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <Label>Start Date</Label>
                              <Input
                                placeholder="Sep 2018"
                                {...register(`education.${index}.startDate`)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>End Date</Label>
                              <Input
                                placeholder="Jun 2022"
                                disabled={formData.education?.[index]?.current}
                                {...register(`education.${index}.endDate`)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>GPA</Label>
                              <Input
                                placeholder="3.8/4.0"
                                {...register(`education.${index}.gpa`)}
                              />
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Controller
                              name={`education.${index}.current`}
                              control={control}
                              render={({ field }) => (
                                <Checkbox
                                  id={`edu-current-${index}`}
                                  checked={field.value || false}
                                  onCheckedChange={field.onChange}
                                />
                              )}
                            />
                            <Label htmlFor={`edu-current-${index}`} className="cursor-pointer">Currently studying here</Label>
                          </div>

                          <div className="space-y-2">
                            <Label>Achievements / Activities</Label>
                            <Textarea
                              placeholder="Dean's List, Relevant coursework, clubs, etc."
                              className="min-h-[80px]"
                              {...register(`education.${index}.achievements`)}
                            />
                          </div>

                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => removeEducation(index)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills */}
          <TabsContent value="skills" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Skills</CardTitle>
                  <CardDescription>Organize your skills by category</CardDescription>
                </div>
                <Button onClick={addSkillCategory} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
              </CardHeader>
              <CardContent>
                {skillsFields.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Code className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No skills added yet</p>
                    <p className="text-sm">Click "Add Category" to organize your skills</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {skillsFields.map((field, index) => (
                      <div key={field.id} className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1 mr-4">
                            <Label>Category Name</Label>
                            <Input
                              placeholder="Programming Languages"
                              {...register(`skills.${index}.category`)}
                            />
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeSkills(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="space-y-2">
                          <Label>Skills (comma-separated)</Label>
                          <Controller
                            name={`skills.${index}.items`}
                            control={control}
                            render={({ field }) => (
                              <Input
                                placeholder="JavaScript, TypeScript, Python, Java"
                                value={field.value?.join(', ') || ''}
                                onChange={(e) => {
                                  const items = e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter((s) => s)
                                  field.onChange(items)
                                }}
                              />
                            )}
                          />
                          <p className="text-xs text-muted-foreground">
                            Separate skills with commas
                          </p>
                        </div>

                        {formData.skills?.[index]?.items?.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {formData.skills[index].items.map((skill, skillIdx) => (
                              <span
                                key={skillIdx}
                                className="px-2 py-1 bg-primary/10 text-primary rounded-md text-sm"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projects */}
          <TabsContent value="projects" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Projects</CardTitle>
                  <CardDescription>Showcase your personal or professional projects</CardDescription>
                </div>
                <Button onClick={addProject} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Project
                </Button>
              </CardHeader>
              <CardContent>
                {projectsFields.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FolderGit2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No projects added yet</p>
                    <p className="text-sm">Click "Add Project" to showcase your work</p>
                  </div>
                ) : (
                  <Accordion type="single" collapsible className="w-full">
                    {projectsFields.map((field, index) => (
                      <AccordionItem key={field.id} value={`proj-${index}`}>
                        <AccordionTrigger className="hover:no-underline">
                          <span className="font-medium">
                            {formData.projects?.[index]?.name || 'New Project'}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                          <div className="space-y-2">
                            <Label>Project Name *</Label>
                            <Input
                              placeholder="E-commerce Platform"
                              {...register(`projects.${index}.name`)}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Technologies Used</Label>
                            <Input
                              placeholder="React, Node.js, PostgreSQL"
                              {...register(`projects.${index}.technologies`)}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Project URL</Label>
                            <Input
                              placeholder="https://github.com/username/project"
                              {...register(`projects.${index}.url`)}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea
                              placeholder="Describe the project, your role, and key accomplishments"
                              className="min-h-[100px]"
                              {...register(`projects.${index}.description`)}
                            />
                          </div>

                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => removeProjects(index)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Certifications */}
          <TabsContent value="certifications" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Certifications</CardTitle>
                  <CardDescription>Add your professional certifications</CardDescription>
                </div>
                <Button onClick={addCertification} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Certification
                </Button>
              </CardHeader>
              <CardContent>
                {certificationsFields.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Award className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No certifications added yet</p>
                    <p className="text-sm">Click "Add Certification" to list your credentials</p>
                  </div>
                ) : (
                  <Accordion type="single" collapsible className="w-full">
                    {certificationsFields.map((field, index) => (
                      <AccordionItem key={field.id} value={`cert-${index}`}>
                        <AccordionTrigger className="hover:no-underline">
                          <span className="font-medium">
                            {formData.certifications?.[index]?.name || 'New Certification'}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                          <div className="space-y-2">
                            <Label>Certification Name *</Label>
                            <Input
                              placeholder="AWS Solutions Architect"
                              {...register(`certifications.${index}.name`)}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Issuing Organization</Label>
                              <Input
                                placeholder="Amazon Web Services"
                                {...register(`certifications.${index}.issuer`)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Date Obtained</Label>
                              <Input
                                placeholder="Mar 2024"
                                {...register(`certifications.${index}.date`)}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label>Credential ID</Label>
                            <Input
                              placeholder="ABC123XYZ"
                              {...register(`certifications.${index}.credentialId`)}
                            />
                          </div>

                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => removeCertifications(index)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Navigation Buttons */}
      <div className="p-4 border-t bg-background/95 backdrop-blur">
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => {
              const currentIndex = STEPS.findIndex((s) => s.id === activeTab)
              if (currentIndex > 0) {
                setActiveTab(STEPS[currentIndex - 1].id)
              }
            }}
            disabled={activeTab === 'personal'}
          >
            Previous
          </Button>
          <Button
            onClick={() => {
              const currentIndex = STEPS.findIndex((s) => s.id === activeTab)
              if (currentIndex < STEPS.length - 1) {
                setActiveTab(STEPS[currentIndex + 1].id)
              }
            }}
            disabled={activeTab === 'certifications'}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ResumeForm
