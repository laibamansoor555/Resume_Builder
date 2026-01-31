import React from 'react'
import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  Link,
} from '@react-pdf/renderer'

const createStyles = (template) => StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
    fontSize: 10,
    paddingTop: 30,
    paddingBottom: 40,
    paddingHorizontal: 40,
    color: '#333333',
  },
  // Dynamic Header
  header: {
    marginBottom: 20,
    borderBottomWidth: template === 'minimal' ? 1 : 2,
    borderBottomColor: template === 'modern' ? '#2563eb' : template === 'minimal' ? '#10b981' : '#333333',
    paddingBottom: 15,
    textAlign: template === 'classic' ? 'center' : 'left',
  },
  name: {
    fontSize: 26,
    fontFamily: 'Helvetica-Bold',
    color: template === 'modern' ? '#1e40af' : template === 'minimal' ? '#065f46' : '#000000',
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 13,
    color: '#4b5563',
    marginBottom: 10,
    fontFamily: 'Helvetica-Bold',
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    justifyContent: template === 'classic' ? 'center' : 'flex-start',
  },
  contactLink: {
    color: template === 'modern' ? '#2563eb' : template === 'minimal' ? '#059669' : '#333333',
    textDecoration: 'none',
    fontSize: 9,
  },
  // Section Titles
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    color: template === 'modern' ? '#1e40af' : template === 'minimal' ? '#065f46' : '#000000',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingBottom: 4,
  },
  entrySubtitle: {
    fontSize: 10,
    color: template === 'modern' ? '#2563eb' : template === 'minimal' ? '#10b981' : '#4b5563',
    fontFamily: 'Helvetica-Bold',
    marginBottom: 2,
  },
  skillTag: {
    backgroundColor: template === 'modern' ? '#eff6ff' : template === 'minimal' ? '#ecfdf5' : '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 3,
    fontSize: 9,
    color: template === 'modern' ? '#1e40af' : template === 'minimal' ? '#065f46' : '#333333',
    marginRight: 5,
    marginBottom: 5,
  },
  // Standard Styles
  section: { marginBottom: 15 },
  entryContainer: { marginBottom: 12 },
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 3 },
  entryTitle: { fontSize: 11, fontFamily: 'Helvetica-Bold', color: '#1f2937', flex: 1 },
  entryDate: { fontSize: 9, color: '#6b7280', fontFamily: 'Helvetica-Bold' },
  bulletPoint: { flexDirection: 'row', marginBottom: 3, paddingLeft: 5 },
  bullet: { width: 10, fontSize: 9, color: template === 'modern' ? '#2563eb' : '#666' },
  bulletText: { flex: 1, fontSize: 9, lineHeight: 1.4, color: '#4b5563' },
});

const BulletItem = ({ children, template }) => {
  const styles = createStyles(template);
  return (
    <View style={styles.bulletPoint}>
      <Text style={styles.bullet}>•</Text>
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  );
};

const parseDescription = (description) => {
  if (!description) return [];
  return description.split('\n').map(line => line.trim()).filter(line => line.length > 0);
};

// 1. Receive 'template' as prop
const ResumePDF = ({ data, template = 'modern' }) => {
  const styles = createStyles(template);
  const {
    personalInfo = {},
    summary = '',
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
  } = data || {};

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>
            {personalInfo.firstName || 'Your'} {personalInfo.lastName || 'Name'}
          </Text>
          {personalInfo.title && <Text style={styles.title}>{personalInfo.title}</Text>}
          <View style={styles.contactRow}>
            {personalInfo.email && <Link src={`mailto:${personalInfo.email}`} style={styles.contactLink}>{personalInfo.email}</Link>}
            {personalInfo.phone && <Text style={{fontSize: 9}}>{personalInfo.phone}</Text>}
            {personalInfo.location && <Text style={{fontSize: 9}}>{personalInfo.location}</Text>}
          </View>
        </View>

        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <Text style={{fontSize: 10, lineHeight: 1.5, color: '#4b5563'}}>{summary}</Text>
          </View>
        )}

        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {experience.map((exp, i) => (
              <View key={i} style={styles.entryContainer}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{exp.position}</Text>
                  <Text style={styles.entryDate}>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</Text>
                </View>
                <Text style={styles.entrySubtitle}>{exp.company}</Text>
                {exp.description && parseDescription(exp.description).map((item, idx) => (
                  <BulletItem key={idx} template={template}>{item}</BulletItem>
                ))}
              </View>
            ))}
          </View>
        )}

        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((edu, i) => (
              <View key={i} style={styles.entryContainer}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{edu.degree}</Text>
                  <Text style={styles.entryDate}>{edu.startDate} - {edu.endDate}</Text>
                </View>
                <Text style={styles.entrySubtitle}>{edu.institution}</Text>
              </View>
            ))}
          </View>
        )}

        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
              {skills.map((group) => (group.items || []).map((skill, i) => (
                <Text key={i} style={styles.skillTag}>{skill}</Text>
              )))}
            </View>
          </View>
        )}
      </Page>
    </Document>
  )
}

export default ResumePDF;