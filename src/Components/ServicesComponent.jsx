import React from 'react'

export default function ServicesComponent({ services }) {
  return (
    <div>
         <section className="bg-gradient-to-b from-gray-50 to-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Our Services
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We provide innovative digital solutions to help businesses grow
            and succeed in the modern world.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
            >
              <div className="text-6xl mb-6 text-center">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 text-center leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
      
    </div>
  )
}
