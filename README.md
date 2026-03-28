# 🎓 Edzy Enrollment Multi-Step Form (React + Vite)

A multi-step student enrollment form built using React, TypeScript, and modern form validation tools. This project simulates a real-world onboarding flow with validation, state management, and review functionality.

## 📋 Table of Contents

- [🚀 Features](#-features)
- [🧩 Steps Overview](#-steps-overview)
- [🛠️ Tech Stack](#️-tech-stack)
- [📦 Installed Dependencies](#-installed-dependencies)
- [⚙️ Setup Instructions](#️-setup-instructions)
- [📁 Project Structure](#-project-structure)
- [🧠 Key Concepts Implemented](#-key-concepts-implemented)
- [📸 Output](#-output)
- [🚀 Future Improvements](#-future-improvements)
- [💼 Resume Highlight](#-resume-highlight)
- [📜 License](#-license)

---

## 🚀 Features

- Multi-step form (4 steps)
- Form validation using Zod
- React Hook Form integration
- Global state management using Context API
- Conditional fields (Scholarship logic)
- Dynamic subject selection based on class
- Review & edit before submission
- Simulated API submission
- Clean and responsive UI using Tailwind CSS

---

## 🧩 Steps Overview

1. **Student Details**
2. **Academic Details**
3. **Address & Guardian**
4. **Review & Submit**

---

## 🛠️ Tech Stack

- React (Vite)
- TypeScript
- React Router DOM
- React Hook Form
- Zod
- Tailwind CSS
- Context API

---

## 📦 Installed Dependencies

### Core Dependencies

```bash
npm install react-router-dom
npm install react-hook-form
npm install zod
npm install @hookform/resolvers
npm install clsx
```

### Dev Dependencies (Tailwind CSS)

```bash
npm install -D tailwindcss postcss autoprefixer
```

---

## ⚙️ Setup Instructions

1. Clone the repository:

   ```bash
   git clone <your-repo-url>
   cd edzy-enrollment
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open in browser:
   ```
   http://localhost:5173
   ```

---

## 📁 Project Structure

```
src/
  pages/
    Step1.tsx
    Step2.tsx
    Step3.tsx
    Review.tsx

  context/
    FormContext.tsx

  schemas/
    step1.schema.ts
    step2.schema.ts
    step3.schema.ts

  constants/
    subjects.ts

  routes/
    AppRoutes.tsx
```

---

## 🧠 Key Concepts Implemented

- Controlled forms using React Hook Form
- Schema validation with Zod
- Conditional validation (scholarship logic)
- Dynamic UI rendering
- Multi-step navigation with React Router
- Centralized state using Context API

---

## 📸 Output

- Fully functional enrollment system
- Clean UI with validation feedback
- Final submission summary with JSON preview

---

## 🚀 Future Improvements

- LocalStorage autosave
- Better UI (component library like shadcn/ui)
- Form animations
- API integration
- PIN code auto-fill (state/city)

---

## 💼 Resume Highlight

Built a multi-step enrollment form with React and TypeScript, implementing dynamic validation, conditional rendering, and global state management.

---

## 📜 License

This project is for learning and demonstration purposes.
