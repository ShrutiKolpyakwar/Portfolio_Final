# Shruti Kolpyakwar - Portfolio

A premium, modern portfolio designed for a Software Engineer transitioning into a Full-Stack/Data Analyst role. Built with React, TypeScript, Vite, and Tailwind CSS.

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Checklist for Personalization

Before deploying, please update the following placeholders with your real information:

- [ ] **Resume**: Place your actual resume PDF in the `public/` directory and name it `resume.pdf`. The download buttons are already configured to point to it.
- [ ] **Emails and Links**: 
  - Update `src/data/profile.ts` with your real email, LinkedIn, and GitHub URLs.
  - Update `src/data/contact.ts` with your real email, LinkedIn, and GitHub URLs.
- [ ] **Projects Info**: Review `src/data/projects.ts` to ensure the project descriptions and tech stacks perfectly match your real implementations (especially EcoSoul AI E-commerce).
- [ ] **Certifications**: Add the completion years and verification links (if available) to `src/data/certifications.ts`.
- [ ] **Contact Form**: Currently, the contact section uses a simple `mailto:` link for reliability and no-backend requirements. If you want a functional form, you can integrate services like Formspree or EmailJS in `Contact.tsx`.

## Project Structure

- `src/components/`: All UI components organized by feature (Home, About, Projects, etc.).
- `src/data/`: Editable data files where your profile information is stored. Modify these instead of diving into the component code.
- `src/styles/` or `index.css`: Global styles, custom variables, and Tailwind directives.
- `public/`: Static assets like your resume and favicon.

## Tech Stack
- React 19
- TypeScript
- Vite
- Tailwind CSS 3
- Lucide React (Icons)
