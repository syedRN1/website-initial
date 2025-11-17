'use client';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center px-6 py-12 bg-gradient-to-b from-white via-sky-50 to-blue-100 text-slate-800">
      {/* Hero */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        animate="show"
        className="text-center max-w-3xl mb-20"
      >
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-700 via-purple-600 to-teal-500 text-transparent bg-clip-text mb-4">
          Syed — Nurse + Coder
        </h1>
        <p className="text-xl text-slate-700">
          bridging clinical care and computer science to reprogram the future of healthcare.
        </p>
      </motion.section>

      {/* Sections */}
      {[
        {
          title: 'About Me',
          content:
            'Nursing student with a background in computer science + public health. Building tools that care better.',
        },
        {
          title: 'Community Work',
          content:
            '• Mental health workshops\n• Shelter outreach\n• Public health drives\n• Peer education',
        },
        {
          title: 'Interests',
          content:
            'Digital health • Trauma-informed UX • Policy design • Medical AI • Systems change',
        },
        {
          title: 'Blog',
          content: 'Reflections + essays coming soon. Will be spicy.',
        },
      ].map((section, idx) => (
        <motion.section
          key={idx}
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <h2 className="text-2xl font-semibold text-blue-700 mb-2">{section.title}</h2>
          <p className="whitespace-pre-line text-slate-700">{section.content}</p>
        </motion.section>
      ))}

      {/* Resume */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-2xl font-semibold text-blue-700 mb-2">Resume</h2>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-5 py-2.5 rounded bg-blue-600 text-white hover:bg-blue-700 shadow-md transition"
        >
          View My Resume
        </a>
      </motion.section>
    </main>
  );
}
