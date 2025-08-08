import React from 'react';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for trying out our platform',
      features: [
        'Access to 10 study materials per month',
        'Basic practice problems',
        'Community forum access',
        'Mobile app access'
      ],
      buttonText: 'Start Free',
      buttonClass: 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
    },
    {
      name: 'Student',
      price: '$9',
      period: '/month',
      description: 'Everything you need for academic success',
      features: [
        'Unlimited access to all study materials',
        'Video tutorials and explanations',
        'Practice exams with detailed solutions',
        'Study group creation',
        'Offline download capability',
        'Priority support'
      ],
      buttonText: 'Start Free Trial',
      buttonClass: 'bg-blue-600 text-white hover:bg-blue-700',
      popular: true
    },
    {
      name: 'Premium',
      price: '$19',
      period: '/month',
      description: 'For serious students who want it all',
      features: [
        'Everything in Student plan',
        'One-on-one tutoring sessions (2 hours/month)',
        'Custom study plan creation',
        'Advanced analytics and progress tracking',
        'Exclusive webinars and workshops',
        'Career guidance and internship tips'
      ],
      buttonText: 'Start Free Trial',
      buttonClass: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Simple, Student-Friendly Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Choose the perfect plan for your academic journey. All plans include a 14-day free trial.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 rounded-2xl border-2 transition-all duration-300 ${
                plan.popular 
                  ? 'border-blue-600 shadow-lg scale-105' 
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 text-lg">{plan.period}</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${plan.buttonClass}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600">
            Need a custom plan for your university?{' '}
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">Contact us</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;