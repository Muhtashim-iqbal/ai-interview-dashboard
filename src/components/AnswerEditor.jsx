import React, { useMemo, useState, useEffect } from "react";
import { useInterview } from "../context/InterviewContext";
import { Save, Mic } from "lucide-react";

export default function AnswerEditor() {
  const { questions = [], selectedId = null, answers = {}, updateAnswer } = useInterview();

  const q = useMemo(() => {
    if (!questions || !selectedId) return null;
    return questions.find((x) => x.id === selectedId) || null;
  }, [questions, selectedId]);

  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedId && answers[selectedId]) {
      setText(answers[selectedId].text || "");
    } else {
      setText("");
    }
    setFeedback(null);
  }, [selectedId, answers]);

  if (!q) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex items-center justify-center min-h-[70vh]">
        <p className="text-gray-500 font-medium">Please select a question to begin practice.</p>
      </div>
    );
  }

  const onSave = () => {
    updateAnswer(q.id, text);
    alert("Answer saved successfully!");
  };

  const onGetFeedback = async () => {
    setLoading(true);
    setFeedback(null);
    const endpoint = "http://localhost:4000/api/feedback";

    try {
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q.title,
          answer: text,
        }),
      });

      const data = await resp.json();

      if (!resp.ok || !data?.ok) {
        setFeedback({
          score: null,
          summary: data?.error || "Failed to get feedback from the server.",
          suggestions: [],
        });
      } else {
        setFeedback(data.feedback);
      }
    } catch (err) {
      console.error("Network error:", err);
      setFeedback({
        score: null,
        summary: "Connection Error: Cannot reach backend. Is server running?",
        suggestions: [],
      });
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 min-h-[70vh] flex flex-col">
      {/* Question Header */}
      <div className="mb-4 border-b pb-4">
        <h3 className="text-2xl font-bold text-gray-800">{q.title}</h3>
        <div className="text-sm text-indigo-600 font-medium mt-1">
          {q.role} • {q.difficulty}
        </div>
      </div>

      {/* Answer Textarea */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your answer here. Use STAR method (Situation, Task, Action, Result) for behavioral questions."
        className="flex-1 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-4 focus:ring-indigo-100 text-base transition duration-150 shadow-inner"
        style={{ minHeight: "340px" }}
      />

      {/* Action Buttons */}
      <div className="flex items-center gap-4 mt-6 pt-4 border-t">
        <button
          onClick={onSave}
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-150 transform hover:scale-105 flex items-center gap-2"
          disabled={loading}
        >
          <Save size={18} />
          Save Answer
        </button>

        <button
          onClick={onGetFeedback}
          disabled={loading || text.trim().length === 0}
          className={`px-6 py-3 font-semibold rounded-lg shadow-md transition duration-150 flex items-center gap-2 ${
            loading || text.trim().length === 0
              ? "bg-gray-400 text-gray-700 cursor-not-allowed"
              : "bg-white border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-700"
          }`}
        >
          <Mic size={18} />
          {loading ? "Analyzing..." : "Get AI Feedback"}
        </button>

        <div className="ml-auto text-xs text-gray-500">
          {answers[selectedId]?.savedAt
            ? `Last saved: ${new Date(answers[selectedId].savedAt).toLocaleString()}`
            : "Not yet saved"}
        </div>
      </div>

      {/* Feedback Display */}
      {feedback && (
        <div className="mt-6 border-t pt-6 bg-gray-50 p-4 rounded-xl shadow-inner border border-gray-200">
          <h4 className="font-extrabold text-xl text-indigo-700 mb-3 flex items-center gap-2">
            AI Interview Coach Feedback
            {feedback.score !== null && (
              <span
                className={`text-4xl font-black ml-4 px-4 py-1 rounded-full ${
                  feedback.score >= 75
                    ? "bg-green-100 text-green-700"
                    : feedback.score >= 50
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {Math.round(feedback.score)}%
              </span>
            )}
          </h4>

          <div className="text-base text-gray-700 font-medium mb-4 p-3 border-l-4 border-indigo-500 bg-white shadow-sm rounded-md">
            {feedback.summary}
          </div>

          {feedback.suggestions && feedback.suggestions.length > 0 && (
            <div>
              <h5 className="font-bold text-gray-700 mb-2">💡 Key Improvement Suggestions:</h5>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 pl-4">
                {feedback.suggestions.map((suggestion, index) => (
                  <li key={index} className="pl-1">
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
