"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0F19] text-white relative overflow-hidden">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <div className="text-2xl font-bold bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent">
            Ringging
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-gray-300">

            <a href="#home" className="hover:text-white transition">
              Home
            </a>

            <a href="#features" className="hover:text-white transition">
              Features
            </a>

            <a href="#workflow" className="hover:text-white transition">
              Workflow
            </a>

            <a href="#dashboard" className="hover:text-white transition">
              Dashboard
            </a>

          </div>

          {/* CTA */}
          <button className="bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-2 rounded-xl text-white font-medium hover:scale-105 transition duration-300 shadow-lg shadow-purple-500/20">
            Book Demo
          </button>

        </div>

      </nav>

      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden">

        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}

      </div>

      {/* Glow Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute bottom-[-120px] right-[-100px] w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6 relative z-10"
      >

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-4xl"
        >

          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-purple-500/30 bg-purple-500/10 px-4 py-2 rounded-full mb-6">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>

            <p className="text-sm text-purple-300">
              AI Voice Recruitment Platform
            </p>
          </div>

          {/* Heading */}
          <h1 className="text-7xl md:text-8xl font-bold mb-6 leading-tight bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.35)]">
            Ringging
          </h1>

          {/* Subheading */}
          <p className="text-2xl text-gray-300 mb-8">
            AI-Powered Voice Screening Agent for HR Teams
          </p>

          {/* Description */}
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Automate candidate screening calls, interview summaries,
            and recruiter workflows with AI-powered voice agents.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 justify-center">

            <button className="bg-gradient-to-r from-purple-600 to-blue-500 hover:scale-105 px-6 py-3 rounded-xl text-white font-medium transition duration-300 shadow-lg shadow-purple-500/20">
              Book Demo
            </button>

            <button className="border border-gray-700 bg-white/5 hover:bg-white/10 px-6 py-3 rounded-xl text-white font-medium transition duration-300">
              Watch Demo
            </button>

          </div>

          {/* Metrics */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-10 text-gray-400">

            <div className="text-center">
              <p className="text-3xl font-bold text-white">10x</p>
              <p className="text-sm">Faster Screening</p>
            </div>

            <div className="text-center">
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-sm">AI Voice Interviews</p>
            </div>

            <div className="text-center">
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-sm">Automated Workflow</p>
            </div>

          </div>

        </motion.div>

      </section>

      {/* Problem Section */}
      <motion.section
        id="features"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-6xl mx-auto py-32 px-6"
      >

        <div className="text-center mb-20">

          <p className="text-purple-400 uppercase tracking-widest text-sm mb-4">
            The Problem
          </p>

          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.35)]">
            Recruiters Waste Hours on Repetitive Screening Calls
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Recruiters spend hours conducting repetitive screening calls,
            manually evaluating candidates, and coordinating interviews, this
            slowing down the entire hiring pipeline.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/10 transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-4">
              Repetitive Calls
            </h3>

            <p className="text-gray-400">
              Recruiters repeatedly ask the same screening questions for every candidate.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/10 transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-4">
              Slow Hiring Process
            </h3>

            <p className="text-gray-400">
              Manual scheduling and follow-ups delay the hiring pipeline significantly.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/10 transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-4">
              Candidate Data Loss
            </h3>

            <p className="text-gray-400">
              Important details like CTC, notice period, and skills often get missed.
            </p>
          </motion.div>

        </div>

      </motion.section>

      {/* Workflow Section */}
      <motion.section
        id="workflow"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-6xl mx-auto py-32 px-6"
      >

        <div className="text-center mb-20">

          <p className="text-blue-400 uppercase tracking-widest text-sm mb-4">
            How It Works
          </p>

          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(96,165,250,0.35)]">
            Automated AI Recruitment Workflow
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Ringging handles the complete candidate screening process
            from resume upload to interview scheduling.
          </p>

        </div>

        <div className="relative max-w-3xl mx-auto">

          <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-purple-500 via-blue-500 to-transparent transform -translate-x-1/2"></div>

          {[
            {
              title: "Upload Resumes",
              desc: "Bulk upload candidate resumes in PDF format for automated AI processing.",
              icon: "📄",
            },
            {
              title: "AI Calls Candidates",
              desc: "AI voice agents automatically initiate screening conversations.",
              icon: "📞",
            },
            {
              title: "Voice Interview",
              desc: "Candidates answer structured screening questions in real time.",
              icon: "🎙️",
            },
            {
              title: "AI Extracts Insights",
              desc: "Extract skills, CTC, notice period, and candidate intelligence instantly.",
              icon: "⚡",
            },
            {
              title: "Recruiter Dashboard",
              desc: "Review transcripts, summaries, and hiring decisions visually.",
              icon: "📊",
            },
            {
              title: "Interview Scheduling",
              desc: "Automatically schedule shortlisted candidates with calendar integration.",
              icon: "📅",
            },
          ].map((step, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`relative flex items-center mb-20 ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >

              <div className="w-[45%] bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-6 hover:bg-white/10 transition duration-300 shadow-2xl shadow-purple-500/10">

                <div className="flex items-center gap-4 mb-4">

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-500 flex items-center justify-center text-2xl shadow-lg shadow-purple-500/30">
                    {step.icon}
                  </div>

                  <div>
                    <p className="text-sm text-purple-400">
                      Step {index + 1}
                    </p>

                    <h3 className="text-2xl font-bold">
                      {step.title}
                    </h3>
                  </div>

                </div>

                <p className="text-gray-400 leading-relaxed">
                  {step.desc}
                </p>

              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg shadow-purple-500/50"></div>

            </motion.div>

          ))}

        </div>

      </motion.section>
{/* Dashboard Section */}
<motion.section
  id="dashboard"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="relative z-10 max-w-7xl mx-auto py-32 px-6"
>

  <div className="text-center mb-20">

    <p className="text-purple-400 uppercase tracking-widest text-sm mb-4">
      Recruiter Dashboard
    </p>

    <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.35)]">
      AI-Powered Candidate Intelligence
    </h2>

    <p className="text-gray-400 max-w-3xl mx-auto text-lg">
      Review candidate summaries, AI insights, interview transcripts,
      and hiring decisions from a unified dashboard.
    </p>

  </div>

  {/* Dashboard Container */}
  <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl shadow-purple-500/10">

    {/* Top Bar */}
    <div className="flex items-center justify-between mb-10">

      <div>
        <h3 className="text-2xl font-bold">
          Candidate Pipeline
        </h3>

        <p className="text-gray-400">
          AI-screened candidates
        </p>
      </div>

      <div className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 flex items-center gap-2">

        <div className="w-2 h-2 rounded-full bg-green-400 animate-ping"></div>

        <span>AI Processing Live</span>

      </div>

    </div>

    {/* Candidate Cards */}
    <div className="grid md:grid-cols-3 gap-6">

      {[
        {
          name: "Rahul Sharma",
          role: "Frontend Developer",
          status: "Shortlisted",
          ctc: "12 LPA",
        },
        {
          name: "Priyansh Patel",
          role: "Backend Engineer",
          status: "Pending",
          ctc: "18 LPA",
        },
        {
          name: "Arjun Mehta",
          role: "AI Engineer",
          status: "Rejected",
          ctc: "22 LPA",
        },
      ].map((candidate, index) => (

        <motion.div
          key={index}
          whileHover={{ y: -8, scale: 1.02 }}
          className="bg-[#111827] border border-white/10 rounded-2xl p-6"
        >

          <div className="flex items-center justify-between mb-6">

            <div>
              <h4 className="text-xl font-semibold">
                {candidate.name}
              </h4>

              <p className="text-gray-400 text-sm">
                {candidate.role}
              </p>
            </div>

            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-500"></div>

          </div>

          <div className="space-y-3 text-sm">

            <div className="flex justify-between">
              <span className="text-gray-400">Expected CTC</span>
              <span>{candidate.ctc}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Notice Period</span>
              <span>30 Days</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">AI Score</span>
              <span>92%</span>
            </div>

          </div>

          <div className="mt-6">

            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">

              <div className="w-[92%] h-full bg-gradient-to-r from-purple-500 to-blue-500"></div>

            </div>

          </div>

          <div className="mt-6 flex items-center justify-between">

            <span className="text-sm text-purple-400">
              {candidate.status}
            </span>

            <button className="text-sm px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition">
              View Details
            </button>

          </div>

        </motion.div>

      ))}

    </div>

  </div>

</motion.section>
{/* Final CTA Section */}
<motion.section
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="relative z-10 py-40 px-6"
>

  <div className="max-w-5xl mx-auto text-center bg-gradient-to-r from-purple-600/10 to-blue-600/10 border border-white/10 rounded-[40px] p-16 backdrop-blur-xl shadow-2xl shadow-purple-500/10">

    <p className="text-purple-400 uppercase tracking-widest text-sm mb-6">
      Start Hiring Smarter
    </p>

    <h2 className="text-6xl font-bold mb-8 bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.35)]">
      Automate Candidate Screening with AI
    </h2>

    <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
      Transform recruiter workflows using AI voice agents,
      automated interview intelligence, and real-time hiring insights.
    </p>

    <div className="flex flex-wrap items-center justify-center gap-6">

      <button className="bg-gradient-to-r from-purple-600 to-blue-500 hover:scale-105 px-8 py-4 rounded-2xl text-white font-medium transition duration-300 shadow-lg shadow-purple-500/20 text-lg">
        Book a Demo
      </button>

      <button className="border border-white/10 bg-white/5 hover:bg-white/10 px-8 py-4 rounded-2xl text-white font-medium transition duration-300 text-lg">
        Contact Sales
      </button>

    </div>

  </div>

</motion.section>
    </main>
  );
}