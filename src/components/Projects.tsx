import React from 'react';
import { ExternalLink, Github, Database, Cloud, Smartphone, Globe } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'File Sharing Platform',
      description: 'Secure cloud-based file sharing platform with JWT authentication, version control, and real-time analytics. Features include file encryption, user management, and detailed usage statistics.',
      tech: ['React', 'Spring Boot', 'PostgreSQL', 'Google Cloud Platform', 'JWT', 'Redis'],
      icon: <Cloud className="w-6 h-6" />,
      github: 'https://github.com/Nikhil-1437',
      demo: '#',
      image: 'https://images.pexels.com/photos/6804597/pexels-photo-6804597.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Full-Stack'
    },
    {
      title: 'Cab Booking System',
      description: 'Comprehensive ride-hailing application with real-time GPS tracking, fare calculation, and payment integration. Built with Java and modern UI principles.',
      tech: ['Java', 'Swing', 'MySQL', 'Google Maps API', 'Payment Gateway'],
      icon: <Smartphone className="w-6 h-6" />,
      github: 'https://github.com/Nikhil-1437',
      demo: '#',
      image: 'https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Mobile'
    },
    {
      title: 'E-Commerce Platform',
      description: 'Modern e-commerce solution with inventory management, order processing, and analytics dashboard. Features responsive design and secure payment processing.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe API', 'Redux', 'Express.js'],
      icon: <Globe className="w-6 h-6" />,
      github: 'https://github.com/Nikhil-1437',
      demo: '#',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Web App'
    },
    {
      title: 'Student Management System',
      description: 'Complete academic management system with student records, course management, grade tracking, and automated report generation.',
      tech: ['Spring Boot', 'React', 'MySQL', 'JPA/Hibernate', 'Material-UI'],
      icon: <Database className="w-6 h-6" />,
      github: 'https://github.com/Nikhil-1437',
      demo: '#',
      image: 'https://images.pexels.com/photos/1181540/pexels-photo-1181540.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Enterprise'
    },
    {
      title: 'Weather Analytics Dashboard',
      description: 'Real-time weather monitoring dashboard with data visualization, forecasting, and alert system. Integrates multiple weather APIs for accurate predictions.',
      tech: ['React', 'Chart.js', 'Weather APIs', 'TypeScript', 'Tailwind CSS'],
      icon: <Cloud className="w-6 h-6" />,
      github: 'https://github.com/Nikhil-1437',
      demo: '#',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Dashboard'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with team features, deadline tracking, and progress visualization. Built for enhanced productivity.',
      tech: ['React', 'Firebase', 'Material-UI', 'PWA', 'Real-time Database'],
      icon: <Smartphone className="w-6 h-6" />,
      github: 'https://github.com/Nikhil-1437',
      demo: '#',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Productivity'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my recent work and technical achievements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                  <div className="text-blue-600">
                    {project.icon}
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {project.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  >
                    <Github size={18} />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors font-medium"
                  >
                    <ExternalLink size={18} />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/Nikhil-1437"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <Github size={20} />
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;