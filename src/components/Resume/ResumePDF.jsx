import React from 'react'
import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  Font,
  Link,
} from '@react-pdf/renderer'

// Register fonts for a professional look
Font.register({
  family: 'Open Sans',
  fonts: [
    {
      src: 'https://cdn.jsdelivr.net/npm/open-sans-all@0.1.3/fonts/open-sans-regular.ttf',
      fontWeight: 'normal',
    },
    {
      src: 'https://cdn.jsdelivr.net/npm/open-sans-all@0.1.3/fonts/open-sans-600.ttf',
      fontWeight: 'semibold',
    },
    {
      src: 'https://cdn.jsdelivr.net/npm/open-sans-all@0.1.3/fonts/open-sans-700.ttf',
      fontWeight: 'bold',
    },
  ],
})

// A4 size: 595.28 x 841.89 points
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Open Sans',
    fontSize: 10,
    paddingTop: 30,
    paddingBottom: 40,
    paddingHorizontal: 40,
    color: '#333333',
  },
  // Header Section
  header: {
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#2563eb',
    paddingBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 12,
    color: '#4b5563',
    marginBottom: 10,
    fontWeight: 'semibold',
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 9,
    color: '#4b5563',
  },
  contactText: {
    color: '#4b5563',
  },
  contactLink: {
    color: '#2563eb',
    textDecoration: 'none',
  },
  // Section Styles
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingBottom: 4,
  },
  // Summary
  summary: {
    fontSize: 10,
    lineHeight: 1.5,
    color: '#4b5563',
    textAlign: 'justify',
  },
  // Experience & Education
  entryContainer: {
    marginBottom: 12,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 3,
  },
  entryTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1f2937',
    flex: 1,
  },
  entrySubtitle: {
    fontSize: 10,
    color: '#2563eb',
    fontWeight: 'semibold',
    marginBottom: 2,
  },
  entryDate: {
    fontSize: 9,
    color: '#6b7280',
    fontWeight: 'semibold',
  },
  entryLocation: {
    fontSize: 9,
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  entryDescription: {
    fontSize: 9,
    lineHeight: 1.5,
    color: '#4b5563',
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 3,
    paddingLeft: 5,
  },
  bullet: {
    width: 10,
    fontSize: 9,
    color: '#2563eb',
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.4,
    color: '#4b5563',
  },
  // Skills Section
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skillCategory: {
    marginBottom: 8,
  },
  skillCategoryTitle: {
    fontSize: 10,
    fontWeight: 'semibold',
    color: '#1f2937',
    marginBottom: 4,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skillTag: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 3,
    fontSize: 9,
    color: '#1e40af',
  },
  // Projects Section
  projectTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  projectTech: {
    fontSize: 9,
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  projectLink: {
    fontSize: 9,
    color: '#2563eb',
    marginBottom: 4,
  },
  // Two Column Layout for Skills
  twoColumnContainer: {
    flexDirection: 'row',
    gap: 20,
  },
  column: {
    flex: 1,
  },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 8,
    color: '#9ca3af',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 10,
  },
})

// Helper component for bullet points
const BulletItem = ({ children }) => (
  <View style={styles.bulletPoint}>
    <Text style={styles.bullet}>•</Text>
    <Text style={styles.bulletText}>{children}</Text>
  </View>
)

// Helper to parse bullet points from description
const parseDescription = (description) => {
  if (!description) return []
  return description
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
}

