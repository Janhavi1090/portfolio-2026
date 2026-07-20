export interface Project {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  tape?: string;
  tag?: string;
  link: string;
  rotation: number;
  bg: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Terractive",
    subtitle: "Brand Identity • Motion",
    image: "/projects/terractive.png",
    tape: "/tape-pink.png",
    tag: "featured",
    link: "https://your-link.com",
    rotation: -1.5,
    bg: "#F7F2EB",
  },

  {
    id: 2,
    title: "Dot & Key",
    subtitle: "Social Media Design",
    image: "/projects/dotkey.png",
    tape: "/tape-yellow.png",
    tag: "beauty",
    link: "https://your-link.com",
    rotation: 0.8,
    bg: "#FDF7EF",
  },

  {
    id: 3,
    title: "Bhindi AI",
    subtitle: "Creative + AI",
    image: "/projects/bhindi.png",
    tape: "/tape-green.png",
    tag: "ai",
    link: "https://your-link.com",
    rotation: -0.6,
    bg: "#F6F1E8",
  },

  {
    id: 4,
    title: "IMFS",
    subtitle: "Landing Page",
    image: "/projects/imfs.png",
    tape: "/tape-blue.png",
    tag: "web",
    link: "https://your-link.com",
    rotation: 1.2,
    bg: "#FBF5ED",
  },

  {
    id: 5,
    title: "Editorial",
    subtitle: "Creative Direction",
    image: "/projects/editorial.png",
    tape: "/tape-pink.png",
    tag: "design",
    link: "https://your-link.com",
    rotation: -1,
    bg: "#F7F2EB",
  },
];