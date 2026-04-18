import React from 'react'
import { ArrowUpRight,GitBranch } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: "Learning Management System",
    description:
      "A fully functional Learning Management System (LMS) web application that allows users to explore courses, interact with content, and manage learning seamlessly through an intuitive and responsive interface.",
    image: "/projects/Project1(LMS).png",
    tags: ["React", "JavaScript", "NodeJS"],
    link: "https://lmsprojectreact.netlify.app/",
    github: "#",
  },
  {
    title: "CraveCart Application",
    description:
      "A responsive food ordering web app with category filtering, search functionality, and a seamless add-to-cart experience for users.",
    image: "/projects/Project2(FoodCart).png",
    tags: ["React", "JavaScript", "TailwindCSS"],
    link: "https://crave-cart-360.netlify.app/",
    github: "#",
  },
  {
    title: "Nike E-Commerce Application",
    description:
      "A modern and visually engaging e-commerce landing page showcasing Nike’s latest shoe collection with a clean layout and clear call-to-action.",
    image: "/projects/Project3(NIke).png",
    tags: ["React", "JavaScript", "TailwindCSS"],
    link: "https://nike-land-app.netlify.app/",
    github: "#",
  },
  {
    title: "CLO Virtual-Fashion",
    description:
      "A sleek and modern fashion marketplace interface featuring a dark-themed layout, smart search and filter options, sorting controls, and a visually appealing product grid for browsing clothing items with pricing details.",
    image: "/projects/Project4(CLO).png",
    tags: ["React", "JavaScript", "TailwindCSS"],
    link: "https://clovirtual-fashion.netlify.app/",
    github: "#",
  }
];


function Projects() {
  return (
    <section id='projects' className='py-32 relative overflow-hidden'>
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className='container mx-auto px-6 relative z-10'>
        {/* Section Header */}
         <div className='text-center mx-auto max-w-3xl mb-16'>
            <span className='text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in'>Featured Work</span>
            <h2 className='text-3xl md:text-5xl font-bold my-4 mb-6 animate-fade-in  animation-delay-100 text-secondary-foreground'>
              Projects that
              <span className='font-serif italic font-normal text-white'>{" "}make an impact.</span>
            </h2>
            <p className='text-muted-foreground animate-fade-in animation-delay-100'>
              A selection of my recent work, from complex web application to 
              innovative tools that solve real-world problems.
            </p>
         </div>

         {/* Projects Grid */}
        <div className="max-w-5xl mx-auto">
          <div className='grid md:grid-cols-2 gap-6'>
            {projects.map((project,index)=>(
              <div key={index}
                className='group glass rounded-2xl overflow-hidden animate-fade-in'
                style={{animationDelay:`${(index + 1) * 100}ms`}}
              >

                {/* Image */}
                <div className='relative overflow-hidden h-48'>
                  <img src={project.image} alt={project.title} 
                    className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
                  />
                  <div className='absolute inset-0 bg-linear-to-t from-card via-card/50 to-transparent opacity-60' />

                  {/* Overlay */}
                  <div className='absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                    {/* icons */}
                     <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <FaGithub  className="w-5 h-5" />
                  </a>
                  </div>
                </div>

                {/* Content */}
                <div className='p-4 space-y-1'>
                  <div className='flex items-start justify-between'>
                    <h3 className='text-lg font-semibold group-hover:text-primary transition-colors'>
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="w-5 h-5 
                    text-muted-foreground group-hover:text-primary
                      group-hover:translate-x-1 
                      group-hover:-translate-y-1 transition-all"
                  />
                  </div>

                  <p className='text-muted-foreground text-sm'>
                    {project.description}
                  </p>

                  <div className='flex flex-wrap gap-2'>
                    {project.tags.map((tag,tagIndex) =>(
                      <span key={tagIndex} className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects