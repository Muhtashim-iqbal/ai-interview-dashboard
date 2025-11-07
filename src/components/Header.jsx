import React, { useState, useEffect } from "react";
import {
  Settings,
  LogOut,
  Moon,
  Sun,
  BarChart,
  HelpCircle,
  Trash2,
  User,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const [showSettings, setShowSettings] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  const profileUrl = "https://i.pravatar.cc/80?u=guest123"; // Example avatar URL

  const handleClearData = () => {
    if (confirm("⚠️ This will delete all your saved answers. Continue?")) {
      localStorage.removeItem("ai_interview_answers");
      localStorage.removeItem("ai_interview_selected");
      alert("✅ All data cleared!");
      window.location.reload();
    }
  };

  const showProgress = () => {
    const answers = JSON.parse(localStorage.getItem("ai_interview_answers") || "{}");
    const count = Object.keys(answers).length;
    const totalWords = Object.values(answers).reduce((sum, ans) => {
      return sum + (ans.text?.split(/\s+/).length || 0);
    }, 0);

    alert(
      `📊 Your Progress:\n\n✅ Answered: ${count} questions\n📝 Total words: ${totalWords}\n⏰ Keep practicing!`
    );
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            {/* Gradient Logo */}
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">AI</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">
                AI Interview Practice
              </h1>
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-3">
            {/* Settings Button */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowSettings(!showSettings);
                  setShowProfile(false);
                }}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Settings"
              >
                <Settings
                  size={20}
                  className="text-gray-600 hover:text-indigo-600 transition-colors"
                />
              </button>
              {showSettings && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <button
                    onClick={() => {
                      toggleDarkMode();
                      setShowSettings(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-gray-50 flex items-center gap-3 text-sm text-gray-700 transition-colors"
                  >
                    {darkMode ? (
                      <Sun size={18} className="text-yellow-500" />
                    ) : (
                      <Moon size={18} className="text-indigo-600" />
                    )}
                    <span className="font-medium">
                      {darkMode ? "Light Background" : "Dark Background"}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      showProgress();
                      setShowSettings(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-gray-50 flex items-center gap-3 text-sm text-gray-700 transition-colors"
                  >
                    <BarChart size={18} className="text-green-600" />
                    <span className="font-medium">View Statistics</span>
                  </button>
                  <button
                    onClick={() => {
                      alert(
                        "💡 Tips:\n\n• Use STAR method for behavioral questions\n• Include specific examples\n• Aim for 50-100 words per answer\n• Review feedback carefully"
                      );
                      setShowSettings(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-gray-50 flex items-center gap-3 text-sm text-gray-700 transition-colors"
                  >
                    <HelpCircle size={18} className="text-blue-600" />
                    <span className="font-medium">Help & Tips</span>
                  </button>
                  <hr className="my-2 border-gray-200" />
                  <button
                    onClick={handleClearData}
                    className="w-full px-4 py-2.5 text-left hover:bg-red-50 text-red-600 flex items-center gap-3 text-sm transition-colors"
                  >
                    <Trash2 size={18} />
                    <span className="font-medium">Clear All Data</span>
                  </button>
                </div>
              )}
            </div>
            {/* Profile Button */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowSettings(false);
                }}
                className="w-10 h-10 rounded-full overflow-hidden shadow-md border border-gray-200"
                aria-label="Profile"
              >
                <img
                  src={profileUrl}
                  alt="profile"
                  className="object-cover w-full h-full"
                />
              </button>
              {showProfile && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-3 z-50">
                  <div className="px-4 py-3 border-b border-gray-200">
                    <p className="text-sm font-semibold text-gray-900">Guest User</p>
                    <p className="text-xs text-gray-500 mt-0.5">Practice Mode Active</p>
                  </div>
                  <button
                    onClick={() => {
                      alert("👤 Profile editing coming soon!");
                      setShowProfile(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-gray-50 text-sm text-gray-700 transition-colors"
                  >
                    ✏️ Edit Profile
                  </button>
                  <button
                    onClick={() => {
                      showProgress();
                      setShowProfile(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-gray-50 text-sm text-gray-700 transition-colors"
                  >
                    📈 My Progress
                  </button>
                  <button
                    onClick={() => {
                      const answers = JSON.parse(
                        localStorage.getItem("ai_interview_answers") || "{}"
                      );
                      if (Object.keys(answers).length > 0) {
                        const data = JSON.stringify(answers, null, 2);
                        const blob = new Blob([data], { type: "application/json" });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = "my-interview-answers.json";
                        a.click();
                        alert("✅ Downloaded!");
                      } else {
                        alert("❌ No answers yet!");
                      }
                      setShowProfile(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-gray-50 text-sm text-gray-700 transition-colors"
                  >
                    💾 Export Answers
                  </button>
                  <hr className="my-2 border-gray-200" />
                  <button
                    onClick={() => {
                      alert("👋 Sign out coming soon!");
                      setShowProfile(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-red-50 text-red-600 text-sm flex items-center gap-2 transition-colors"
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {(showSettings || showProfile) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowSettings(false);
            setShowProfile(false);
          }}
        />
      )}
    </header>
  );
}
