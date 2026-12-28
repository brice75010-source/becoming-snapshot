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
