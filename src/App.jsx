import React, { useState, useRef, useEffect } from "react";

const SAMPLE_REFLECTIONS = [
  {
    id: "robotics",
    label: "Robotics Setback",
    student: "Student A · Grade 10",
    text: "Our robotics arm kept failing two days before the regional showcase, and I almost wanted to let someone else handle the wiring. Instead, I stayed after school with my teammate, mapped out each connection on a whiteboard, and realized our power distribution was backwards. Once we fixed it, I made sure to thank my teammate for keeping me calm—now I actually want to mentor newer students next semester.",
  },
  {
    id: "essay",
    label: "Finding Voice",
    student: "Student B · Grade 11",
    text: "I used to think good writing meant sounding complicated, so I hated English class. When our teacher asked us to write about a real issue in our neighborhood, I interviewed a family elder about how the bus routes changed their commute. Hearing that perspective made me curious about urban planning, and for the first time I felt proud of turning in a draft because it mattered to someone real.",
  },
  {
    id: "team",
    label: "Group Project Friction",
    student: "Student C · Grade 9",
    text: "In history class, one person in my group wasn't doing their slides and I was really frustrated. Before complaining to the teacher, I asked if something was going on and found out they had been working late shifts to help their family. We split the outline into smaller chunks they could finish on the bus, and we ended up presenting together and doing really well.",
  },
];

const RUBRIC_RULES = [
  {
    skill: "Grit & Perseverance",
    badge: "bg-[#EEF6F2] text-[#1B4332] border-[#C8E0D4]",
    bar: "bg-[#1B4332]",
    keywords: ["stayed", "kept", "failing", "fixed", "almost", "chunks", "after school", "mapped", "again", "hard"],
    criterion: "Shows sustained effort or problem-solving after encountering a setback.",
    habit: "When you hit a blocker this week, write down one small next step before stepping away.",
    educatorPrompt: "What helped you decide to stick with this instead of handing it off?",
  },
  {
    skill: "Purpose",
    badge: "bg-[#F3EFEA] text-[#4A3B2C] border-[#DDD3C5]",
    bar: "bg-[#6B533B]",
    keywords: ["mentor", "mattered", "proud", "want to", "future", "real issue", "neighborhood", "help their family", "next semester"],
    criterion: "Connects personal effort to a meaningful goal, identity, or contribution to others.",
    habit: "Spend 5 minutes noting one activity this week that felt genuinely meaningful to you.",
    educatorPrompt: "Who or what made this work feel more meaningful than a typical assignment?",
  },
  {
    skill: "Perspective-Taking",
    badge: "bg-[#EBF3F5] text-[#1E4E5F] border-[#C7DFE6]",
    bar: "bg-[#256377]",
    keywords: ["perspective", "elder", "found out", "asked if", "someone else", "interviewed", "hearing", "understand", "their family"],
    criterion: "Considers another person's context, feelings, or viewpoint before reacting.",
    habit: "In one conversation this week, ask a clarifying question before offering your own view.",
    educatorPrompt: "How did pausing to ask about someone else's perspective change your approach?",
  },
  {
    skill: "Growth Mindset",
    badge: "bg-[#FBF3E4] text-[#7A4B00] border-[#EAD3A6]",
    bar: "bg-[#B4690E]",
    keywords: ["realized", "used to think", "first time", "learned", "curious", "draft", "better", "try", "changed"],
    criterion: "Frames challenges or past assumptions as opportunities to learn and adjust.",
    habit: "Replace one 'I'm bad at this' thought this week with 'I'm still figuring out how to...'",
    educatorPrompt: "What did this experience teach you about how you learn best?",
  },
  {
    skill: "Gratitude & Belonging",
    badge: "bg-[#F8ECEF] text-[#6E2B3B] border-[#E7C8D0]",
    bar: "bg-[#963B51]",
    keywords: ["thank", "teammate", "together", "calm", "team", "group", "proud", "support"],
    criterion: "Recognizes the support of others or values collaborative connection.",
    habit: "Send a quick thank-you note or message to one person who helped you this week.",
    educatorPrompt: "Who played a supportive role here, and how did you let them know?",
  },
];

function scoreToLevel(score) {
  if (score >= 3.6) return "L4 · Strong";
  if (score >= 3.0) return "L3 · Clear";
  if (score >= 2.4) return "L2 · Developing";
  return "L1 · Emerging";
}

function extractSentenceForMatch(text, keyword) {
  const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];
  const lowerKw = keyword.toLowerCase();
  const match = sentences.find((s) => s.toLowerCase().includes(lowerKw));
  return (match || text).trim();
}

