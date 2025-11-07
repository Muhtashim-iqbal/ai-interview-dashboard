import React, { createContext, useContext, useState } from "react";
import { MOCK_QUESTIONS } from "../data/mockQuestions";

const InterviewContext = createContext();

export function InterviewProvider({ children }) {
  const [selectedId, setSelectedId] = useState(MOCK_QUESTIONS[0]?.id || null);
  const [answers, setAnswers] = useState({});

  const selectQuestion = (question) => {
    setSelectedId(question.id);
  };

  const updateAnswer = (questionId, answerText) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        text: answerText,
        savedAt: new Date().toISOString(),
      },
    }));
  };

  return (
    <InterviewContext.Provider
      value={{
        questions: MOCK_QUESTIONS,
        selectedId,
        answers,
        selectQuestion,
        updateAnswer,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
}

export function useInterview() {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error("useInterview must be used within InterviewProvider");
  }
  return context;
}
