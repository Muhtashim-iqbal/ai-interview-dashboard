import React from "react";
import { useInterview } from "../context/InterviewContext";
import { Check } from "lucide-react";

export default function QuestionCard({ question }) {
  const { selectedId, setSelectedId, answers } = useInterview();
  const isSelected = selectedId === question.id;
  const hasAnswer = answers[question.id]?.text;

  return (
    <button
      onClick={() => setSelectedId(question.id)}
      className={`w-full text-left p-3 rounded-lg transition-all duration-150 border mb-2 ${
        isSelected
          ? 'bg-indigo-50 border-indigo-600 shadow-md'
          : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="font-medium text-sm text-gray-800 mb-1">
            {question.title}
          </div>
          <div className="flex items-center text-xs text-gray-500">
            <span>{question.role}</span>
            <span className="mx-1">•</span>
            <span className={`font-medium ${
              question.difficulty === 'Easy' ? 'text-green-600' :
              question.difficulty === 'Medium' ? 'text-yellow-600' :
              'text-red-600'
            }`}>
              {question.difficulty}
            </span>
          </div>
        </div>
        <div className="ml-2 flex items-center text-xs">
          {hasAnswer ? (
            <span className="flex items-center text-indigo-600 font-medium">
              <Check size={14} className="mr-1" />
              Saved
            </span>
          ) : (
            <span className="text-gray-400">New</span>
          )}
        </div>
      </div>
    </button>
  );
}
