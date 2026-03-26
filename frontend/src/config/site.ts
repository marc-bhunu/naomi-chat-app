export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Vite + HeroUI",
  description: "Make beautiful websites regardless of your design experience.",
  navItems: [
    {
      label: "Admin",
      href: "/",
    }
  ],
  navMenuItems: [
    {
      label: "Profile",
      href: "/profile",
    }
  ],
  links: {
    github: "https://github.com/heroui-inc/heroui",
  },
};
