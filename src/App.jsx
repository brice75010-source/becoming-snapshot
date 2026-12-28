import React, { useState, useRef, useEffect } from "react";

const SAMPLE_REFLECTIONS = [
  {
    id: "robotics",
    label: "Robotics Setback",
    student: "Maya · Grade 10",
    text: "Our robotics arm kept failing two days before the regional showcase, and I almost wanted to let someone else handle the wiring. Instead, I stayed after school with my teammate, mapped out each connection on a whiteboard, and realized our power distribution was backwards. Once we fixed it, I made sure to thank him for keeping me calm—now I actually want to mentor the freshmen next semester.",
  },
  {
    id: "essay",
    label: "Finding Voice",
    student: "Jordan · Grade 11",
    text: "I used to think good writing meant sounding complicated, so I hated English class. When our teacher asked us to write about a real issue in our neighborhood, I interviewed my grandmother about how the bus routes changed her commute. Hearing her perspective made me curious about urban planning, and for the first time I felt proud of turning in a draft because it mattered to someone real.",
  },
  {
    id: "team",
    label: "Group Project Friction",
    student: "Alex · Grade 9",
    text: "In history class, one person in my group wasn't doing their slides and I was really frustrated. Before complaining to the teacher, I asked if something was going on and found out he had been working late shifts to help his family. We split the outline into smaller chunks he could finish on the bus, and we ended up presenting together and doing really well.",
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
    keywords: ["mentor", "mattered", "proud", "want to", "future", "real issue", "neighborhood", "help his family", "next semester"],
    criterion: "Connects personal effort to a meaningful goal, identity, or contribution to others.",
    habit: "Spend 5 minutes noting one activity this week that felt genuinely meaningful to you.",
    educatorPrompt: "Who or what made this work feel more meaningful than a typical assignment?",
  },
  {
    skill: "Perspective-Taking",
    badge: "bg-[#EBF3F5] text-[#1E4E5F] border-[#C7DFE6]",
    bar: "bg-[#256377]",
    keywords: ["perspective", "grandmother", "found out", "asked if", "someone else", "interviewed", "hearing", "understand", "his family"],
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
    habit: "Send a quick thank-you note or message to
