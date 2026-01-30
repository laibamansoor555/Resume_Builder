# 🏗️ Project Architecture

This document provides a comprehensive overview of the Resume Builder project structure, explaining each file's purpose and how they work together.

---

## 📁 Directory Structure

```
Resume_Builder/
│
├── 📄 Configuration Files
│   ├── package.json           # Project dependencies & scripts
│   ├── vite.config.js         # Vite bundler configuration
│   ├── tailwind.config.js     # Tailwind CSS configuration
│   ├── postcss.config.js      # PostCSS plugins configuration
│   ├── jsconfig.json          # JavaScript path aliases
│   ├── .env.example           # Environment variables template
│   └── .gitignore             # Git ignore rules
│
├── 📄 index.html              # HTML entry point
│
└── 📂 src/                    # Source code
    │
    ├── 📄 main.jsx            # Application entry point
    ├── 📄 App.jsx             # Root React component
    ├── 📄 index.css           # Global styles & Tailwind
    │
    ├── 📂 components/
    │   │
    │   ├── 📂 Resume/         # Resume-specific components
    │   │   ├── ResumeForm.jsx     # Multi-step form
    │   │   ├── ResumePDF.jsx      # PDF template
    │   │   ├── ResumePreview.jsx  # Live PDF viewer
    │   │   └── index.js           # Barrel exports
    │   │
    │   └── 📂 ui/             # Reusable UI components (Shadcn)
    │       ├── accordion.jsx
    │       ├── button.jsx
    │       ├── card.jsx
    │       ├── checkbox.jsx
    │       ├── input.jsx
    │       ├── label.jsx
    │       ├── progress.jsx
    │       ├── separator.jsx
    │       ├── tabs.jsx
    │       └── textarea.jsx
    │
    ├── 📂 pages/
    │   └── ResumeBuilder.jsx  # Main page layout
    │
    ├── 📂 lib/
    │   └── utils.js           # Utility functions
    │
    └── 📂 utils/
        └── supabaseClient.js  # Supabase configuration
```

---

## 🔄 Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        ResumeBuilder.jsx                         │
│                     (Main Page Component)                        │
│                                                                  │
│  ┌──────────────────────┐        ┌──────────────────────────┐   │
│  │                      │        │                          │   │
│  │    ResumeForm.jsx    │───────▶│    ResumePreview.jsx     │   │
│  │                      │ data   │                          │   │
│  │  - Multi-step form   │        │  - PDFViewer wrapper     │   │
│  │  - react-hook-form   │        │  - Fullscreen toggle     │   │
│  │  - Field validation  │        │  - Refresh control       │   │
│  │                      │        │                          │   │
│  └──────────┬───────────┘        └────────────┬─────────────┘   │
│             │                                 │                  │
│             │ onDataChange()                  │ data prop        │
│             ▼                                 ▼                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                      resumeData                           │   │
│  │                    (React State)                          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                   │
│                              ▼                                   │
│                    ┌─────────────────┐                          │
│                    │  ResumePDF.jsx  │                          │
│                    │                 │                          │
│                    │  PDF Template   │                          │
│                    │  using          │                          │
│                    │  @react-pdf/    │                          │
│                    │  renderer       │                          │
│                    └─────────────────┘                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📄 File Explanations

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Defines project dependencies, scripts (`dev`, `build`, `preview`), and metadata |
| `vite.config.js` | Vite configuration with React plugin and `@/` path alias for clean imports |
| `tailwind.config.js` | Tailwind CSS theme customization, color tokens, animations |
| `postcss.config.js` | PostCSS setup to process Tailwind directives |
| `jsconfig.json` | VS Code path mapping for `@/` imports |
| `.env.example` | Template for Supabase credentials (copy to `.env`) |

---

### Entry Points

#### `index.html`
```
- HTML shell that loads the React application
- Contains the #root div where React mounts
- Loads main.jsx as an ES module
```

#### `src/main.jsx`
```jsx
- React application entry point
- Renders App component into #root
- Wraps with React.StrictMode for development warnings
```

#### `src/App.jsx`
```jsx
- Root component
- Currently renders ResumeBuilder page
- Can be extended with routing (React Router) for multi-page app
```

#### `src/index.css`
```css
- Tailwind CSS imports (@tailwind base, components, utilities)
- CSS custom properties for theming (--background, --foreground, etc.)
- Custom scrollbar styles
- Global animations
```

---

### Resume Components (`src/components/Resume/`)

