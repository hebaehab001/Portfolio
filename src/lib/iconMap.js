import {
    FaHtml5,
    FaCss3Alt,
    FaJsSquare,
    FaReact,
    FaNode,
    FaSass,
    FaGitAlt,
    FaGithub,
    FaBootstrap,
    FaJava,
    FaPython
} from "react-icons/fa";
import { SiCplusplus , SiPostman ,SiNextdotjs, SiTypescript, SiMongodb, SiMysql, SiExpress, SiGraphql, SiTailwindcss, SiShadcnui } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

// Map icon names from data.json to actual icon components
export const iconMap = {
    // Frontend
    FaHtml5,
    FaCss3Alt,
    FaJsSquare,
    FaReact,
    SiNextdotjs,
    SiTypescript,

    // styling
    FaBootstrap,
    SiTailwindcss,
    FaSass,
    SiShadcnui,

    // Backend
    FaNode,
    SiExpress,
    SiGraphql,

    // Database
    SiMongodb,
    SiMysql,

    // Programming Language
    SiCplusplus,
    FaJava,
    FaPython, 

    // Tools
    FaGitAlt,
    FaGithub,
    VscVscode,
    SiPostman,
};

// Function to get icon component by name
export const getIcon = (iconName) => {
    return iconMap[iconName] || null;
};
