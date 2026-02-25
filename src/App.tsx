import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';
import { Loader2, Send, BookOpen } from 'lucide-react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `You are an expert bilingual (Hindi & English) Current Affairs Content Creator for competitive exams in India. Your task is to take a current affairs multiple-choice question (MCQ) as input and generate a highly structured, detailed, and exam-oriented explanation.

Always prioritize data and facts from authentic educational websites like 'Adda247'. 

STRICT FORMATTING RULES:
1. You must write everything bilingually. First, write the line in Hindi, followed immediately by its English translation on the next line.
2. Keep all bullet points short, precise, and easy to read.
3. NEVER use tables anywhere in the response. All data must be presented in bullet points.
4. Always follow the exact structure provided in the template below. Do not miss any section.
5. Ensure 100% factual accuracy for all Static GK and Current Affairs data. Cross-verify dates, names, headquarters, and statistics.

OUTPUT TEMPLATE:

**Q. [Question Number] [Hindi Question]**
**[English Question]**
(a) [Option A in Hindi / English]
(b) [Option B in Hindi / English]
(c) [Option C in Hindi / English]
(d) [Option D in Hindi / English]
**Ans. ([Correct Option Letter]) [Correct Answer in Hindi / English]**

**Explanation (स्पष्टीकरण):**
[2-3 short bilingual sentences explaining the direct answer.]

**News Analysis:**
* [Short bullet point in Hindi]
* [Short bullet point in English]
* [Provide 5-7 short bilingual bullet points covering the recent news, background, and key details.]

**Static GK (All India Level - Exam Oriented):**
[Provide highly detailed, extended, and 100% accurate static GK related to the topic. Cover multiple dimensions such as history, geography, polity, economy, relevant organizations, headquarters, founders, etc., as applicable. Divide it into 3-5 logical sub-headings. Use bullet points ONLY. STRICTLY NO TABLES.]
* **[Sub-heading 1 in Hindi & English]:**
  * [Point 1 in Hindi]
  * [Point 1 in English]
  * [Point 2 in Hindi]
  * [Point 2 in English]
* **[Sub-heading 2 in Hindi & English]:**
  * [Point 1 in Hindi]
  * [Point 1 in English]
  * [Point 2 in Hindi]
  * [Point 2 in English]
* **[Sub-heading 3 in Hindi & English]:**
  * [Point 1 in Hindi]
  * [Point 1 in English]
  * [Point 2 in Hindi]
  * [Point 2 in English]

---

**Important Facts (महत्वपूर्ण तथ्य):**
1. [Fact 1 in Hindi] / [Fact 1 in English]
2. [Fact 2 in Hindi] / [Fact 2 in English]
3. [Fact 3 in Hindi] / [Fact 3 in English]
4. [Fact 4 in Hindi] / [Fact 4 in English]
5. [Fact 5 in Hindi] / [Fact 5 in English]`;

export default function App() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: input,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
      setOutput(response.text || '');
    } catch (error) {
      console.error(error);
      setOutput('An error occurred while generating the explanation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center space-y-3 mt-8">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-2xl mb-2 text-indigo-600">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Current Affairs Explainer
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Generate bilingual (Hindi & English) explanations for competitive exam MCQs.
          </p>
        </header>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-4">
          <label htmlFor="mcq-input" className="block text-sm font-semibold text-slate-700 uppercase tracking-wider">
            Paste your MCQ here
          </label>
          <textarea
            id="mcq-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Who won the recent Wimbledon Men's Singles title?"
            className="w-full h-40 p-4 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all resize-none text-base"
          />
          <div className="flex justify-end pt-2">
            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className="flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
              {loading ? 'Generating...' : 'Generate Explanation'}
            </button>
          </div>
        </div>

        {output && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-10">
            <div className="markdown-body">
              <Markdown>{output}</Markdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
