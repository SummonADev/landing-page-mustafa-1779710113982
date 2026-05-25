import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import type { FAQ as FAQType } from '@/types';

const faqs: FAQType[] = [
  {
    question: 'Do I need a credit card to get started?',
    answer: 'No! Our Starter plan is completely free and requires no credit card. You can upgrade anytime when you\'re ready.',
  },
  {
    question: 'Can I use Nexus with my existing Git workflow?',
    answer: 'Absolutely. Nexus integrates seamlessly with GitHub, GitLab, and Bitbucket. Push your code and we handle the rest.',
  },
  {
    question: 'What frameworks and languages does Nexus support?',
    answer: 'Nexus supports all major frameworks including React, Next.js, Vue, Svelte, Remix, Node.js, Python, Go, and more. If it runs, we deploy it.',
  },
  {
    question: 'How does the preview environment feature work?',
    answer: 'Every pull request automatically gets its own live preview URL. Share it with your team or clients for review before merging to production.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'Starter users get access to our community forums. Pro users receive priority email support. Enterprise customers get a dedicated Slack channel and a named account manager.',
  },
  {
    question: 'Can I migrate from another platform easily?',
    answer: 'Yes! We offer one-click migration tools for Heroku, Vercel, Netlify, and Render. Our team is also happy to assist with complex migrations.',
  },
];

function FAQItem({ faq }: { faq: FAQType }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/5">
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        onClick={() => setOpen(!open)}
      >
        <span className="text-white font-medium text-sm sm:text-base">{faq.question}</span>
        <ChevronDown
          className={clsx(
            'w-5 h-5 text-white/40 flex-shrink-0 transition-transform duration-300',
            open ? 'rotate-180 text-[#6C63FF]' : ''
          )}
        />
      </button>
      <div
        className={clsx(
          'overflow-hidden transition-all duration-300',
          open ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <p className="text-white/50 text-sm leading-relaxed pb-5">{faq.answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#6C63FF]/10 border border-[#6C63FF]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-sm text-[#6C63FF] font-medium">Got questions?</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>

        {/* FAQs */}
        <div className="bg-[#1A1A2E] card-border rounded-2xl px-6 sm:px-8">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
