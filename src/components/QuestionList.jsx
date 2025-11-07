import React, { useState } from "react";
import { Search } from "lucide-react";
import { useInterview } from "../context/InterviewContext";
import { MOCK_QUESTIONS } from "../data/mockQuestions";

export default function QuestionList() {
  const [searchTerm, setSearchTerm] = useState("");
  const { selectedQuestion, selectQuestion } = useInterview();

  const filteredQuestions = MOCK_QUESTIONS.filter((q) =>
    q.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-600 bg-green-50 border-green-200";
      case "Medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "Hard":
        return "text-red-600 bg-red-50 border-red-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-bold text-gray-900">Questions</h2>
        <p className="text-xs text-gray-500 mt-1">
          Select a question to practice
        </p>
      </div>

      {/* Search Box */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Question List */}
      <div className="overflow-y-auto max-h-[calc(100vh-320px)] p-2">
        {filteredQuestions.length === 0 ? (
          <div className="p-6 text-center text-gray-500 text-sm">
            No questions found
          </div>
        ) : (
          <div className="space-y-2">
            {filteredQuestions.map((question) => {
              const isSelected = selectedQuestion?.id === question.id;
              
              return (
                <button
                  key={question.id}
                  onClick={() => selectQuestion(question)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50 shadow-md"
                      : "border-gray-200 bg-white hover:border-indigo-300 hover:bg-gray-50"
                  }`}
                >
                  {/* Badge & New Tag */}
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border ${getDifficultyColor(
                        question.difficulty
                      )}`}
                    >
                      {question.difficulty}
                    </span>
                    
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                      New
                    </span>
                  </div>

                  {/* Question Title */}
                  <h3 className="text-sm font-semibold text-gray-900 mb-1 leading-tight">
                    {question.title}
                  </h3>

                  {/* Role */}
                  <p className="text-xs text-gray-500 font-medium">
                    {question.role}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
