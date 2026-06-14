import React from "react";
import Button from "./ButtonComponent";

export default function HeroComponent(props) {
  return (
    <section className="text-center py-24 px-6 bg-gradient-to-b from-white to-gray-50">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
        Build Your Digital Future
      </h1>

      <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
        We help businesses create modern websites, mobile apps,
        and user-friendly digital experiences.
      </p>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-10">

        {/* Get Started Button */}
        <Button
          text={props.getProp}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 inline-block"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          }
        />

        {/* Learn More Button */}
        <Button
          text={props.learnProp}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 inline-block"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 16v-4m0-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
              />
            </svg>
          }
        />

      </div>
    </section>
  );
}