# AntFE Developer Community

## 🌟 Project Overview

**AntFE Developer Community** is a modern technology exchange platform designed for programmers, dedicated to connecting outstanding developers worldwide, sharing cutting-edge technologies, discussing programming practices, and building open-source projects. Here, every programmer can find like-minded partners.

---

## 🛠 Technical Architecture

**Based on template: [nextjs-ai-starter](https://github.com/vadxq/nextjs-ai-starter)**

### Frontend Framework

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js) ![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat&logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat&logo=tailwind-css) ![Base UI](https://img.shields.io/badge/Base_UI-000000?style=flat) ![SWR](https://img.shields.io/badge/SWR-000000?style=flat&logo=vercel) ![Next-intl](https://img.shields.io/badge/Next--intl-000000?style=flat) ![Serwist](https://img.shields.io/badge/Serwist-000000?style=flat)

---

## 📁 Project Structure

```bash
antfe/
├── app/                          # Next.js App Router
│   ├── [locale]/                # Internationalization routes
│   │   ├── layout.tsx           # Global layout
│   │   ├── page.tsx             # Homepage
│   │   └── ~offline/            # PWA offline page
│   ├── api/                     # API routes
│   ├── manifest.ts              # PWA manifest
│   └── sw.ts                    # Service Worker
├── components/                   # React components
│   ├── baseui/                      # Base UI components
│   ├── layout/                  # Layout components
│   │   ├── header.tsx           # Community navigation
│   │   ├── footer.tsx           # Footer
│   │   └── pageLayout.tsx       # Page layout
│   ├── provider/                # Context providers
│   └── themeToggle.tsx          # Theme toggle
├── lib/                         # Utility libraries
│   ├── http/                    # HTTP client
│   ├── i18n/                    # Internationalization config
│   └── utils.ts                 # Common utilities
├── locales/                     # Language files
│   ├── en.json                  # English
│   └── zh-CN.json               # Chinese
└── styles/                      # Style files
    └── globals.css              # Global styles (with liquid glass effects)
```

---

## Community

- `/{locale}/community` shows the latest and following timelines, with short updates, long articles and photos.
- `/{locale}/projects` provides a searchable directory, project links, screenshots and tags.
- `/{locale}/activities` shows upcoming and past events in their original time zones, with venue and registration details.
- The three sections share comments, single-level replies, likes, bookmarks and published revisions. Posts, descriptions and comments use plain text. Photos are uploaded separately.
- Set `COMMUNITY_API_ORIGIN` to the antrs service URL before running Next.js. Initialize the API with its current migrations on an empty UTF-8 PostgreSQL database.

## 🏠 Personal Homepage

Choose a homepage template in Settings or submit an MDX PR following the contribution guide. [Profiles](profiles/README.md)

---

## 🚀 Quick Start

### 1. Requirements

- Node.js 22+
- Git

### 2. Local Development

```bash
# Clone the project
git clone https://github.com/gentleman-org/antfe.git
cd antfe

# Install dependencies
npm ci

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

### 3. Development Scripts

```bash
npm run check             # Run ESLint and TypeScript checks
npm run lint              # Run ESLint
npm run typecheck         # Generate Next.js route types and check TypeScript
npx prettier --write package.json  # Format a specific file
```

---

## 🌟 Community Statistics

- 🧑‍💻 **1000+** Active developers
- 📝 **500+** Technical articles
- 🔧 **100+** Open source projects
- 🌍 **24/7** Community activities

---

## 📋 Development Plan

### 🎯 Short-term Goals

- [ ] **User System**
  - [ ] User registration and login

---

## 🤝 Contributing

We welcome all forms of contributions!

### Ways to Contribute

1. **Code Contributions**: Fix bugs, add features, optimize performance
2. **Documentation Improvements**: Improve documentation, translate content
3. **Community Operations**: Organize events, content moderation, user support
4. **Feedback and Suggestions**: Propose improvements, report issues

### Contribution Process

1. Fork the project
2. Create a feature branch
3. Submit code
4. Create a Pull Request
5. Code review
6. Merge code

---

## 📚 Related Resources

### Official Links

- [GitHub Repository](https://github.com/gentleman-org/antfe)
- [Online Preview](https://antfe.com)
- [Technical Documentation](https://github.com/gentleman-org/antfe/wiki)
- [Issue Feedback](https://github.com/gentleman-org/antfe/issues)

### Community Resources

- [Discord Group](https://antfe.com/dc)
- [Technical Discussions](https://github.com/gentleman-org/antfe/discussions)

---

## 📄 Open Source License

This project is open source under [Apache License 2.0](https://github.com/gentleman-org/antfe/blob/main/LICENSE).

This project is based on the original template project [Apache License 2.0](https://github.com/vadxq/nextjs-ai-starter/blob/main/LICENSE).

---

## 💬 Contact Us

- **Project Maintainer**: [@vadxq](https://github.com/vadxq)
- **Twitter**: [@vadxqDon](https://twitter.com/vadxqDon)

---

**Thank you for your attention to the AntFE Developer Community! Let's build a better developer ecosystem together!** 🚀
