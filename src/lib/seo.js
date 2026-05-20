const BASE = "https://projectshala.in";

/**
 * generateProjectMetadata(project)
 * Use in any page that shows a single project.
 */
export function generateProjectMetadata(project) {
  const title = `${project.projectName} — ${project.branch} ${project.courseType} College Project`;
  const description = `${project.projectDomain} final year college project for ${project.courseType} students (${project.year}). Branch: ${project.branch}. ${project.techStack?.join(", ") || ""}. Buy on ProjectShala with full documentation.`;
  return { title, description };
}

/**
 * generateCategoryMetadata({ domain, branch, courseType, year })
 * For filter/category pages like /projects?branch=CSE&domain=ML
 */
export function generateCategoryMetadata({ domain, branch, courseType, year = "2025-26" }) {
  if (branch && domain) {
    return {
      title: `${domain} Projects for ${branch} Students ${year}`,
      description: `Browse ${domain} final year college projects for ${branch} students. ${year} batch. Source code + documentation + PPT. Buy on ProjectShala.`,
    };
  }
  if (branch) {
    return {
      title: `${branch} Final Year College Projects ${year} — Buy & Sell`,
      description: `Find real ${branch} final year projects from students. ${year} batch projects with source code and documentation. Buy or sell on ProjectShala.`,
    };
  }
  if (domain) {
    return {
      title: `${domain} College Projects India ${year} — ProjectShala`,
      description: `Browse ${domain} final year projects from engineering and other students. Verified, with source code. Buy or request custom build on ProjectShala.`,
    };
  }
  if (courseType) {
    return {
      title: `${courseType} Final Year Projects ${year} — ProjectShala`,
      description: `Buy ${courseType} final year college projects in India. ${year} batch. All branches. Verified by admin. Full documentation included.`,
    };
  }
  return {
    title: `College Projects India ${year} — Buy & Sell | ProjectShala`,
    description: `Buy final year college projects from Engineering, MBA, BCA, MCA, Diploma students in India. ${year} batch. ProjectShala.`,
  };
}

/**
 * FAQ_SCHEMA
 * Add to /how-it-works page — Google shows these as featured snippets.
 */
export const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I buy a college project online in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. On ProjectShala you can browse real final year projects made by students and buy them. Projects come with source code, documentation and PPT. All projects are verified before listing.",
      },
    },
    {
      "@type": "Question",
      name: "How do I sell my final year college project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fill the sell form on ProjectShala with your project details and share your Google Drive link. Admin reviews it within 24-48 hours. Once approved, your project is listed and you get paid when a buyer is interested.",
      },
    },
    {
      "@type": "Question",
      name: "What is the best final year project for CSE students?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Popular CSE final year project ideas include machine learning projects (face recognition, disease prediction), full stack web apps (hospital management, e-commerce), IoT systems, and AI-based projects. Browse all on ProjectShala.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a custom final year project built for me?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ProjectShala offers a custom build service. Fill the custom build form, describe your requirements, get a quote from our team, and receive your complete project with full documentation.",
      },
    },
    {
      "@type": "Question",
      name: "Which final year project is best for mechanical engineering?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Top mechanical engineering final year project ideas include solar-powered vehicles, CNC machines, hydraulic arms, robotic arms, smart irrigation, automated conveyor systems, and renewable energy projects.",
      },
    },
    {
      "@type": "Question",
      name: "What documents come with a college project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Projects on ProjectShala include source code, project report/documentation, PPT presentation, and abstract. All documents are shared via Google Drive.",
      },
    },
    {
      "@type": "Question",
      name: "Can MBA students buy final year projects on ProjectShala?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ProjectShala has MBA final year projects across marketing, finance, HR, and operations. Browse by course type — MBA projects with complete documentation are available.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a final year project cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Project prices vary. Custom builds start from ₹2,000 depending on complexity. Contact ProjectShala for a quote based on your specific requirements.",
      },
    },
    {
      "@type": "Question",
      name: "Is student contact information shared publicly on ProjectShala?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Student names, phone numbers, and email addresses are kept private. Only the project name and domain are shown publicly. Contact happens through ProjectShala admin.",
      },
    },
    {
      "@type": "Question",
      name: "Which college project ideas are trending in 2025-26?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Trending 2025-26 college project topics include AI/ML projects (disease detection, recommendation systems), IoT smart systems, full stack MERN apps, deep learning computer vision, blockchain projects, and data science dashboards.",
      },
    },
  ],
};

/**
 * BreadcrumbSchema
 * Usage: <BreadcrumbSchema items={[{name:'Home',href:'/'},{name:'Projects',href:'/projects'}]} />
 */
export function BreadcrumbSchema({ items }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${BASE}${item.href}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * CategoryPageSEO
 * Drop into any category/filter page.
 */
export function CategoryPageSEO({ domain, branch, courseType, projectCount }) {
  const name = domain || branch || courseType || "College Projects";
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${name} Final Year Projects`,
    description: `Browse ${projectCount}+ ${name} college projects from real students in India.`,
    url: `${BASE}/projects`,
    numberOfItems: projectCount,
    publisher: { "@type": "Organization", name: "ProjectShala", url: BASE },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
