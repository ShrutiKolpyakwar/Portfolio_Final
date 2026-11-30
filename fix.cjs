const fs = require('fs');
const path = require('path');

function replaceInFile(filePath, replacements) {
    const fullPath = path.join(__dirname, filePath);
    if (!fs.existsSync(fullPath)) return;
    let content = fs.readFileSync(fullPath, 'utf8');
    for (const [search, replace] of replacements) {
        content = content.replace(new RegExp(search, 'g'), replace);
    }
    fs.writeFileSync(fullPath, content);
}

const reactReplacements = [
    ["import React from 'react';\n", ""],
    ["import React, { ", "import { "],
];

// App.tsx
replaceInFile('src/App.tsx', reactReplacements);
// About.tsx
replaceInFile('src/components/about/About.tsx', reactReplacements);
// Contact.tsx
replaceInFile('src/components/contact/Contact.tsx', reactReplacements);
// Education.tsx
replaceInFile('src/components/education/Education.tsx', reactReplacements);
// Experience.tsx
replaceInFile('src/components/experience/Experience.tsx', reactReplacements);
// Hero.tsx
replaceInFile('src/components/home/Hero.tsx', [
    ...reactReplacements,
    ["import { Github, Linkedin, ArrowRight, Terminal } from 'lucide-react';", "import { ArrowRight, Terminal } from 'lucide-react';\nimport { GithubIcon, LinkedinIcon } from '../ui/Icons';"],
    ["<Github", "<GithubIcon"],
    ["<Linkedin", "<LinkedinIcon"]
]);
// Container.tsx
replaceInFile('src/components/layout/Container.tsx', [
    ["import React, { ReactNode } from 'react';", "import type { ReactNode } from 'react';"]
]);
// Footer.tsx
replaceInFile('src/components/layout/Footer.tsx', [
    ...reactReplacements,
    ["import { Github, Linkedin, Mail } from 'lucide-react';", "import { Mail } from 'lucide-react';\nimport { GithubIcon, LinkedinIcon } from '../ui/Icons';"],
    ["<Github", "<GithubIcon"],
    ["<Linkedin", "<LinkedinIcon"]
]);
// Navbar.tsx
replaceInFile('src/components/layout/Navbar.tsx', [
    ...reactReplacements,
    ["import { profileData } from '../../data/profile';\n", ""]
]);
// Projects.tsx
replaceInFile('src/components/projects/Projects.tsx', [
    ...reactReplacements,
    ["import { ExternalLink, Github, Folder } from 'lucide-react';", "import { ExternalLink, Folder } from 'lucide-react';\nimport { GithubIcon } from '../ui/Icons';"],
    ["<Github", "<GithubIcon"]
]);
// Skills.tsx
replaceInFile('src/components/skills/Skills.tsx', reactReplacements);
// Data files
replaceInFile('src/data/certifications.ts', [["import { Certification }", "import type { Certification }"]]);
replaceInFile('src/data/experience.ts', [["import { Experience }", "import type { Experience }"]]);
replaceInFile('src/data/skills.ts', [["import { SkillCategory }", "import type { SkillCategory }"]]);
