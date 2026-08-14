import React from 'react';
import Cplus from './assets/c++logo.png'
import Clogo from './assets/clogo.png'
import Csslogo from './assets/csslogo.png'
import Expresslogo from './assets/expressjslogo.png'
import Figmalogo from './assets/figmalogo.png'
import Htmllogo from './assets/htmllogo.png'
import Jslogo from './assets/jslogo.png'
import Mongodblogo from './assets/mongodblogo.png'
import Mysqllogo from './assets/mysqllogo.png'
import Netlifylogo from './assets/netlifylogo.png'
import Nodejslogo from './assets/nodejslogo.png'
import Reactlogo from './assets/reactlogo.png'
import Reduxlogo from './assets/reduxlogo.png'
import Tailwindlogo from './assets/tailwindlogo.png'
import Tslogo from './assets/tslogo.png'
import Vercellogo from './assets/vercellogo.png'
import Vscodelogo from './assets/vscodelogo.jpg'
import techNovaLogo from './assets/technova.jpg'
import codeCraftLogo from './assets/codecraft.jpg'
import pixelWaveLogo from './assets/pixelwave.jpg'
import brightByteLogo from './assets/brightbyte.png'
import skylineSoftLogo from './assets/skylinesoftware.jpg'
import WeatherApp from './assets/weatherapp.png'
import BlogApp from './assets/blogapp.png'
import Calculator from './assets/calculator.png'
import PasswordGen from './assets/password-gen.png'
import Dseulogo from './assets/dseu.png'
import Cbselogo from './assets/cbse.png'
import Ramovie from './assets/ramovie.png'

interface skill{
    name:string;
    logo:string;
}

interface SkillInfoProps{
    title:string;
    skills:skill[];
}

interface ProjectsProp{
    id:number;
    title:string;
    images:string;
    description:string;
    tags:string[];
    webapp:string;
}

interface EducationProps{
    id:number;
    img:string;
    school:string;
    degree:string;
    board:string;
    date:string;
    grade:string;
    desc:string;
}
export const SkillInfo:SkillInfoProps[] = [
    {
        title:"Frontend",
        skills:[
            {
                name:'Html',
                logo:Htmllogo
            },
            {
                name:'Css',
                logo:Csslogo
            },
            {
                name:'Tailwind Css',
                logo:Tailwindlogo
            },
            {
                name:'Java-script',
                logo:Jslogo
            },
            {
                name:'Redux',
                logo:Reduxlogo
            },
            {
                name:'React JS',
                logo:Reactlogo
            },
            {
                name:'Type-script',
                logo:Tslogo
            } 
                ]
    },
    {
        title:'Backend',
        skills:[
            {
                name:'Node JS',
                logo:Nodejslogo
            },
            {
                name:'Express JS',
                logo:Expresslogo
            },
            {
                name:'Mysql ',
                logo:Mysqllogo
            },
            {
                name:'Mongodb',
                logo:Mongodblogo
            },
        ]
    },
    {
        title:'Language',
        skills:[
            {
                name:'Java-script',
                logo:Jslogo
            },
            {
                name:'C',
                logo:Clogo
            },
            {
                name:'C++ ',
                logo:Cplus
            },
            {
                name:'Type-script',
                logo:Tslogo
            },

        ]
    },
    {
        title:'tools',
        skills:[
            {
                name:'Vercel',
                logo:Vercellogo
            },
            {
                name:'Netlify',
                logo:Netlifylogo
            },
            {
                name:'Vs-code ',
                logo:Vscodelogo
            },
            {
                name:'Figma',
                logo:Figmalogo
            },

        ]
    }
]

export const Projects:ProjectsProp[] =[
{
    id: 1,
    title: "Blog App",
    images: BlogApp,
    description: "A fully functional blog application where users can create, read, update, and delete blog posts. Features a clean and minimal UI with category filtering, search functionality, and a rich text editor for writing engaging content.",
    tags: [
    "React",
    "Appwrite",
    "Tailwind CSS",
    "React Router",
    "React Hook Form",
    "TinyMCE",
    "Authentication",
    "CRUD"
    ],
    webapp: "https://blog-app-virid-ten.vercel.app/"
},
{
    id: 4,
    title: "RAMovie",
    images: Ramovie,
    description: "RAMovie is a modern movie and TV show web application built with React, TypeScript, Vite, and Tailwind CSS. It uses the TMDB API to browse trending content, search movies and TV shows, filter by genres, and watch through an embedded player.",
    tags: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "TMDB API",
    "Axios",
    "React Router",
    "Responsive Design"
   ],
    webapp: "https://ram-ovie.vercel.app/"
},
]

export const education:EducationProps[] = [
  {
    id: 0,
    img: Cbselogo,
    school: "Government Boys Senior Secondary School Molarband no.-2",
    degree: "Secondary Education (10th)",
    board: "CBSE , Delhi",
    date: "2023 - 2024",
    grade: "81%",
    desc: "Completed secondary education with a strong foundation in Mathematics, Science, and Computer Science. Developed problem-solving skills and logical thinking that sparked an interest in technology.",
  },
  {
    id: 1,
    img: Dseulogo,
    school: "Ambedkar Institute of Technology",
    degree: "Diploma in Computer Engineering",
    board: "DSEU , Delhi",
    date: "2024 - 2027",
    grade: "80%",
    desc: "Pursued Diploma in Computer Science with focus on programming fundamentals, data structures, web development, and database management. Gained hands-on experience through various projects and practical labs.",
  },
];