const ResumePDF = ({ data }) => {
  const {
    personalInfo = {},
    summary = '',
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
  } = data || {}

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header / Personal Info */}
        <View style={styles.header}>
          <Text style={styles.name}>
            {personalInfo.firstName || 'Your'} {personalInfo.lastName || 'Name'}
          </Text>
          {personalInfo.title && (
            <Text style={styles.title}>{personalInfo.title}</Text>
          )}
          <View style={styles.contactRow}>
            {personalInfo.email && (
              <View style={styles.contactItem}>
                <Link src={`mailto:${personalInfo.email}`} style={styles.contactLink}>
                  {personalInfo.email}
                </Link>
              </View>
            )}
            {personalInfo.phone && (
              <View style={styles.contactItem}>
                <Text style={styles.contactText}>{personalInfo.phone}</Text>
              </View>
            )}
            {personalInfo.location && (
              <View style={styles.contactItem}>
                <Text style={styles.contactText}>{personalInfo.location}</Text>
              </View>
            )}
            {personalInfo.linkedin && (
              <View style={styles.contactItem}>
                <Link src={personalInfo.linkedin} style={styles.contactLink}>
                  LinkedIn
                </Link>
              </View>
            )}
            {personalInfo.github && (
              <View style={styles.contactItem}>
                <Link src={personalInfo.github} style={styles.contactLink}>
                  GitHub
                </Link>
              </View>
            )}
            {personalInfo.portfolio && (
              <View style={styles.contactItem}>
                <Link src={personalInfo.portfolio} style={styles.contactLink}>
                  Portfolio
                </Link>
              </View>
            )}
          </View>
        </View>

        {/* Professional Summary */}
        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text style={styles.summary}>{summary}</Text>
          </View>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Experience</Text>
            {experience.map((exp, index) => (
              <View key={index} style={styles.entryContainer}>
                <View style={styles.entryHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.entryTitle}>{exp.position || 'Position'}</Text>
                    <Text style={styles.entrySubtitle}>{exp.company || 'Company'}</Text>
                  </View>
                  <Text style={styles.entryDate}>
                    {exp.startDate || 'Start'} - {exp.current ? 'Present' : exp.endDate || 'End'}
                  </Text>
                </View>
                {exp.location && (
                  <Text style={styles.entryLocation}>{exp.location}</Text>
                )}
                {exp.description && (
                  <View>
                    {parseDescription(exp.description).map((item, idx) => (
                      <BulletItem key={idx}>{item}</BulletItem>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((edu, index) => (
              <View key={index} style={styles.entryContainer}>
                <View style={styles.entryHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.entryTitle}>
                      {edu.degree || 'Degree'} {edu.field && `in ${edu.field}`}
                    </Text>
                    <Text style={styles.entrySubtitle}>{edu.institution || 'Institution'}</Text>
                  </View>
                  <Text style={styles.entryDate}>
                    {edu.startDate || 'Start'} - {edu.current ? 'Present' : edu.endDate || 'End'}
                  </Text>
                </View>
                {edu.location && (
                  <Text style={styles.entryLocation}>{edu.location}</Text>
                )}
                {edu.gpa && (
                  <Text style={styles.entryDescription}>GPA: {edu.gpa}</Text>
                )}
                {edu.achievements && (
                  <View>
                    {parseDescription(edu.achievements).map((item, idx) => (
                      <BulletItem key={idx}>{item}</BulletItem>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.twoColumnContainer}>
              {skills.map((skillGroup, index) => (
                <View key={index} style={styles.skillCategory}>
                  {skillGroup.category && (
                    <Text style={styles.skillCategoryTitle}>{skillGroup.category}</Text>
                  )}
                  <View style={styles.skillsRow}>
                    {(skillGroup.items || []).map((skill, idx) => (
                      <Text key={idx} style={styles.skillTag}>
                        {skill}
                      </Text>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.map((project, index) => (
              <View key={index} style={styles.entryContainer}>
                <Text style={styles.projectTitle}>{project.name || 'Project Name'}</Text>
                {project.technologies && (
                  <Text style={styles.projectTech}>
                    Technologies: {project.technologies}
                  </Text>
                )}
                {project.url && (
                  <Link src={project.url} style={styles.projectLink}>
                    {project.url}
                  </Link>
                )}
                {project.description && (
                  <View>
                    {parseDescription(project.description).map((item, idx) => (
                      <BulletItem key={idx}>{item}</BulletItem>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Certifications</Text>
            {certifications.map((cert, index) => (
              <View key={index} style={styles.entryContainer}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{cert.name || 'Certification'}</Text>
                  {cert.date && <Text style={styles.entryDate}>{cert.date}</Text>}
                </View>
                {cert.issuer && (
                  <Text style={styles.entrySubtitle}>{cert.issuer}</Text>
                )}
                {cert.credentialId && (
                  <Text style={styles.entryDescription}>
                    Credential ID: {cert.credentialId}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  )
}

export default ResumePDF
