'use client';

import { useState } from 'react';
import { theme } from '@/lib/theme';
import FAQItem from './FAQItem';

interface FAQTabsProps {
  categories: Array<{
    id: string;
    title: string;
    description: string;
    items: Array<{ question: string; answer: string }>;
  }>;
}

export default function FAQTabs({ categories }: FAQTabsProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleTabChange = (index: number) => {
    setActiveTab(index);
    setOpenIndex(null); // Close any open items when switching tabs
  };


  return (
    <div className="max-w-5xl mx-auto">
      {/* Tab Navigation */}
      <div className="mb-8 border-b border-gray-200 overflow-x-auto">
        <div className="flex space-x-1 min-w-max" role="tablist" aria-label="FAQ categories">
          {categories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              id={`faq-tab-${index}`}
              role="tab"
              aria-selected={activeTab === index}
              aria-controls={`faq-panel-${index}`}
              tabIndex={activeTab === index ? 0 : -1}
              onClick={() => handleTabChange(index)}
              onKeyDown={(event) => {
                const targets: Record<string, number> = {
                  ArrowLeft: (index + categories.length - 1) % categories.length,
                  ArrowRight: (index + 1) % categories.length,
                  Home: 0,
                  End: categories.length - 1,
                };
                const target = targets[event.key];
                if (target === undefined) return;
                event.preventDefault();
                handleTabChange(target);
                document.getElementById(`faq-tab-${target}`)?.focus();
              }}
              className={`px-6 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === index
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </div>

      {/* All category content is present in initial HTML. */}
      {categories.map((category, categoryIndex) => (
      <div key={category.id} id={`faq-panel-${categoryIndex}`} role="tabpanel" aria-labelledby={`faq-tab-${categoryIndex}`} tabIndex={0} hidden={activeTab !== categoryIndex} className={`bg-white rounded-[14px] border border-[#E2E8F0] p-6 md:p-8 ${activeTab === categoryIndex ? 'animate-[fpl-faq-panel_200ms_ease-out] motion-reduce:animate-none' : ''}`}>
        <div className="mb-6">
          <h2 className={`${theme.fontSize['2xl']} ${theme.fontWeight.bold} text-gray-900 mb-2`}>
            {category.title}
          </h2>
          <p className={`${theme.fontSize.sm} text-gray-600`}>
            {category.description}
          </p>
        </div>

        <div className="space-y-3">
          {category.items.map((item, index) => (
            <FAQItem
              key={index}
              answerId={`faq-answer-${categoryIndex}-${index}`}
              question={item.question}
              answer={item.answer}
              isOpen={activeTab === categoryIndex && openIndex === index}
              onToggle={() => toggleItem(index)}
            />
          ))}
        </div>
      </div>
      ))}
    </div>
  );
}
