export type NavItem = {
  label: string;
  to: string;
};

export const MAIN_NAV_LINKS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Create Project', to: '/create-project' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Showcase', to: '/#showcase' },
  { label: 'FAQ', to: '/#faq' },
];
