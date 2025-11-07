import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get('/', (req, res) => {
  res.json({ 
    status: 'Server is running!', 
    endpoints: ['/api/feedback'],
    timestamp: new Date().toISOString()
  });
});

// INTELLIGENT MOCK FEEDBACK
app.post("/api/feedback", async (req, res) => {
  console.log("📩 Received feedback request");
  
  try {
    const { question, answer } = req.body;
    
    console.log("Question:", question);
    console.log("Answer:", answer);

    if (!question || !answer) {
      console.log("❌ Missing question or answer");
      return res.status(400).json({ 
        ok: false,
        error: "Missing question or answer" 
      });
    }

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1500));

    // INTELLIGENT SCORING ALGORITHM
    const text = answer.trim().toLowerCase();
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const wordCount = words.length;
    const charCount = text.length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;

    let score = 0;
    let qualityIssues = [];

    // === BASIC CHECKS ===
    
    // 1. Empty or gibberish check
    if (wordCount === 0 || charCount < 10) {
      return res.json({
        ok: true,
        feedback: {
          score: 0,
          summary: "No valid answer provided. Please write a meaningful response.",
          suggestions: [
            "Provide a clear, detailed answer to the question.",
            "Use complete sentences and proper grammar.",
            "Include specific examples or technical details."
          ]
        }
      });
    }

    // 2. Detect random gibberish (repeated characters or nonsense)
    const hasRepeatedChars = /(.)\1{4,}/.test(text); // "aaaa" or "hhhhh"
    const hasOnlyShortWords = words.every(w => w.length <= 3);
    const uniqueWords = [...new Set(words)].length;
    const repetitionRatio = uniqueWords / wordCount;

    if (hasRepeatedChars || (hasOnlyShortWords && wordCount > 5) || repetitionRatio < 0.3) {
      return res.json({
        ok: true,
        feedback: {
          score: 5,
          summary: "Answer appears to be random text or gibberish. Please provide a real answer.",
          suggestions: [
            "Write a genuine response in proper English.",
            "Explain the concept clearly and logically.",
            "Use technical terms relevant to the question."
          ]
        }
      });
    }

    // === QUALITY SCORING ===
    
    // 3. Word count scoring (base score)
    if (wordCount < 10) {
      score = 10;
      qualityIssues.push("Answer is too short");
    } else if (wordCount < 20) {
      score = 25;
      qualityIssues.push("Answer lacks sufficient detail");
    } else if (wordCount < 40) {
      score = 40;
    } else if (wordCount < 70) {
      score = 55;
    } else if (wordCount < 100) {
      score = 65;
    } else if (wordCount < 150) {
      score = 75;
    } else {
      score = 80;
    }

    // 4. Check for technical keywords (based on question type)
    const questionLower = question.toLowerCase();
    let technicalKeywords = [];
    
    // Determine expected keywords based on question
    if (questionLower.includes('css') || questionLower.includes('box model')) {
      technicalKeywords = ['margin', 'padding', 'border', 'content', 'width', 'height', 'box-sizing'];
    } else if (questionLower.includes('react')) {
      technicalKeywords = ['component', 'state', 'props', 'render', 'virtual', 'dom', 'reconciliation'];
    } else if (questionLower.includes('event') || questionLower.includes('delegation')) {
      technicalKeywords = ['event', 'bubble', 'capture', 'listener', 'target', 'parent', 'propagation'];
    } else if (questionLower.includes('accessibility') || questionLower.includes('a11y')) {
      technicalKeywords = ['aria', 'semantic', 'screen reader', 'keyboard', 'alt', 'label', 'contrast'];
    } else {
      // Generic technical terms
      technicalKeywords = ['function', 'method', 'data', 'process', 'system', 'implement', 'example'];
    }

    const foundKeywords = technicalKeywords.filter(keyword => text.includes(keyword));
    const keywordScore = (foundKeywords.length / technicalKeywords.length) * 20;
    score += keywordScore;

    if (foundKeywords.length === 0) {
      qualityIssues.push("Missing relevant technical terminology");
    }

    // 5. Structure check (proper sentences)
    if (sentences >= 2) {
      score += 5;
    } else {
      qualityIssues.push("Answer needs better structure with multiple sentences");
    }

    // 6. Check for examples or explanations
    const hasExample = /example|instance|such as|like|for example|e\.g\.|i\.e\./i.test(text);
    const hasExplanation = /because|since|therefore|thus|means|refers to|defined as/i.test(text);
    
    if (hasExample) {
      score += 5;
    } else {
      qualityIssues.push("Consider adding specific examples");
    }
    
    if (hasExplanation) {
      score += 5;
    }

    // 7. Penalize very generic answers
    const genericPhrases = ['i think', 'i believe', 'maybe', 'probably', 'not sure', 'dont know'];
    const hasGenericPhrases = genericPhrases.some(phrase => text.includes(phrase));
    
    if (hasGenericPhrases) {
      score -= 10;
      qualityIssues.push("Answer seems uncertain or vague");
    }

    // 8. Cap the score
    score = Math.max(0, Math.min(95, Math.round(score)));

    // === GENERATE FEEDBACK ===
    
    let summary;
    let suggestions = [];

    if (score >= 80) {
      summary = "Excellent answer! Well-structured with relevant technical details and examples.";
      suggestions = [
        "Consider adding more real-world applications or edge cases.",
        "You could mention best practices or common pitfalls.",
        "Great use of technical terminology!"
      ];
    } else if (score >= 65) {
      summary = "Good answer with solid understanding, but could be more comprehensive.";
      suggestions = [
        foundKeywords.length < technicalKeywords.length * 0.5 
          ? `Include more relevant terms like: ${technicalKeywords.slice(0, 3).join(', ')}`
          : "Good use of technical terms",
        !hasExample ? "Add specific examples to illustrate your points" : "Good examples provided",
        "Expand on the practical implications or use cases"
      ];
    } else if (score >= 45) {
      summary = "Basic understanding shown, but answer needs more depth and detail.";
      suggestions = [
        `Focus on key concepts: ${technicalKeywords.slice(0, 3).join(', ')}`,
        "Provide concrete examples to support your explanation",
        "Structure your answer with clear introduction, explanation, and conclusion"
      ];
    } else if (score >= 20) {
      summary = "Answer is too brief or lacks relevant information.";
      suggestions = [
        "Write at least 40-50 words for a complete answer",
        `Address these key points: ${technicalKeywords.slice(0, 3).join(', ')}`,
        "Use the STAR method: Situation, Task, Action, Result"
      ];
    } else {
      summary = "Answer needs significant improvement. Provide a more detailed and relevant response.";
      suggestions = [
        "Read the question carefully and address all parts",
        "Use proper technical terminology",
        "Explain your reasoning with examples"
      ];
    }

    console.log(`✅ Score: ${score}% | Words: ${wordCount} | Keywords: ${foundKeywords.length}/${technicalKeywords.length}`);

    return res.json({ 
      ok: true, 
      feedback: {
        score,
        summary,
        suggestions
      }
    });

  } catch (err) {
    console.error("❌ Server error:", err.message);
    console.error(err);
    return res.status(500).json({ 
      ok: false,
      error: err.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`\n🎭 INTELLIGENT MOCK Server running!`);
  console.log(`📡 API: http://localhost:${PORT}/api/feedback`);
  console.log(`🧠 Using SMART feedback logic\n`);
});
