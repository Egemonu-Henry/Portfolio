import { SiJavascript } from "react-icons/si";
import { BsJavascript } from "react-icons/bs";
import { FaNodeJs } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiTypescript } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { TbBrandNextjs } from "react-icons/tb";

export const NavLinks = [
    {
        id: 1,
        url: "#home",
        label: "Home"
    },
    {
        id: 2,
        url: "#service",
        label: "Services"
    },
    {
        id: 3,
        url: "#resume",
        label: "Resume"
    },
    {
        id: 4,
        url: "#work",
        label: "Works"
    },
    {
        id: 5,
        url: "#skill",
        label: "Skills"
    },
    // {
    //     id: 7,
    //     url: "#testimonial",
    //     label: "Testimonials"
    // },
    {
        id: 6,
        url: "#contact",
        label: "Contacts"
    },
];

export const Skills =[
    {
        id: 1,
        name: 'JavaScript',
        icon: SiJavascript ,
        icons: BsJavascript ,
        percentage: 60,
    },
    {
        id: 2,
        name: 'NodeJs',
        icon: FaNodeJs ,
        percentage: 40,
    },
    {
        id: 3,
        name: 'Tailwind css',
        icon: RiTailwindCssFill,
        percentage: 90,
    },
    {
        id: 4   ,
        name: 'Typescript',
        icon: SiTypescript,
        percentage: 40,
    },
    {
        id: 5,
        name: 'React',
        icon: FaReact,
        percentage: 60,
    },
    {
        id: 6,
        name: 'Next.js',
        icon: TbBrandNextjs,
        percentage: 60,
    },
    
]