function analyzeLocally(text) {
  const lower = text.toLowerCase();
  const results = [];

  for (const rule of RUBRIC_RULES) {
    const matchedKeywords = rule.keywords.filter((kw) => lower.includes(kw));
    if (matchedKeywords.length > 0) {
      const score = Math.min(4.0, Number((2.2 + matchedKeywords.length * 0.45).toFixed(1)));
      const quote = extractSentenceForMatch(text, matchedKeywords[0]);
      results.push({
        skill: rule.skill,
        score,
        level: scoreToLevel(score),
        quote,
        criterion: rule.criterion,
        habit: rule.habit,
        educatorPrompt: rule.educatorPrompt,
        badge: rule.badge,
        bar: rule.bar,
      });
    }
  }

  if (results.length === 0) {
    const fallbackScore = 2.5;
    results.push({
      skill: "Self-Reflection",
      score: fallbackScore,
      level: scoreToLevel(fallbackScore),
      quote: text.trim().slice(0, 140) + (text.length > 140 ? "..." : ""),
      criterion: "Shares an open-ended personal reflection to build awareness of thoughts and actions.",
      habit: "Try adding one detail about what challenged you or what you learned next time.",
      educatorPrompt: "Can you tell me a little more about what stood out most to you in this moment?",
      badge: "bg-[#F3F1EC] text-[#3B3832] border-[#DDD8CE]",
      bar: "bg-[#575349]",
    });
  }

  results.sort((a, b) => b.score - a.score);
  const top = results[0];

  return {
    source: "Local Rubric Analyzer · Sample Mode",
    summary: `Strongest signal in ${top.skill}${
      results[1] ? ` with supporting evidence in ${results[1].skill}` : ""
    }.`,
    weeklyGoal: top.habit,
    signals: results.slice(0, 4),
    educatorTakeaway: `Start your next check-in by naming the student's ${top.skill.toLowerCase()} in concrete terms, then ask one open question to invite deeper ownership.`,
  };
}

