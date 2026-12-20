import { Link } from "@/types";
import { assetUrl } from "@/lib/utils";

const links: Link[] = [
  {
    title: 'Home',
    href: '/',
    thumbnail: assetUrl('/assets/nav-link-previews/landing.png')
  },
  {
    title: 'About',
    href: '/#about',
    thumbnail: assetUrl('/assets/nav-link-previews/about.png')
  },
  {
    title: 'Skills',
    href: '/#skills',
    thumbnail: assetUrl('/assets/nav-link-previews/skills.png')
  },
  {
    title: 'Projects',
    href: '/#projects',
    thumbnail: assetUrl('/assets/nav-link-previews/projects.png')
  },
  {
    title: 'Blogs',
    href: '/blogs',
    thumbnail: assetUrl('/assets/nav-link-previews/blog.png'),
  },
  {
    title: 'Contact',
    href: '/#contact',
    thumbnail: assetUrl('/assets/nav-link-previews/contact.png')
  }
];

export { links };
