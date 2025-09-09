import React from 'react';
import { Code, Database, Cloud, GitBranch, Smartphone, Palette } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code className="w-8 h-8" />,
      skills: [
        { name: 'Java', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'C/C++', level: 80 },
        { name: 'JavaScript', level: 88 },
        { name: 'SQL', level: 85 }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      icon: <Smartphone className="w-8 h-8" />,
      skills: [
        { name: 'React', level: 85 },
        { name: 'Spring Boot', level: 88 },
        { name: 'Node.js', level: 75 },
        { name: 'Express.js', level: 80 },
        { name: 'Tailwind CSS', level: 85 }
      ]
    },
    {
      title: 'Databases',
      icon: <Database className="w-8 h-8" />,
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'MongoDB', level: 75 },
        { name: 'Redis', level: 70 }
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: <Cloud className="w-8 h-8" />,
      skills: [
        { name: 'Google Cloud Platform', level: 80 },
        { name: 'AWS', level: 75 },
        { name: 'Docker', level: 70 },
        { name: 'Kubernetes', level: 65 }
      ]
    },
    {
      title: 'Tools & Others',
      icon: <GitBranch className="w-8 h-8" />,
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Postman', level: 85 },
        { name: 'Linux', level: 75 }
      ]
    },
    {
      title: 'Design & UI/UX',
      icon: <Palette className="w-8 h-8" />,
      skills: [
        { name: 'Figma', level: 70 },
        { name: 'Adobe XD', level: 65 },
        { name: 'Responsive Design', level: 85 },
        { name: 'Material-UI', level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg text-white mr-4">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 font-medium">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;