import { Blog } from "@/types/blog";

const blogData: Blog[] = [
  {
    id: 1,
    title: "Walmart Store Management Course",
    paragraph:
      "Comprehensive Walmart marketplace management with listings, pricing optimization, and account health monitoring.",
    image: "/images/walmart-course.png",
    author: {
      name: "Samuyl Joshi",
      image: "/images/blog/author-03.png",
      designation: "Graphic Designer",
    },
    tags: ["Walmart"],
    publishDate: "2025",
  },
  {
    id: 2,
    title: "Amazon Store Management Course",
    paragraph:
      "End-to-end Amazon store support including A+ content, inventory strategy, and performance-driven optimization.",
    image: "/images/amazon-course.png",
    author: {
      name: "Musharof Chy",
      image: "/images/blog/author-02.png",
      designation: "Content Writer",
    },
    tags: ["Amazon"],
    publishDate: "2025",
  },
  {
    id: 3,
    title: "eBay Store Management Course",
    paragraph:
      "Expert eBay store care with listing optimization, customer service support, and competitive marketplace analytics.",
    image: "/images/ebay-course.png",
    author: {
      name: "Lethium Deo",
      image: "/images/blog/author-03.png",
      designation: "Graphic Designer",
    },
    tags: ["eBay"],
    publishDate: "2025",
  },
  {
    id: 4,
    title: "Etsy Store Management Course",
    paragraph:
      "Etsy shop management with listing optimization, brand storytelling, and customer support for handmade and vintage sellers.",
    image: "/images/blog/blog-01.jpg",
    author: {
      name: "Ayesha Khan",
      image: "/images/blog/author-02.png",
      designation: "Ecommerce Specialist",
    },
    tags: ["Etsy"],
    publishDate: "2025",
  },
];
export default blogData;
