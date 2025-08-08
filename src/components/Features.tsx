import React from 'react';
import { BookOpen, Video, Users, Award, Clock, Download } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Curated Study Notes',
      description: 'Access comprehensive notes written and reviewed by top engineering students and professors.'
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Learn complex concepts through step-by-step video explanations and visual demonstrations.'
    },
    {
      icon: Users,
      title: 'Study Groups',
      description: 'Connect with peers, form study groups, and collaborate on challenging engineering problems.'
    },
    {
      icon: Award,
      title: 'Practice Exams',
      description: 'Test your knowledge with real exam questions and detailed solutions from previous years.'
    },
    {
      icon: Clock,
      title: 'Study Scheduler',
      description: 'Plan your study sessions effectively with our intelligent scheduling and reminder system.'
    },
    {
      icon: Download,
      title: 'Offline Access',
      description: 'Download materials for offline study. Perfect for studying on the go or in low-connectivity areas.'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to Excel
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Our platform provides all the tools and resources engineering students need to succeed academically.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors">
                <feature.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;