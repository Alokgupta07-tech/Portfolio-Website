// Preload section components for faster navigation
const sectionImports = {
  about: () => import("@/components/AboutSection"),
  skills: () => import("@/components/SkillsSection"),
  projects: () => import("@/components/ProjectsSection"),
  achievements: () => import("@/components/AchievementsSection"),
  contact: () => import("@/components/ContactSection"),
};

type SectionKey = keyof typeof sectionImports;

const preloadedSections = new Set<SectionKey>();

export const preloadSection = (section: SectionKey) => {
  if (!preloadedSections.has(section) && sectionImports[section]) {
    sectionImports[section]();
    preloadedSections.add(section);
  }
};

export const preloadAllSections = () => {
  Object.keys(sectionImports).forEach((key) => {
    preloadSection(key as SectionKey);
  });
};

// Preload on idle to improve perceived performance
export const preloadOnIdle = () => {
  if ("requestIdleCallback" in window) {
    (window as any).requestIdleCallback(() => {
      preloadAllSections();
    });
  } else {
    // Fallback for Safari
    setTimeout(preloadAllSections, 2000);
  }
};

// Get section key from href
export const getSectionFromHref = (href: string): SectionKey | null => {
  const section = href.replace("#", "") as SectionKey;
  return section in sectionImports ? section : null;
};
