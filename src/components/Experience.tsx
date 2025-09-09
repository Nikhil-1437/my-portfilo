import React from 'react';
import { Calendar, MapPin, Award, BookOpen, Trophy, Users } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Full-Stack Development Intern',
      company: 'Tech Solutions Ltd',
      duration: 'Jun 2024 - Aug 2024',
      location: 'Remote',
      type: 'Internship',
      description: 'Developed and maintained web applications using React and Spring Boot. Collaborated with senior developers on client projects.',
      achievements: [
        'Built responsive web interfaces improving user engagement by 25%',
        'Implemented RESTful APIs serving 1000+ daily requests',
        'Optimized database queries reducing response time by 40%'
      ]
    },
    {
      title: 'Software Development Trainee',
      company: 'Innovation Hub',
      duration: 'Jan 2024 - May 2024',
      location: 'Hybrid',
      type: 'Training',
      description: 'Intensive training program focusing on modern web development technologies and software engineering best practices.',
      achievements: [
        'Completed 120+ hours of hands-on coding projects',
        'Mastered Git workflow and collaborative development',
        'Built 5+ full-stack applications from scratch'
      ]
    }
  ];

  const achievements = [
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
      organization: 'Oracle',
      date: '2025',
      icon: <Award className="w-5 h-5" />,
      description: 'Certified in Oracle Cloud Infrastructure fundamentals and core services'
    },
    {
      title: 'AI & Data Analytics Virtual Internship',
      organization: 'AICTE, Shell India & Edunet Foundation',
      date: 'Jul 2025 - Aug 2025',
      icon: <BookOpen className="w-5 h-5" />,
      description: '4-week virtual internship focused on Green Skills under Skills4Future program'
    },
    {
      title: 'Google Developer Certificate',
      organization: 'EduSkill & Google',
      date: '2024',
      icon: <Award className="w-5 h-5" />,
      description: 'Completed Google Developer certification program through EduSkill'
    },
    {
      title: 'Google Cloud Labs Completion',
      organization: 'Google Cloud',
      date: '2024',
      icon: <Award className="w-5 h-5" />,
      description: 'Completed advanced cloud computing labs and certifications'
    },
    {
      title: 'Coursera Full-Stack Specialization',
      organization: 'Coursera',
      date: '2023',
      icon: <BookOpen className="w-5 h-5" />,
      description: 'Full-Stack Web Development with React and Node.js'
    },
    {
      title: 'Hackathon Winner',
      organization: 'KL University',
      date: '2023',
      icon: <Trophy className="w-5 h-5" />,
      description: 'First place in university-wide coding hackathon'
    },
    {
      title: 'Programming Club President',
      organization: 'KL University',
      date: '2023-2024',
      icon: <Users className="w-5 h-5" />,
      description: 'Led a team of 50+ students in organizing tech events'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Experience & Achievements
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My professional journey and notable accomplishments
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience Section */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-blue-600" />
              Work Experience
            </h3>
            
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-1">
                        {exp.title}
                      </h4>
                      <p className="text-blue-600 font-semibold mb-2">
                        {exp.company}
                      </p>
                    </div>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {exp.type}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span className="text-sm">{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span className="text-sm">{exp.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4">
                    {exp.description}
                  </p>
                  
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-2">Key Achievements:</h5>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="text-gray-600 text-sm flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Section */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-teal-600" />
              Certifications & Awards
            </h3>
            
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-teal-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-teal-100 rounded-lg text-teal-600 flex-shrink-0">
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">
                        {achievement.title}
                      </h4>
                      <p className="text-teal-600 font-medium text-sm mb-2">
                        {achievement.organization} • {achievement.date}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-purple-600" />
                Education
              </h3>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      Bachelor of Technology - Computer Science
                    </h4>
                    <p className="text-purple-600 font-semibold mb-2">
                      KL University, Vijayawada
                    </p>
                    <p className="text-gray-600 mb-4">
                      Currently pursuing B.Tech in Computer Science and Engineering with focus on software development and emerging technologies.
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>2021 - 2025 (Expected)</span>
                      <span>•</span>
                      <span>CGPA: 8.5/10</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;