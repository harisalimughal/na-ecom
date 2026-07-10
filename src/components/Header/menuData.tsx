import { Menu } from "@/types/menu";

const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    path: "#home",
    newTab: false,
  },
  {
    id: 2,
    title: "About",
    path: "#about-us",
    newTab: false,
  },
  {
    id: 3,
    title: "Services",
    path: "#features",
    newTab: false,
    submenu: [
      {
        id: 31,
        title: "Amazon Store Management",
        path: "#features",
        newTab: false,
      },
      {
        id: 32,
        title: "Walmart Store Management",
        path: "#features",
        newTab: false,
      },
      {
        id: 33,
        title: "TikTok Shop Management",
        path: "#features",
        newTab: false,
      },
      {
        id: 34,
        title: "eBay Store Management",
        path: "#features",
        newTab: false,
      },
    ],
  },
  {
    id: 4,
    title: "Stats",
    path: "#stats",
    newTab: false,
  },
  {
    id: 5,
    title: "Reviews",
    path: "#reviews",
    newTab: false,
  },
  {
    id: 6,
    title: "Courses",
    path: "#courses",
    newTab: false,
  },
  {
    id: 7,
    title: "Packages",
    path: "#pricing",
    newTab: false,
  },
];
export default menuData;