#### `ResumeForm.jsx` - The Form Engine
```
┌────────────────────────────────────────────────────────────┐
│                      ResumeForm                             │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  🔧 Libraries Used:                                        │
│  - react-hook-form (form state management)                 │
│  - useFieldArray (dynamic list fields)                     │
│                                                            │
│  📋 Form Sections (Tabs):                                  │
│  1. Personal Info - Name, contact, social links            │
│  2. Experience    - Work history (dynamic list)            │
│  3. Education     - Degrees & certifications               │
│  4. Skills        - Categorized skill groups               │
│  5. Projects      - Portfolio projects                     │
│  6. Certifications- Professional certifications            │
│                                                            │
│  🔄 State Flow:                                            │
│  - watch() observes all form changes                       │
│  - useEffect triggers onDataChange callback                │
│  - Parent receives updated data in real-time               │
│                                                            │
│  💾 Actions:                                               │
│  - Save to Supabase (via resumeService)                    │
│  - Download as PDF (via @react-pdf/renderer)               │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Key Functions:**
| Function | Purpose |
|----------|---------|
| `calculateProgress()` | Computes form completion percentage |
| `handleSave()` | Saves/updates resume to Supabase |
| `handleDownloadPDF()` | Generates and downloads PDF file |
| `addExperience()` | Adds new work experience entry |
| `addEducation()` | Adds new education entry |
| `addSkillCategory()` | Adds new skill group |
| `addProject()` | Adds new project |
| `addCertification()` | Adds new certification |

---

#### `ResumePDF.jsx` - The PDF Template
```
┌────────────────────────────────────────────────────────────┐
│                       ResumePDF                             │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  📐 Layout: A4 (595.28 x 841.89 points)                    │
│                                                            │
│  🎨 Styling:                                               │
│  - Uses StyleSheet.create() (Flexbox subset)               │
│  - Open Sans font (Google Fonts CDN)                       │
│  - Blue accent color (#1e40af, #2563eb)                    │
│                                                            │
│  📄 PDF Structure:                                         │
│  ┌─────────────────────────────────────────┐              │
│  │ HEADER                                   │              │
│  │ Name | Title | Contact Info              │              │
│  ├─────────────────────────────────────────┤              │
│  │ PROFESSIONAL SUMMARY                     │              │
│  ├─────────────────────────────────────────┤              │
│  │ EXPERIENCE                               │              │
│  │ • Job entries with bullet points         │              │
│  ├─────────────────────────────────────────┤              │
│  │ EDUCATION                                │              │
│  ├─────────────────────────────────────────┤              │
│  │ SKILLS (grouped by category)             │              │
│  ├─────────────────────────────────────────┤              │
│  │ PROJECTS                                 │              │
│  ├─────────────────────────────────────────┤              │
│  │ CERTIFICATIONS                           │              │
│  └─────────────────────────────────────────┘              │
│                                                            │
│  🔧 Helper Components:                                     │
│  - BulletItem: Renders bullet points                       │
│  - parseDescription(): Splits text into lines              │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

#### `ResumePreview.jsx` - The Preview Wrapper
```
┌────────────────────────────────────────────────────────────┐
│                     ResumePreview                           │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  🔧 Features:                                              │
│  - Wraps PDFViewer from @react-pdf/renderer                │
│  - Fullscreen toggle                                       │
│  - Manual refresh button                                   │
│  - Memoized PDF document for performance                   │
│                                                            │
│  📊 Props:                                                 │
│  - data: Resume data object from ResumeForm                │
│                                                            │
│  🔄 Key Optimizations:                                     │
│  - useMemo prevents unnecessary PDF re-renders             │
│  - Key prop forces re-render on refresh                    │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

### UI Components (`src/components/ui/`)

These are **Shadcn/UI** components - a collection of reusable, accessible components built with Radix UI primitives and Tailwind CSS.

| Component | Description |
|-----------|-------------|
| `button.jsx` | Versatile button with variants (default, outline, ghost, etc.) |
| `input.jsx` | Styled text input field |
| `textarea.jsx` | Multi-line text input |
| `label.jsx` | Form labels with consistent styling |
| `checkbox.jsx` | Checkbox input for boolean fields |
| `tabs.jsx` | Tab navigation component |
| `accordion.jsx` | Collapsible sections for experience/education entries |
| `card.jsx` | Container component for form sections |
| `progress.jsx` | Progress bar for form completion |
| `separator.jsx` | Horizontal divider line |

---

### Pages (`src/pages/`)

#### `ResumeBuilder.jsx` - Main Page
```
┌────────────────────────────────────────────────────────────┐
│                     ResumeBuilder                           │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  📐 Layout: Split-screen (50% / 50%)                       │
│                                                            │
│  ┌─────────────────┬──────────────────┐                   │
│  │                 │                  │                   │
│  │   ResumeForm    │  ResumePreview   │                   │
│  │   (Editable)    │  (Live PDF)      │                   │
│  │                 │                  │                   │
│  └─────────────────┴──────────────────┘                   │
│                                                            │
│  🔄 State Management:                                      │
│  - resumeData: Central state for resume                    │
│  - handleDataChange: Callback to update state              │
│                                                            │
│  📋 Sample Data:                                           │
│  - Pre-populated with example resume                       │
│  - Helps users understand the format                       │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

### Utilities

#### `src/lib/utils.js`
```javascript
// Utility function to merge Tailwind classes
cn(...inputs) → Combines clsx and tailwind-merge
- Handles conditional classes
- Resolves Tailwind class conflicts
```

#### `src/utils/supabaseClient.js`
```javascript
// Supabase client and resume CRUD operations

supabase         → Initialized Supabase client
resumeService    → Object with database operations:
  - createResume(data)    → Insert new resume
  - updateResume(id,data) → Update existing resume
  - getResume(id)         → Fetch single resume
  - getAllResumes()       → List all resumes
  - deleteResume(id)      → Remove resume
```

---

## 🎨 Styling Architecture

### Tailwind CSS Configuration

```
tailwind.config.js
├── Content paths (src/**/*.{js,jsx})
├── Theme extensions
│   ├── Colors (using CSS variables)
│   │   ├── --primary
│   │   ├── --secondary
│   │   ├── --background
│   │   ├── --foreground
│   │   └── ... (Shadcn color system)
│   ├── Border radius
│   └── Animations (accordion-up/down)
└── Plugins (tailwindcss-animate)
```

### CSS Variables (index.css)

```css
:root {
  --background: 0 0% 100%;        /* White */
  --foreground: 222.2 84% 4.9%;   /* Near black */
  --primary: 221.2 83.2% 53.3%;   /* Blue */
  --secondary: 210 40% 96.1%;     /* Light gray */
  --muted: 210 40% 96.1%;         /* Muted background */
  --accent: 210 40% 96.1%;        /* Accent */
  --destructive: 0 84.2% 60.2%;   /* Red */
  --border: 214.3 31.8% 91.4%;    /* Border color */
  --ring: 221.2 83.2% 53.3%;      /* Focus ring */
  --radius: 0.5rem;               /* Border radius */
}
```

---

## 📦 Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | 18.3 | UI library |
| `vite` | 5.2 | Build tool & dev server |
| `@react-pdf/renderer` | 3.4 | PDF generation |
| `react-hook-form` | 7.51 | Form state management |
| `@supabase/supabase-js` | 2.45 | Database client |
| `tailwindcss` | 3.4 | Utility-first CSS |
| `@radix-ui/*` | Various | Accessible UI primitives |
| `lucide-react` | 0.378 | Icon library |
| `class-variance-authority` | 0.7 | Component variants |
| `clsx` + `tailwind-merge` | Various | Class name utilities |

---

## 🚀 Build & Deploy

### Development
```bash
npm run dev
# Starts Vite dev server at http://localhost:5173
# Hot Module Replacement (HMR) enabled
```

### Production Build
```bash
npm run build
# Outputs to /dist folder
# Minified, tree-shaken, optimized
```

### Preview Production
```bash
npm run preview
# Serves /dist folder locally
# Test production build before deploy
```

---

## 🔒 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | Optional | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Optional | Supabase anonymous key |

> **Note:** The app works fully offline without Supabase. Cloud save is optional.

---

## 🧪 Testing Checklist

- [ ] Form renders all 6 tabs
- [ ] Adding/removing experience entries works
- [ ] Adding/removing education entries works
- [ ] Adding/removing skill categories works
- [ ] Adding/removing projects works
- [ ] Adding/removing certifications works
- [ ] PDF preview updates in real-time
- [ ] Download PDF generates valid file
- [ ] Progress bar updates correctly
- [ ] "Currently work here" checkbox works
- [ ] Fullscreen preview toggle works

---

*This architecture document is part of the Resume Builder project.*
