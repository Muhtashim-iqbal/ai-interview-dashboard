import React from "react";
import Header from "./components/Header";
import QuestionList from "./components/QuestionList";
import AnswerEditor from "./components/AnswerEditor";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#1a1a2e] transition-colors">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Subtitle */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Practice for your next interview using real-time AI feedback.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Questions */}
          <aside className="lg:col-span-4">
            <QuestionList />
          </aside>

          {/* Right Content - Answer Editor */}
          <div className="lg:col-span-8">
            <AnswerEditor />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-gray-500 dark:text-gray-400">
            Data handling notice: Your answers are processed by AI for feedback generation only. Version 1.0.
          </p>
        </div>
      </footer>
    </div>
  );
}
