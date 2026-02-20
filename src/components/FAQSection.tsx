'use client';

import { useState } from 'react';
import Section from './Section';
import { faqs, faqCategories } from '@/data/faqs';

const categories = faqCategories;

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const filteredFAQs = faqs.filter(faq => faq.category === activeCategory);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <Section
      id="faq"
      title="Frequently Asked Questions"
      subtitle="Find answers to common questions about our home health care services"
      background="white"
      containerClassName="max-w-6xl"
    >
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setActiveCategory(category);
              setOpenFAQ(null);
            }}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
              activeCategory === category
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* FAQ Items */}
      <div className="space-y-4">
        {filteredFAQs.map((faq, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 rounded-xl transition-colors"
            >
              <h3 className="text-lg font-semibold text-gray-900 pr-4">
                {faq.question}
              </h3>
              <div className={`transform transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}>
                <svg
                  className="w-6 h-6 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </button>
            
            {openFAQ === index && (
              <div className="px-6 pb-6">
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="mt-16 bg-blue-50 p-8 rounded-xl text-center">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Still Have Questions?
        </h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Our team is here to help! If you don&apos;t see your question answered above, 
          please don&apos;t hesitate to contact us. We&apos;re happy to discuss your specific 
          needs and how we can help you or your loved one.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+13015351344"
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span className="mr-2">📞</span>
            Call (301) 535-1344
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            <span className="mr-2">💬</span>
            Ask a Question
          </a>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚡</span>
          </div>
          <h4 className="font-bold text-lg text-gray-900 mb-2">Quick Response</h4>
          <p className="text-gray-600 text-sm">
            We respond to inquiries within 2 hours during business hours
          </p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🎯</span>
          </div>
          <h4 className="font-bold text-lg text-gray-900 mb-2">Personalized Care</h4>
          <p className="text-gray-600 text-sm">
            Every care plan is customized to meet your specific needs
          </p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💙</span>
          </div>
          <h4 className="font-bold text-lg text-gray-900 mb-2">Compassionate Support</h4>
          <p className="text-gray-600 text-sm">
            Our team provides not just medical care, but emotional support too
          </p>
        </div>
      </div>
    </Section>
  );
}