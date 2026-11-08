import React from 'react';
import { Outlet } from 'react-router-dom';
import './Projects.scss';

export default function Projects() {
 
    return (
    <section className='projects' id="projects">
     
        <Outlet /> 
  
    </section>
    )
}



 
 


