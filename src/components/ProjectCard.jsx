import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const ProjectCard = ({ slug, title, description, image, tech, code }) => {
    return (
        <div className='glass-card rounded-2xl overflow-hidden hover:-translate-y-2 hover:border-cyan-500/40 transition duration-300 cursor-pointer'>
         <div className="overflow-hidden">
           <img src={image} alt={title} className='w-full h-60 object-cover hover:scale-110 transition duration-500'/>
         </div>
         <div className='p-6'>
           <h3 className='text-xl font-semibold mb-2'>{title}</h3>
           <p className='text-gray-400 mb-4 text-sm'>{description}</p>
           <div className='flex flex-wrap gap-2 mb-6'>
             {tech.map((item, index)=>(
                <span key={index} className='px-3 py-1 bg-teal-900/40 border border-cyan-500/20 rounded-full text-xs'>
                    {item}
                </span>
             ))}
         </div>
         <div className='flex gap-2'>
         <a
           href={code}
           target="_blank"
           rel="noopener noreferrer"
           className='flex-1 text-center px-4 py-2 border border-cyan-500 rounded-lg font-medium hover:bg-cyan-600 transition duration-300 text-sm'
         >
             View Code
         </a>
         <Link
           to={`/project/${slug}`}
           className='flex-1 flex items-center justify-center gap-1 text-center px-4 py-2 bg-teal-700 rounded-lg font-medium hover:bg-teal-600 transition duration-300 text-sm'
         >
             Case Study <FaArrowRight className="text-xs" />
         </Link>
         </div>
        </div>
    </div>
    )
}
export default ProjectCard