export default function App() {
  const [reflection, setReflection] = useState(SAMPLE_REFLECTIONS[0].text);
  const [studentLabel, setStudentLabel] = useState(SAMPLE_REFLECTIONS[0].student);
  const [viewMode, setViewMode] = useState("student");
  const [analysis, setAnalysis] = useState(() => analyzeLocally(SAMPLE_REFLECTIONS[0].text));
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = "en-US";

      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript + " ";
        }
        setReflection((prev) =>
          prev ? `${prev.trim()} ${transcript.trim()}` : transcript.trim()
        );
      };

      recognition.onerror = () => {
        setIsListening(false);
        setStatusMessage("Voice input unavailable or interrupted.");
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleVoice = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setStatusMessage("Dictation stopped.");
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
        setStatusMessage("Listening... speak naturally.");
      } catch {
        setStatusMessage("Unable to start voice dictation.");
      }
    }
  };

  const handleAnalyze = () => {
    if (!reflection.trim()) {
      setStatusMessage("Add or dictate a reflection first.");
      return;
    }
    setAnalysis(analyzeLocally(reflection));
    setStatusMessage("Snapshot updated from reflection.");
  };

  const loadSample = (sample) => {
    setReflection(sample.text);
    setStudentLabel(sample.student);
    setAnalysis(analyzeLocally(sample.text));
    setStatusMessage(`Loaded: ${sample.label}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1C2421] antialiased">
      <header className="bg-[#FCFBF8] border-b border-[#E5E0D5] sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#1B4332]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4332]">
                Durable Skills Reflection Prototype
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-semibold tracking-tight text-[#16201C] mt-0.5">
              Becoming Snapshot
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Perspective switcher"
            className="inline-flex rounded-lg bg-[#EFECE4] p-1 border border-[#E2DDD2] self-start sm:self-auto"
          >
            <button
              role="tab"
              aria-selected={viewMode === "student"}
              onClick={() => setViewMode("student")}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition ${
                viewMode === "student"
                  ? "bg-[#1B4332] text-[#FCFBF8] shadow-xs"
                  : "text-[#4A524E] hover:text-[#16201C]"
              }`}
            >
              Student Portrait
            </button>
            <button
              role="tab"
              aria-selected={viewMode === "educator"}
              onClick={() => setViewMode("educator")}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition ${
                viewMode === "educator"
                  ? "bg-[#1B4332] text-[#FCFBF8] shadow-xs"
                  : "text-[#4A524E] hover:text-[#16201C]"
              }`}
            >
              Educator Lens
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5">
          <div className="bg-[#FCFBF8] rounded-xl border border-[#E5E0D5] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-[#EFECE4] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#6A716D] font-medium">
                  Step 1 · Authentic Voice & Text
                </p>
                <h2 className="text-base font-semibold text-[#16201C]">
                  Student Reflection
                </h2>
              </div>
              <span className="text-xs font-medium text-[#1B4332] bg-[#EEF6F2] border border-[#C8E0D4] px-2.5 py-1 rounded-full">
                {studentLabel}
              </span>
            </div>

            <div>
              <p className="text-xs text-[#5A615D] mb-2">Sample prompts:</p>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_REFLECTIONS.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => loadSample(sample)}
                    className="text-xs px-3 py-1 rounded-full border border-[#DDD7CA] bg-[#F7F5F0] hover:bg-[#ECE8DE] text-[#28312D] transition"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              value={reflection}
              onChange={(e) => {
                setReflection(e.target.value);
                setStudentLabel("Custom Entry");
              }}
              rows={7}
              placeholder="Write or dictate a reflection about a challenge, project, or moment of growth..."
              className="w-full rounded-lg border border-[#D8D2C5] bg-white p-3.5 text-sm leading-relaxed text-[#1C2421] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30 focus:border-[#1B4332]"
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={handleAnalyze}
                className="flex-1 bg-[#1B4332] hover:bg-[#143326] text-[#FCFBF8] text-sm font-medium px-4 py-2.5 rounded-lg transition cursor-pointer"
              >
                Generate Snapshot
              </button>
              {speechSupported && (
                <button
                  onClick={toggleVoice}
                  className={`px-3.5 py-2.5 text-sm font-medium rounded-lg border transition cursor-pointer ${
                    isListening
                      ? "bg-[#F8ECEF] border-[#DDA8B5] text-[#6E2B3B]"
                      : "bg-white border-[#D8D2C5] text-[#28312D] hover:bg-[#F7F5F0]"
                  }`}
                >
                  {isListening ? "Stop Voice" : "Speak"}
                </button>
              )}
            </div>

            {statusMessage && (
              <p className="text-xs text-[#1B4332] font-medium">{statusMessage}</p>
            )}

            <p className="text-[11px] text-[#6A716D] leading-relaxed pt-1 border-t border-[#EFECE4]">
              Demo prototype using illustrative rubric rules and sample reflections. No real student data is stored or transmitted.
            </p>
          </div>
        </section>

        <section className="lg:col-span-7">
          {viewMode === "student" ? (
            <div className="bg-[#FCFBF8] rounded-xl border border-[#E5E0D5] p-5 sm:p-6 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 border-b border-[#EFECE4] pb-3.5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#6A716D] font-medium">
                    Step 2 · Evidence-Backed Signals
                  </p>
                  <h2 className="text-lg font-serif font-semibold text-[#16201C]">
                    Becoming Snapshot
                  </h2>
                  <p className="text-sm text-[#4A524E] mt-1">{analysis.summary}</p>
                </div>
                <span className="text-[11px] text-[#6A716D] bg-[#F7F5F0] border border-[#E5E0D5] px-2.5 py-1 rounded-md shrink-0">
                  {analysis.source}
                </span>
              </div>

              <div className="space-y-3">
                {analysis.signals.map((sig) => (
                  <div
                    key={sig.skill}
                    className={`rounded-lg border p-4 ${sig.badge}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm">{sig.skill}</span>
                      <span className="text-xs font-medium">
                        {sig.score.toFixed(1)} / 4.0 · {sig.level}
                      </span>
                    </div>

                    <div className="w-full bg-white/70 rounded-full h-1.5 mt-2.5 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full ${sig.bar}`}
                        style={{ width: `${(sig.score / 4) * 100}%` }}
                      />
                    </div>

                    <blockquote className="mt-3 text-xs sm:text-sm italic border-l-2 border-current/50 pl-3 opacity-95">
                      “{sig.quote}”
                    </blockquote>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#16201C] text-[#FCFBF8] p-4 sm:p-5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#B7D4C6] font-semibold">
                  Weekly “Becoming” Habit
                </p>
                <p className="text-sm leading-relaxed mt-1.5 text-[#F7F5F0]">
                  {analysis.weeklyGoal}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-[#FCFBF8] rounded-xl border border-[#E5E0D5] p-5 sm:p-6 shadow-xs space-y-5">
              <div className="border-b border-[#EFECE4] pb-3.5">
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#6A716D] font-medium">
                  Step 2 · Coaching & Check-In Guide
                </p>
                <h2 className="text-lg font-serif font-semibold text-[#16201C]">
                  Educator Lens
                </h2>
                <p className="text-sm text-[#4A524E] mt-1">
                  {analysis.educatorTakeaway}
                </p>
              </div>

              <div className="space-y-3">
                {analysis.signals.map((sig) => (
                  <div
                    key={sig.skill}
                    className="rounded-lg border border-[#E5E0D5] bg-white p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#16201C]">
                        {sig.skill}
                      </span>
                      <span className="text-xs font-medium text-[#5A615D]">
                        {sig.level} ({sig.score.toFixed(1)} / 4.0)
                      </span>
                    </div>
                    <p className="text-xs text-[#4A524E]">
                      <strong className="text-[#1C2421]">Rubric focus:</strong>{" "}
                      {sig.criterion}
                    </p>
                    <p className="text-xs text-[#4A524E]">
                      <strong className="text-[#1C2421]">Verbatim evidence:</strong>{" "}
                      “{sig.quote}”
                    </p>
                    <div className="text-xs text-[#1B4332] bg-[#EEF6F2] border border-[#C8E0D4] rounded-md p-2.5">
                      <strong>Suggested check-in question:</strong>{" "}
                      {sig.educatorPrompt}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
