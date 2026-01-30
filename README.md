<div align="center">

# 📄 Resume Builder

### A Modern, Professional Resume Builder with Real-Time PDF Preview

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-2.45-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

**Build stunning, professional resumes in minutes with live PDF preview**

[Getting Started](#-getting-started) •
[Features](#-features) •
[Tech Stack](#-tech-stack) •
[Project Structure](#-project-structure) •
[Configuration](#%EF%B8%8F-configuration)

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📝 **Multi-Step Form** | Organized sections for Personal Info, Experience, Education, Skills, Projects & Certifications |
| 👁️ **Live PDF Preview** | Real-time side-by-side preview updates as you type |
| 📄 **Professional Layout** | A4 format with clean typography, proper margins, and modern design |
| 💾 **Cloud Storage** | Save and retrieve resume data using Supabase (optional) |
| 📥 **Instant Download** | Export your resume as a high-quality PDF with one click |
| 🎨 **Beautiful UI** | Modern interface built with Shadcn/UI and Tailwind CSS |
| ➕ **Dynamic Sections** | Add unlimited experience entries, education, projects, and more |
| 📊 **Progress Tracking** | Visual progress bar showing completion status |

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed on your machine:

| Requirement | Version | Download Link |
|-------------|---------|---------------|
| **Node.js** | 18.0 or higher | [Download Node.js](https://nodejs.org/en/download/) |
| **npm** | 9.0 or higher | Comes with Node.js |
| **Git** | Latest | [Download Git](https://git-scm.com/downloads) |

> 💡 **Tip:** To check your versions, run `node -v` and `npm -v` in your terminal.

---

### 📥 Installation

Follow these steps to get the project running on your local machine:

#### Step 1: Clone the Repository

```bash
git clone https://github.com/HuzaifaSubhani/Resume_Builder.git
```

#### Step 2: Navigate to Project Directory

```bash
cd Resume_Builder
```

#### Step 3: Install Dependencies

```bash
npm install
```

> ⏳ This may take 1-2 minutes to download all required packages.

#### Step 4: Start the Development Server

```bash
npm run dev
```

#### Step 5: Open in Browser

Once the server starts, you'll see output like this:

```
  VITE v5.2.11  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

🎉 **Open [http://localhost:5173](http://localhost:5173) in your browser and start building your resume!**

---

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot-reload |
| `npm run build` | Build for production (output in `dist/` folder) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality checks |

---

## 🏗️ Tech Stack

<table>
<tr>
<td align="center" width="150">

**Frontend**

</td>
<td align="center" width="150">

**UI Library**

</td>
<td align="center" width="150">

**Styling**

</td>
<td align="center" width="150">

**PDF Engine**

</td>
<td align="center" width="150">

**Backend**

</td>
</tr>
<tr>
<td align="center">

React 18 + Vite

</td>
<td align="center">

Shadcn/UI + Radix

</td>
<td align="center">

Tailwind CSS

</td>
<td align="center">

@react-pdf/renderer

</td>
<td align="center">

Supabase

</td>
</tr>
</table>

### Additional Libraries

- **react-hook-form** - Performant form handling with validation
- **lucide-react** - Beautiful, consistent icons
- **class-variance-authority** - Variant-based component styling
- **zod** - TypeScript-first schema validation

---

## 📁 Project Structure

```
Resume_Builder/
├── 📂 public/                  # Static assets
├── 📂 src/
│   ├── 📂 components/
│   │   ├── 📂 Resume/
│   │   │   ├── 📄 ResumeForm.jsx      # Multi-step form component
│   │   │   ├── 📄 ResumePreview.jsx   # PDF viewer wrapper
│   │   │   ├── 📄 ResumePDF.jsx       # PDF template definition
│   │   │   └── 📄 index.js            # Barrel exports
│   │   └── 📂 ui/                     # Shadcn/UI components
│   │       ├── 📄 accordion.jsx
│   │       ├── 📄 button.jsx
│   │       ├── 📄 card.jsx
│   │       ├── 📄 checkbox.jsx
│   │       ├── 📄 input.jsx
│   │       ├── 📄 label.jsx
│   │       ├── 📄 progress.jsx
│   │       ├── 📄 separator.jsx
│   │       ├── 📄 tabs.jsx
│   │       └── 📄 textarea.jsx
│   ├── 📂 lib/
│   │   └── 📄 utils.js                # Utility functions (cn helper)
│   ├── 📂 pages/
│   │   └── 📄 ResumeBuilder.jsx       # Main page component
│   ├── 📂 utils/
│   │   └── 📄 supabaseClient.js       # Supabase configuration
│   ├── 📄 App.jsx                     # Root component
│   ├── 📄 main.jsx                    # Application entry point
│   └── 📄 index.css                   # Global styles + Tailwind
├── 📄 .env.example                    # Environment variables template
├── 📄 .gitignore                      # Git ignore rules
├── 📄 index.html                      # HTML template
├── 📄 jsconfig.json                   # JS configuration for aliases
├── 📄 package.json                    # Dependencies and scripts
├── 📄 postcss.config.js               # PostCSS configuration
├── 📄 tailwind.config.js              # Tailwind CSS configuration
├── 📄 vite.config.js                  # Vite configuration
└── 📄 README.md                       # This file
```

---

## ⚙️ Configuration

### Environment Variables (Optional)

> 📝 **Note:** The app works completely offline by default! Supabase is only needed if you want to save resumes to the cloud.

To enable cloud storage with Supabase:

#### Step 1: Create `.env` file

**On Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**On Windows (Command Prompt):**
```cmd
copy .env.example .env
```

**On Mac/Linux:**
```bash
cp .env.example .env
```

#### Step 2: Add your Supabase credentials

Open the `.env` file and replace the placeholder values:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

#### Step 3: Create the database table

Run this SQL in your [Supabase SQL Editor](https://app.supabase.com/):

```sql
-- Create resumes table
CREATE TABLE resumes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Optional: Enable Row Level Security
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

-- Optional: Allow public access (for demo purposes)
CREATE POLICY "Allow all operations" ON resumes
  FOR ALL USING (true) WITH CHECK (true);
```

---

## 📋 How to Use

1. **📝 Fill out the form** - Use the tabs to navigate through sections (Personal, Experience, Education, etc.)
2. **👁️ Preview in real-time** - Watch your resume update live in the right panel
3. **➕ Add entries** - Click "Add Experience", "Add Education", etc. to add more entries
4. **💾 Save to cloud** - Click "Save" to store your resume (requires Supabase setup)
5. **📥 Download PDF** - Click "Download PDF" to get your professional resume file

---

## 🎨 Customization Guide

### Changing PDF Colors

Edit the styles in `src/components/Resume/ResumePDF.jsx`:

```javascript
// Find and modify these color values
name: {
  color: '#1e40af',  // Change heading color
},
sectionTitle: {
  color: '#1e40af',  // Change section title color
  borderBottomColor: '#e5e7eb',
},
```

### Changing Fonts

Modify the font registration in `ResumePDF.jsx`:

```javascript
Font.register({
  family: 'Your Font',
  fonts: [
    { src: 'font-url-regular.ttf', fontWeight: 'normal' },
    { src: 'font-url-bold.ttf', fontWeight: 'bold' },
  ],
})
```

---

## 🐛 Troubleshooting

<details>
<summary><strong>❌ npm install fails</strong></summary>

Try these solutions:

**Solution 1:** Clear npm cache
```bash
npm cache clean --force
```

**Solution 2:** Delete node_modules and reinstall
```bash
# Windows PowerShell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install

# Mac/Linux
rm -rf node_modules package-lock.json
npm install
```

**Solution 3:** Use a different Node.js version (18+)
</details>

<details>
<summary><strong>❌ PDF preview not loading</strong></summary>

This usually happens due to browser compatibility. Try:
1. Use **Chrome** or **Firefox** (latest versions recommended)
2. Disable ad blockers temporarily
3. Check browser console for errors (Press `F12` → Console tab)
4. Hard refresh the page (`Ctrl + Shift + R` or `Cmd + Shift + R`)
</details>

<details>
<summary><strong>❌ Fonts not loading in PDF</strong></summary>

The app uses web fonts from CDN. Ensure you have:
1. Active internet connection
2. No firewall blocking CDN requests
3. Try refreshing the preview
</details>

<details>
<summary><strong>❌ Port 5173 already in use</strong></summary>

Use a different port:
```bash
npm run dev -- --port 3000
```
Then open `http://localhost:3000` in your browser.
</details>

<details>
<summary><strong>❌ "npm is not recognized" error</strong></summary>

Node.js is not installed or not in PATH:
1. Download and install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal/command prompt
3. Verify installation with `node -v`
</details>

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Made with ❤️ by [Huzaifa Subhani](https://github.com/HuzaifaSubhani)**

⭐ **Star this repo if you found it helpful!**

</div>
