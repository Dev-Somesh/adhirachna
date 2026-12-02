import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Helmet } from 'react-helmet';
import { useInView } from '../components/ui/motion';
import { ArrowRight } from 'lucide-react';
import { projects, projectCategories as categories, type Project } from '../data/projects';

const ProjectVisual = ({ project, className = '' }: { project: Project; className?: string }) => {
  const Icon = project.icon;
  return (
    <div className={`bg-gradient-to-br from-adhirachna-darkblue to-adhirachna-blue flex items-center justify-center ${className}`}>
      <Icon className="h-20 w-20 text-white/90" strokeWidth={1.25} aria-hidden="true" />
    </div>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="glass-card overflow-hidden group cursor-pointer h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-64 overflow-hidden">
        <ProjectVisual
          project={project}
          className={`w-full h-full transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        <div className={`absolute inset-0 bg-adhirachna-darkblue bg-opacity-70 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="text-center px-4">
            <div className="text-white text-sm mb-2">{project.location}</div>
            <div className="text-white text-sm mb-4">{project.role}</div>
            <button className="btn-primary">View Details</button>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="text-sm text-adhirachna-blue font-medium mb-2">{project.category}</div>
        <h3 className="text-xl font-semibold mb-2 text-adhirachna-darkblue">{project.title}</h3>
        <p className="text-adhirachna-gray mb-4">{project.description}</p>
        {project.client && <div className="text-sm text-adhirachna-gray">Client: {project.client}</div>}
      </div>
    </div>
  );
};

const ProjectDetail = ({ project, onClose }: { project: Project, onClose: () => void }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <ProjectVisual project={project} className="w-full h-64" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full w-8 h-8 flex items-center justify-center text-adhirachna-darkblue hover:bg-adhirachna-light"
          >
            &times;
          </button>
        </div>
        <div className="p-8">
          <span className="text-sm text-adhirachna-blue font-medium">{project.category}</span>
          <h2 className="text-2xl font-semibold my-2 text-adhirachna-darkblue">{project.title}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            <div>
              <h3 className="text-lg font-medium mb-3 text-adhirachna-darkblue">Project Details</h3>
              <div className="space-y-2">
                <div className="grid grid-cols-2">
                  <span className="text-adhirachna-gray">Location:</span>
                  <span className="font-medium">{project.location}</span>
                </div>
                <div className="grid grid-cols-2">
                  <span className="text-adhirachna-gray">Our role:</span>
                  <span className="font-medium">{project.role}</span>
                </div>
                {project.client && (
                  <div className="grid grid-cols-2">
                    <span className="text-adhirachna-gray">Client:</span>
                    <span className="font-medium">{project.client}</span>
                  </div>
                )}
                {project.year && (
                  <div className="grid grid-cols-2">
                    <span className="text-adhirachna-gray">Year:</span>
                    <span className="font-medium">{project.year}</span>
                  </div>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-3 text-adhirachna-darkblue">Project Scope</h3>
              <p className="text-adhirachna-gray">{project.detailedDescription}</p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <button 
              onClick={onClose}
              className="btn-primary"
            >
              Close Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, isInView } = useInView();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Our Projects | Adhirachna Engineering Solutions</title>
        <meta name="description" content="View our portfolio of successful engineering and infrastructure projects delivered by Adhirachna Engineering Solutions." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow pt-32">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-adhirachna-darkblue mb-6">Our Projects</h1>
            <p className="text-lg text-adhirachna-gray mb-12">
              Explore our portfolio of completed and ongoing engineering projects across various sectors.
              Each project demonstrates our commitment to excellence, innovation, and sustainable development.
            </p>

            <div className="flex flex-wrap justify-center mb-12 gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-adhirachna-blue text-white'
                      : 'bg-white text-adhirachna-gray hover:bg-adhirachna-lightgray'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" ref={ref as React.RefObject<HTMLDivElement>}>
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className={`transition-all duration-700 delay-${index * 150} ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  onClick={() => setSelectedProject(project)}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-16">
                <p className="text-adhirachna-gray text-lg">No projects found in this category.</p>
              </div>
            )}

            <div className="mt-16 glass-card p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-2xl font-semibold mb-4 text-adhirachna-darkblue">Have a Project in Mind?</h2>
                  <p className="text-adhirachna-gray mb-6">
                    We would love to hear about your next engineering project. Our team is ready to provide innovative solutions tailored to your specific needs.
                  </p>
                  <a href="/contact" className="btn-primary inline-flex items-center">
                    Contact Us <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>
                <div className="text-right">
                  <div className="inline-block bg-adhirachna-light p-6 rounded-lg">
                    <div className="text-4xl font-bold text-adhirachna-green mb-2">100+</div>
                    <div className="text-adhirachna-darkblue">Projects Completed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {selectedProject && (
        <ProjectDetail 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </>
  );
};

export default Projects;
