import React from 'react';
import { Calculator, Cpu, Zap, Wrench, Building, Atom } from 'lucide-react';

const Subjects = () => {
  const subjects = [
    {
      icon: Calculator,
      title: 'Mathematics',
      description: 'Calculus, Linear Algebra, Differential Equations',
      materials: '250+ resources',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Cpu,
      title: 'Computer Science',
      description: 'Algorithms, Data Structures, Programming',
      materials: '180+ resources',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Zap,
      title: 'Electrical Engineering',
      description: 'Circuits, Electronics, Signal Processing',
      materials: '220+ resources',
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      icon: Wrench,
      title: 'Mechanical Engineering',
      description: 'Thermodynamics, Mechanics, Materials',
      materials: '200+ resources',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Building,
      title: 'Civil Engineering',
      description: 'Structures, Geotechnical, Transportation',
      materials: '160+ resources',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Atom,
      title: 'Chemical Engineering',
      description: 'Process Design, Thermodynamics, Kinetics',
      materials: '140+ resources',
      color: 'bg-red-100 text-red-600'
    }
  ];

  return (
    <section id="subjects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Study Materials by Subject
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Find comprehensive study materials for your engineering discipline, carefully organized and regularly updated.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subjects.map((subject, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group cursor-pointer"
            >
              <div className={`w-16 h-16 ${subject.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <subject.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                {subject.title}
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {subject.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {subject.materials}
                </span>
                <button className="text-blue-600 hover:text-blue-700 font-medium group-hover:translate-x-1 transition-transform">
                  Explore →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Subjects;