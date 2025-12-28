import React from 'react';
import { ExternalLink } from 'lucide-react';
import detailedResourcesData from '../data/detailedResourcesData.json';

const Resources = () => {
  return (
    <div className="relative bg-black min-h-screen overflow-hidden">
      {/* Animated background grid */}
      <div
        className="fixed left-0 top-0 inset-0 grid"
        style={{
          backgroundImage: 'radial-gradient(circle, #eeeeee 2px, transparent 2px)',
          backgroundSize: '64px 64px',
          backgroundAttachment: 'fixed',
          opacity: 0.3
        }}
      />

      {/* Animated gradient blobs */}
      <div className="fixed -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="fixed -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="fixed top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      {/* Content wrapper */}
      <div className="relative z-10">
        {/* Header Section */}
        <div className="text-center pt-28 px-4 mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 animate-fadeIn">
            &lt;{detailedResourcesData.title.split(' ').join(' / ')} /&gt;
          </h1>
          <p className="text-gray-300 text-lg md:text-xl font-semibold animate-slideUp">
            {detailedResourcesData.subtitle}
          </p>
          <p className="text-gray-400 text-base md:text-lg mt-4 max-w-3xl mx-auto leading-relaxed">
            {detailedResourcesData.description}
          </p>
        </div>

        {/* Resources by Category */}
        <div className="max-w-7xl mx-auto px-4 pb-20">
          <div className="space-y-20">
            {detailedResourcesData.categories.map((category, index) => (
              <div key={category.id} className="scroll-mt-28">
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-5xl">{category.icon}</span>
                  <h2 className="text-3xl md:text-5xl font-bold text-white">
                    {category.name}
                  </h2>
                </div>

                {/* Resources Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {category.resources.map((resource) => (
                    <ResourceLink
                      key={resource.id}
                      resource={resource}
                      color={category.color}
                    />
                  ))}
                </div>

                {/* Practice Section */}
                {category.practice && (
                  <div className="mt-8 p-6 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">
                      💪 Suggested Practice:
                    </h3>
                    <ul className="space-y-3">
                      {category.practice[0] && typeof category.practice[0] === 'object' ? (
                        category.practice.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-300">
                            <span className="text-green-400 font-bold mt-1">✓</span>
                            <div>
                              <span className="font-semibold">{item.name}</span>
                              {item.link !== '#' && (
                                <a
                                  href={item.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="ml-2 text-blue-400 hover:text-blue-300"
                                >
                                  {item.type}
                                </a>
                              )}
                            </div>
                          </li>
                        ))
                      ) : (
                        category.practice.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-300">
                            <span className="text-green-400 font-bold mt-1">✓</span>
                            <span>{item}</span>
                          </li>
                        ))
                      )}
                    </ul>
                  </div>
                )}

                {/* Divider */}
                {index !== detailedResourcesData.categories.length - 1 && (
                  <div className="mt-16 border-t border-gray-700 opacity-50"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Resource Link Component
const ResourceLink = ({ resource, color }) => {
  const isExternal = resource.link && resource.link !== '#';
  
  return (
    <a
      href={resource.link}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`group relative block p-4 rounded-lg transition-all duration-300 ${
        isExternal ? 'hover:scale-105 cursor-pointer' : 'cursor-default'
      }`}
    >
      {/* Gradient border */}
      {isExternal && (
        <div className={`absolute -inset-0.5 bg-gradient-to-r ${color} rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-300`}></div>
      )}

      {/* Content */}
      <div className={`relative bg-gray-900 bg-opacity-80 p-4 rounded-lg h-full ${
        isExternal ? '' : 'border border-gray-700'
      }`}>
        {/* Type Icon & Title */}
        <div className="flex items-start gap-3 mb-2">
          <span className="text-2xl flex-shrink-0">{resource.type}</span>
          <h4 className="text-sm md:text-base font-bold text-white leading-tight group-hover:text-blue-300 transition duration-300">
            {resource.title}
          </h4>
        </div>

        {/* Note if exists */}
        {resource.note && (
          <p className="text-xs text-gray-400 italic mt-2 pl-11">
            {resource.note}
          </p>
        )}

        {/* External link indicator */}
        {isExternal && (
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition duration-300">
            <ExternalLink size={14} className="text-blue-400" />
          </div>
        )}
      </div>
    </a>
  );
};

export default Resources;
