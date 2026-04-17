import { useState, useRef, useEffect } from "react";

const MODULES = [
  { id: "welcome", label: "🏠 Home", icon: "🏠" },
  { id: "research", label: "🔍 Research", icon: "🔍" },
  { id: "cv", label: "📄 CV Builder", icon: "📄" },
  { id: "wordtest", label: "✏️ Word Tests", icon: "✏️" },
  { id: "interview", label: "🎤 Interview Prep", icon: "🎤" },
  { id: "casestudies", label: "📚 Case Studies", icon: "📚" },
  { id: "coach", label: "🤖 AI Coach", icon: "🤖" },
];

const WORD_QUESTIONS = [
  { word: "Correspondence", definition: "Written communication, such as letters or emails between people or organisations.", example: "I will deal with all customer correspondence promptly." },
  { word: "Enquiry", definition: "A request for information about something.", example: "The customer made an enquiry about council tax payments." },
  { word: "Confidentiality", definition: "Keeping private or sensitive information secret.", example: "All personal data must be handled with strict confidentiality." },
  { word: "Professionalism", definition: "Behaving in a skilled and competent way at work.", example: "She showed great professionalism when dealing with the difficult customer." },
  { word: "Legislation", definition: "Laws that have been made by a government.", example: "We must follow the legislation on data protection." },
  { word: "Stakeholder", definition: "A person or group with an interest in how something is run.", example: "Local residents are key stakeholders in the council's decisions." },
  { word: "Escalate", definition: "To pass a problem to someone with more authority when you cannot resolve it yourself.", example: "If I cannot resolve the complaint, I will escalate it to my manager." },
  { word: "Resolution", definition: "Finding a solution to a problem or complaint.", example: "We aim for first-contact resolution for all customer queries." },
  { word: "Accessibility", definition: "Making services available and easy to use for everyone, including disabled people.", example: "The council improved accessibility by adding a ramp to the entrance." },
  { word: "Initiative", definition: "The ability to use your judgement to start or do something without being asked.", example: "She showed great initiative by updating the FAQ page herself." },
];

const INTERVIEW_QUESTIONS = [
  {
    q: "Tell me about yourself.",
    tip: "Keep it brief and relevant. Mention your education, any customer-facing experience, and why you want to work in local government.",
    good: "I'm 17, just finishing my GCSEs at Manor Academy. I volunteer at my local library on weekends where I help visitors find resources and use the computers. I'm keen to start a career in public service because I enjoy helping people and I like the idea of working for the local community.",
    bad: "Um, I'm just a normal person. I like going out with friends and I like TikTok. I don't really have much experience but I thought this sounded alright.",
  },
  {
    q: "Why do you want to work for the council?",
    tip: "Show you've done research. Mention specific things the council does — housing, libraries, waste, planning. Show genuine motivation.",
    good: "I researched what Southfield Council does and I was impressed by the range of services you provide — everything from housing support to environmental health. I want to work somewhere where my work directly helps the people in my community. The council's commitment to inclusive services really appealed to me.",
    bad: "I just need a job and the apprenticeship pays well. I don't really mind where I work as long as it's local.",
  },
  {
    q: "Tell me about a time you dealt with a difficult situation or customer.",
    tip: "Use the STAR method: Situation, Task, Action, Result. Even if from volunteering or school.",
    good: "At the library, an elderly gentleman got very frustrated because the printer wouldn't work and he had an urgent form to submit. (Situation) I needed to sort it calmly without making him feel worse. (Task) I apologised, walked him through the printer settings step by step, and when it still failed, I printed it from my desk for him. (Action) He left thanking me and came back the next week to say the form had been accepted. (Result)",
    bad: "I once had a really annoying customer at a shop who kept shouting. I just told my manager because I didn't want to deal with it.",
  },
  {
    q: "How do you handle making a mistake?",
    tip: "Employers want honesty, accountability and learning. Don't say you never make mistakes.",
    good: "I believe mistakes are part of learning. If I make one, my first step is to be honest about it, especially if it affects someone else. At school I once submitted the wrong version of an assignment. I told my teacher straight away, explained what happened, and asked if I could resubmit. I now double-check everything before I send it.",
    bad: "I try not to make mistakes. I'm quite a perfectionist so I don't really have any examples.",
  },
  {
    q: "What does good customer service look like to you?",
    tip: "Think about: being listened to, feeling respected, getting a clear answer, being treated fairly.",
    good: "Good customer service means the person leaves feeling heard and helped. It's about listening carefully, communicating clearly, staying calm under pressure, and following through on what you've promised. In a council setting, it also means treating everyone fairly and with respect, especially people who might be vulnerable or going through a difficult time.",
    bad: "Being nice and smiling. Like just being friendly and helpful really.",
  },
];

const CASE_STUDIES = [
  {
    name: "Kezia", age: 17, outcome: "✅ Got the apprenticeship",
    story: "Kezia had no formal work experience but had been helping her mum run a local community food bank for two years. She initially didn't think that counted as 'real' experience. Her coach helped her reframe it: she'd handled enquiries from 50+ families each week, managed sensitive information, and dealt with distressed people. In her interview, she used the STAR method to describe these experiences and talked confidently about confidentiality, empathy and teamwork. She was offered the role within a week.",
    lesson: "Voluntary and informal experience is valid. Reframe it in professional language.", tag: "volunteer experience",
  },
  {
    name: "Jordan", age: 18, outcome: "❌ Rejected — then ✅ succeeded second time",
    story: "Jordan applied to three councils and was rejected after interviews each time. Feedback said he seemed 'unengaged' and gave vague answers. He reviewed his prep — he'd been answering from memory without structure. He learned the STAR method, practised with a mock interview partner, and researched each council's values properly. On his fourth attempt, he prepared three detailed STAR examples and linked every answer to the council's published customer service commitments. He got the role.",
    lesson: "Rejection is data, not failure. Structured preparation makes the difference.", tag: "resilience",
  },
  {
    name: "Amara", age: 16, outcome: "✅ Got the apprenticeship",
    story: "Amara had strong grades but struggled with confidence. She froze in mock interviews and went blank on questions. Her coach suggested writing out full answers and practising them aloud daily for two weeks — even to her bedroom mirror. She also did a practice call to a real council enquiry line just to hear how staff spoke. By the interview day, she'd internalised her examples and felt calmer. The panel commented on how composed she was.",
    lesson: "Confidence comes from preparation and repetition, not natural ability.", tag: "confidence",
  },
  {
    name: "Marcus", age: 17, outcome: "⚠️ Strong candidate — but CV let him down",
    story: "Marcus had brilliant experience — a part-time retail job and peer mentoring at school. But his CV was two lines long, had spelling errors, and used casual language ('I helped people buy stuff'). A recruiter nearly discarded it before a colleague suggested a second look. He was interviewed and was excellent — but the experience taught him how close he came to not being seen at all. He redesigned his CV with specific, quantified statements and used professional vocabulary.",
    lesson: "Your CV is your first impression. It must match the quality you'll bring to the role.", tag: "CV",
  },
];

const CV_SECTIONS = {
  personal: {
    label: "Personal Statement",
    prompt: "Write 3–4 sentences. Who are you? What skills do you have? What do you want from this apprenticeship?",
    good: "I am a motivated and reliable 17-year-old with strong communication skills developed through volunteering at my local community library and participating in my school's peer mentor programme. I am passionate about public service and committed to supporting my local community. I am looking for an apprenticeship where I can develop my customer service skills, build a professional qualification, and contribute to a team that makes a real difference to residents' lives.",
    bad: "I am a good person who works hard. I like talking to people and want a job. I am applying for this apprenticeship because it sounds good.",
  },
  experience: {
    label: "Work / Volunteer Experience",
    prompt: "List roles, dates, and bullet points using action verbs. Quantify where you can.",
    good: "Community Library Volunteer | Southfield Library | Sept 2022 – Present\n• Assisted an average of 30+ visitors per week with enquiries, computer access and resource searches\n• Handled sensitive membership data in line with GDPR requirements\n• Resolved customer issues calmly, escalating where necessary to the duty librarian\n• Received commendation from library manager for consistent, professional service",
    bad: "Library — helped people use computers. September to now.\nDid various tasks around the library.",
  },
  skills: {
    label: "Key Skills",
    prompt: "List 4–6 skills, each with a short evidence statement. Don't just list words.",
    good: "Communication: Confidently communicated with library visitors of all ages, adapting my style to suit each individual.\nOrganisation: Managed weekly stock-checking tasks independently, completing returns and filing accurately.\nDigital Skills: Proficient in Microsoft Word, Excel and Outlook; trained other volunteers to use the library catalogue system.\nTeamwork: Collaborated with a team of 8 volunteers to run community events attended by 100+ residents.",
    bad: "Good communication. Team player. Organised. IT skills. Hard working. Fast learner.",
  },
};

function ProgressBar({ value, max = 10 }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div style={{ background: "#1e2a3a", borderRadius: 8, height: 10, overflow: "hidden", margin: "6px 0" }}>
      <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#00c6ff,#0072ff)", borderRadius: 8, transition: "width 0.5s" }} />
    </div>
  );
}

function WordTestModule() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [options, setOptions] = useState([]);

  useEffect(() => { generateOptions(current); }, [current]);

  function generateOptions(idx) {
    const correct = WORD_QUESTIONS[idx].definition;
    const others = WORD_QUESTIONS.filter((_, i) => i !== idx).map(q => q.definition);
    const shuffled = [...others].sort(() => Math.random() - 0.5).slice(0, 3);
    const all = [...shuffled, correct].sort(() => Math.random() - 0.5);
    setOptions(all);
    setSelected(null);
  }

  function handleAnswer(opt) {
    if (selected) return;
    setSelected(opt);
    if (opt === WORD_QUESTIONS[current].definition) setScore(s => s + 1);
  }

  function next() {
    if (current + 1 >= WORD_QUESTIONS.length) { setDone(true); return; }
    setCurrent(c => c + 1);
  }

  function restart() { setCurrent(0); setScore(0); setDone(false); setSelected(null); }

  const q = WORD_QUESTIONS[current];

  if (done) return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <div style={{ fontSize: 64 }}>{score >= 8 ? "🏆" : score >= 5 ? "👍" : "📖"}</div>
      <h2 style={{ color: "#00c6ff", fontSize: 28, margin: "16px 0 8px" }}>You scored {score}/{WORD_QUESTIONS.length}</h2>
      <p style={{ color: "#a0b4c8", marginBottom: 24 }}>{score >= 8 ? "Excellent! You're building a strong professional vocabulary." : score >= 5 ? "Good effort — keep practising the words you missed." : "Don't worry — review the words below and try again."}</p>
      <button onClick={restart} style={btnStyle("#0072ff")}>Try Again</button>
      <div style={{ marginTop: 32, textAlign: "left" }}>
        <h3 style={{ color: "#e0eaf6", marginBottom: 16 }}>All Definitions</h3>
        {WORD_QUESTIONS.map((wq, i) => (
          <div key={i} style={{ background: "#111c2a", borderRadius: 10, padding: "12px 16px", marginBottom: 10 }}>
            <strong style={{ color: "#00c6ff" }}>{wq.word}</strong>
            <p style={{ color: "#a0b4c8", margin: "4px 0 2px", fontSize: 13 }}>{wq.definition}</p>
            <p style={{ color: "#5a7a94", fontSize: 12, fontStyle: "italic" }}>"{wq.example}"</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ color: "#5a7a94", fontSize: 13 }}>Question {current + 1} of {WORD_QUESTIONS.length}</span>
        <span style={{ color: "#00c6ff", fontSize: 13 }}>Score: {score}</span>
      </div>
      <ProgressBar value={current} max={WORD_QUESTIONS.length} />
      <div style={{ background: "#111c2a", borderRadius: 14, padding: "24px", margin: "20px 0" }}>
        <p style={{ color: "#a0b4c8", fontSize: 13, marginBottom: 8 }}>What does this word mean?</p>
        <h2 style={{ color: "#e0eaf6", fontSize: 28, margin: 0 }}>{q.word}</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {options.map((opt, i) => {
          let bg = "#1a2737"; let border = "1px solid #2a3f56";
          if (selected) {
            if (opt === q.definition) { bg = "#0a2e1a"; border = "1px solid #00c97a"; }
            else if (opt === selected) { bg = "#2e0a0a"; border = "1px solid #ff4a4a"; }
          }
          return (
            <button key={i} onClick={() => handleAnswer(opt)} style={{ background: bg, border, borderRadius: 10, padding: "14px 16px", color: "#c8daea", textAlign: "left", cursor: selected ? "default" : "pointer", fontSize: 14, lineHeight: 1.5, transition: "all 0.2s", fontFamily: "inherit" }}>
              {opt}
            </button>
          );
        })}
      </div>
      {selected && (
        <div style={{ marginTop: 16 }}>
          {selected === q.definition
            ? <div style={{ background: "#0a2e1a", border: "1px solid #00c97a", borderRadius: 10, padding: 14, color: "#00c97a" }}>✅ Correct! <span style={{ color: "#a0b4c8", fontStyle: "italic" }}>"{q.example}"</span></div>
            : <div style={{ background: "#2e0a0a", border: "1px solid #ff4a4a", borderRadius: 10, padding: 14, color: "#ff6b6b" }}>❌ Not quite. <span style={{ color: "#a0b4c8" }}>The correct answer was: <strong>{q.definition}</strong></span></div>
          }
          <button onClick={next} style={{ ...btnStyle("#0072ff"), marginTop: 12, width: "100%" }}>
            {current + 1 >= WORD_QUESTIONS.length ? "See Results" : "Next Word →"}
          </button>
        </div>
      )}
    </div>
  );
}

function btnStyle(color) {
  return { background: color, color: "#fff", border: "none", borderRadius: 8, padding: "12px 24px", cursor: "pointer", fontWeight: 700, fontSize: 14, fontFamily: "inherit" };
}

function CVModule() {
  const [section, setSection] = useState("personal");
  const [reveal, setReveal] = useState(null);
  const s = CV_SECTIONS[section];
  return (
    <div>
      <p style={{ color: "#a0b4c8", marginBottom: 20, fontSize: 14 }}>Learn how to write each section of your CV with good and bad examples.</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {Object.entries(CV_SECTIONS).map(([key, val]) => (
          <button key={key} onClick={() => { setSection(key); setReveal(null); }} style={{ background: section === key ? "#0072ff" : "#1a2737", color: section === key ? "#fff" : "#a0b4c8", border: "none", borderRadius: 20, padding: "8px 16px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            {val.label}
          </button>
        ))}
      </div>
      <div style={{ background: "#111c2a", borderRadius: 14, padding: 20, marginBottom: 20 }}>
        <h3 style={{ color: "#00c6ff", marginTop: 0, marginBottom: 8 }}>{s.label}</h3>
        <p style={{ color: "#a0b4c8", fontSize: 14 }}>📝 <strong style={{ color: "#e0eaf6" }}>What to include:</strong> {s.prompt}</p>
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <button onClick={() => setReveal(reveal === "good" ? null : "good")} style={{ ...btnStyle("#0a6640"), flex: 1 }}>
          {reveal === "good" ? "Hide" : "✅ See Good Example"}
        </button>
        <button onClick={() => setReveal(reveal === "bad" ? null : "bad")} style={{ ...btnStyle("#6b1a1a"), flex: 1 }}>
          {reveal === "bad" ? "Hide" : "❌ See Weak Example"}
        </button>
      </div>
      {reveal === "good" && (
        <div style={{ background: "#0a2e1a", border: "1px solid #00c97a", borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <p style={{ color: "#00c97a", fontWeight: 700, marginBottom: 8 }}>✅ Strong Example</p>
          <pre style={{ color: "#c8daea", fontSize: 13, whiteSpace: "pre-wrap", fontFamily: "inherit", margin: 0 }}>{s.good}</pre>
        </div>
      )}
      {reveal === "bad" && (
        <div style={{ background: "#2e0a0a", border: "1px solid #ff4a4a", borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <p style={{ color: "#ff6b6b", fontWeight: 700, marginBottom: 8 }}>❌ Weak Example</p>
          <pre style={{ color: "#c8daea", fontSize: 13, whiteSpace: "pre-wrap", fontFamily: "inherit", margin: 0 }}>{s.bad}</pre>
          <p style={{ color: "#ff9a9a", fontSize: 13, marginTop: 12 }}>⚠️ Too vague and informal. Doesn't show evidence or use professional vocabulary.</p>
        </div>
      )}
      <div style={{ background: "#1a2737", borderRadius: 14, padding: 20 }}>
        <p style={{ color: "#00c6ff", fontWeight: 700, marginBottom: 8 }}>✍️ Now write yours</p>
        <textarea placeholder={`Draft your ${s.label.toLowerCase()} here...`} style={{ width: "100%", minHeight: 120, background: "#111c2a", border: "1px solid #2a3f56", borderRadius: 8, padding: 12, color: "#c8daea", fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }} />
        <p style={{ color: "#5a7a94", fontSize: 12, marginTop: 8 }}>💡 Paste into the AI Coach tab for personalised feedback.</p>
      </div>
    </div>
  );
}

function InterviewModule() {
  const [current, setCurrent] = useState(0);
  const [reveal, setReveal] = useState(null);
  const q = INTERVIEW_QUESTIONS[current];
  return (
    <div>
      <p style={{ color: "#a0b4c8", marginBottom: 20, fontSize: 14 }}>Practice common interview questions with model answers.</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {INTERVIEW_QUESTIONS.map((_, i) => (
          <button key={i} onClick={() => { setCurrent(i); setReveal(null); }} style={{ background: current === i ? "#0072ff" : "#1a2737", color: current === i ? "#fff" : "#a0b4c8", border: "none", borderRadius: 20, padding: "6px 14px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>Q{i + 1}</button>
        ))}
      </div>
      <div style={{ background: "#111c2a", borderRadius: 14, padding: 20, marginBottom: 16 }}>
        <p style={{ color: "#5a7a94", fontSize: 12, marginBottom: 6 }}>INTERVIEW QUESTION</p>
        <h3 style={{ color: "#e0eaf6", margin: "0 0 12px", fontSize: 18 }}>"{q.q}"</h3>
        <div style={{ background: "#0d1e2e", borderRadius: 8, padding: 12, borderLeft: "3px solid #0072ff" }}>
          <p style={{ color: "#7ab4d4", fontSize: 13, margin: 0 }}>💡 <strong>Coach tip:</strong> {q.tip}</p>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <button onClick={() => setReveal(reveal === "good" ? null : "good")} style={{ ...btnStyle("#0a6640"), flex: 1 }}>{reveal === "good" ? "Hide" : "✅ Strong Answer"}</button>
        <button onClick={() => setReveal(reveal === "bad" ? null : "bad")} style={{ ...btnStyle("#6b1a1a"), flex: 1 }}>{reveal === "bad" ? "Hide" : "❌ Weak Answer"}</button>
      </div>
      {reveal === "good" && (
        <div style={{ background: "#0a2e1a", border: "1px solid #00c97a", borderRadius: 12, padding: 16, marginBottom: 12 }}>
          <p style={{ color: "#00c97a", fontWeight: 700, marginBottom: 8 }}>✅ Strong Answer</p>
          <p style={{ color: "#c8daea", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{q.good}</p>
        </div>
      )}
      {reveal === "bad" && (
        <div style={{ background: "#2e0a0a", border: "1px solid #ff4a4a", borderRadius: 12, padding: 16, marginBottom: 12 }}>
          <p style={{ color: "#ff6b6b", fontWeight: 700, marginBottom: 8 }}>❌ Weak Answer</p>
          <p style={{ color: "#c8daea", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{q.bad}</p>
        </div>
      )}
      <div style={{ background: "#1a2737", borderRadius: 14, padding: 20 }}>
        <p style={{ color: "#00c6ff", fontWeight: 700, marginBottom: 8 }}>🎤 Practise your answer</p>
        <textarea placeholder="Type your answer here using the STAR method: Situation, Task, Action, Result." style={{ width: "100%", minHeight: 100, background: "#111c2a", border: "1px solid #2a3f56", borderRadius: 8, padding: 12, color: "#c8daea", fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }} />
        <p style={{ color: "#5a7a94", fontSize: 12, marginTop: 8 }}>💡 Paste your answer into the AI Coach for detailed feedback.</p>
      </div>
    </div>
  );
}

function CaseStudiesModule() {
  const [selected, setSelected] = useState(0);
  const c = CASE_STUDIES[selected];
  return (
    <div>
      <p style={{ color: "#a0b4c8", marginBottom: 20, fontSize: 14 }}>Real stories from young people who have applied for customer service apprenticeships.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {CASE_STUDIES.map((cs, i) => (
          <button key={i} onClick={() => setSelected(i)} style={{ background: selected === i ? "#1a3a5c" : "#111c2a", border: selected === i ? "1px solid #0072ff" : "1px solid #2a3f56", borderRadius: 12, padding: "14px 16px", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "inherit" }}>
            <div>
              <span style={{ color: "#e0eaf6", fontWeight: 700 }}>{cs.name}, {cs.age}</span>
              <span style={{ color: "#5a7a94", fontSize: 12, marginLeft: 10 }}>#{cs.tag}</span>
            </div>
            <span style={{ fontSize: 13 }}>{cs.outcome.split(" ")[0]}</span>
          </button>
        ))}
      </div>
      <div style={{ background: "#111c2a", borderRadius: 16, padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <h3 style={{ color: "#e0eaf6", margin: "0 0 4px", fontSize: 20 }}>{c.name}, {c.age}</h3>
            <span style={{ fontSize: 13 }}>{c.outcome}</span>
          </div>
          <span style={{ background: "#1a2737", color: "#7ab4d4", fontSize: 11, padding: "4px 10px", borderRadius: 20 }}>#{c.tag}</span>
        </div>
        <p style={{ color: "#c8daea", lineHeight: 1.7, fontSize: 14, marginBottom: 20 }}>{c.story}</p>
        <div style={{ background: "#0d1e2e", borderRadius: 10, padding: 14, borderLeft: "3px solid #00c6ff" }}>
          <p style={{ color: "#00c6ff", fontWeight: 700, fontSize: 13, margin: "0 0 4px" }}>📌 Key Lesson</p>
          <p style={{ color: "#a0b4c8", fontSize: 14, margin: 0 }}>{c.lesson}</p>
        </div>
      </div>
    </div>
  );
}

function ResearchModule() {
  const [expanded, setExpanded] = useState(null);
  const items = [
    { title: "What does a local authority do?", icon: "🏛️", content: "Local authorities (councils) provide essential services to communities. These include housing support, refuse collection, planning permission, social care, libraries, leisure centres, environmental health, council tax, benefits, and more. When you apply, research your specific council's services — visit their website and look at the 'About Us' and 'Services' sections." },
    { title: "What is a customer service apprenticeship?", icon: "📋", content: "An apprenticeship is a real job with training. You earn a wage, work alongside experienced staff, and study for a qualification (usually a Level 2 or Level 3 Customer Service Practitioner). You'll handle calls, emails and in-person enquiries. Most apprenticeships last 12–18 months and can lead to permanent employment." },
    { title: "What do councils look for in candidates?", icon: "🔎", content: "Councils look for: communication skills (written and verbal), empathy and patience, reliability and professionalism, ability to follow procedures, digital skills (email, databases), teamwork, and commitment to public service values like equality and accessibility. You don't need loads of experience — attitude and potential matter most." },
    { title: "How to research YOUR local council", icon: "🗺️", content: "Before applying or interviewing:\n1. Visit the council website — read the 'About Us' and 'Vision/Values' pages\n2. Look at their customer service commitments or charter\n3. Check recent council news to understand priorities\n4. Find out if they have a contact centre — what channels do they use?\n5. Note specific projects or initiatives that interest you\n\nExample: 'I noticed the council launched a digital inclusion programme — I'm interested in helping residents access services online.'" },
    { title: "Understanding council values", icon: "⭐", content: "Most councils share core values: Integrity, Respect, Inclusivity, Accountability, Community. Research the specific values of your target council. In your application and interview, demonstrate how your own behaviour reflects those values with real examples." },
    { title: "Equality, Diversity and Inclusion", icon: "🤝", content: "Councils serve everyone in the community — people of all ages, backgrounds, languages and abilities. You'll be expected to treat all residents fairly and with equal respect. Know basic equalities law (Equality Act 2010 covers 9 protected characteristics). Be ready to explain how you would serve someone who is elderly, has a disability, or doesn't speak English as a first language." },
  ];
  return (
    <div>
      <p style={{ color: "#a0b4c8", marginBottom: 20, fontSize: 14 }}>Knowledge is the foundation. Before you apply or interview, understand the sector, the role, and the organisation.</p>
      {items.map((item, i) => (
        <div key={i} style={{ background: "#111c2a", borderRadius: 12, marginBottom: 10, overflow: "hidden", border: "1px solid #1e2e3e" }}>
          <button onClick={() => setExpanded(expanded === i ? null : i)} style={{ width: "100%", background: "none", border: "none", padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", color: "#e0eaf6", fontFamily: "inherit", fontSize: 15, fontWeight: 600 }}>
            <span>{item.icon} {item.title}</span>
            <span style={{ color: "#0072ff", fontSize: 20 }}>{expanded === i ? "−" : "+"}</span>
          </button>
          {expanded === i && (
            <div style={{ padding: "0 18px 18px", color: "#a0b4c8", fontSize: 14, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{item.content}</div>
          )}
        </div>
      ))}
    </div>
  );
}

function AICoachModule() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "👋 Hi! I'm your apprenticeship coach. I'm here to help you prepare for customer service apprenticeships in local authorities.\n\nYou can ask me to:\n• Review your CV or personal statement\n• Give feedback on your interview answers\n• Explain any terms or concepts\n• Help you practise mock interview questions\n• Advise on how to research a specific council\n\nWhat would you like to work on today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function send() {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setError(null);
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const history = [...messages, { role: "user", content: userMsg }].map(m => ({ role: m.role, content: m.content }));
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Request failed");
      setMessages(prev => [...prev, { role: "assistant", content: data.content }]);
    } catch (err) {
      setError("Sorry, something went wrong. Please try again.");
    }
    setLoading(false);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 220px)", minHeight: 400 }}>
      <div style={{ flex: 1, overflowY: "auto", paddingRight: 4 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
            <div style={{ maxWidth: "85%", background: m.role === "user" ? "#0072ff" : "#111c2a", color: m.role === "user" ? "#fff" : "#c8daea", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", padding: "12px 16px", fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap", border: m.role === "assistant" ? "1px solid #1e2e3e" : "none" }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 12 }}>
            <div style={{ background: "#111c2a", border: "1px solid #1e2e3e", borderRadius: "16px 16px 16px 4px", padding: "12px 16px" }}>
              <span style={{ color: "#5a7a94", fontSize: 14 }}>Coach is thinking ●●●</span>
            </div>
          </div>
        )}
        {error && <div style={{ background: "#2e0a0a", border: "1px solid #ff4a4a", borderRadius: 10, padding: 12, color: "#ff6b6b", fontSize: 13, marginBottom: 12 }}>{error}</div>}
        <div ref={bottomRef} />
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} placeholder="Ask your coach anything, or paste your CV / interview answer for feedback..." style={{ flex: 1, background: "#111c2a", border: "1px solid #2a3f56", borderRadius: 12, padding: "12px 14px", color: "#c8daea", fontSize: 14, fontFamily: "inherit", resize: "none", minHeight: 52, maxHeight: 120, boxSizing: "border-box" }} rows={2} />
        <button onClick={send} disabled={loading || !input.trim()} style={{ background: loading || !input.trim() ? "#1a2737" : "#0072ff", color: loading || !input.trim() ? "#5a7a94" : "#fff", border: "none", borderRadius: 12, padding: "0 18px", cursor: loading || !input.trim() ? "default" : "pointer", fontSize: 20 }}>↑</button>
      </div>
    </div>
  );
}

function WelcomeModule({ setTab }) {
  const steps = [
    { icon: "🔍", label: "Research", desc: "Understand local authorities and what they look for", tab: "research" },
    { icon: "📄", label: "CV Builder", desc: "Write a strong CV with good/bad examples", tab: "cv" },
    { icon: "✏️", label: "Word Tests", desc: "Build your professional vocabulary", tab: "wordtest" },
    { icon: "🎤", label: "Interview Prep", desc: "Practice questions with model answers", tab: "interview" },
    { icon: "📚", label: "Case Studies", desc: "Learn from real young people's journeys", tab: "casestudies" },
    { icon: "🤖", label: "AI Coach", desc: "Get personal feedback on your applications", tab: "coach" },
  ];
  return (
    <div>
      <div style={{ textAlign: "center", padding: "20px 0 28px" }}>
        <div style={{ fontSize: 52, marginBottom: 12 }}>🏆</div>
        <h1 style={{ color: "#e0eaf6", fontSize: 24, margin: "0 0 8px", lineHeight: 1.2 }}>Your Apprenticeship<br /><span style={{ color: "#00c6ff" }}>Success Coach</span></h1>
        <p style={{ color: "#a0b4c8", fontSize: 14, maxWidth: 340, margin: "0 auto" }}>A step-by-step coaching programme to help you land a customer service apprenticeship in a UK local authority.</p>
      </div>
      <div style={{ background: "#111c2a", borderRadius: 14, padding: "16px 18px", marginBottom: 20, borderLeft: "3px solid #00c6ff" }}>
        <p style={{ color: "#7ab4d4", fontSize: 13, margin: 0 }}>💡 <strong style={{ color: "#e0eaf6" }}>How to use this:</strong> Work through each module in order, or jump to what you need. Use the AI Coach tab for personalised feedback at any stage.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {steps.map((s, i) => (
          <button key={i} onClick={() => setTab(s.tab)} style={{ background: "#111c2a", border: "1px solid #1e2e3e", borderRadius: 14, padding: "16px 14px", textAlign: "left", cursor: "pointer", fontFamily: "inherit" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#0072ff"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#1e2e3e"}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ color: "#e0eaf6", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.label}</div>
            <div style={{ color: "#5a7a94", fontSize: 12, lineHeight: 1.4 }}>{s.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("welcome");
  const mod = MODULES.find(m => m.id === tab);
  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#0a1628", minHeight: "100vh", color: "#e0eaf6" }}>
      <style>{`* { box-sizing: border-box; } ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #0a1628; } ::-webkit-scrollbar-thumb { background: #1e2e3e; border-radius: 4px; } textarea:focus, button:focus { outline: 2px solid #0072ff; outline-offset: 2px; }`}</style>
      <div style={{ background: "#0d1e2e", borderBottom: "1px solid #1a2737", padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#0072ff,#00c6ff)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🏛️</div>
        <div>
          <div style={{ color: "#e0eaf6", fontWeight: 700, fontSize: 15, lineHeight: 1 }}>Apprenticeship Coach</div>
          <div style={{ color: "#5a7a94", fontSize: 11 }}>Local Authority Customer Service</div>
        </div>
      </div>
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "20px 16px 100px" }}>
        {tab !== "welcome" && (
          <div style={{ marginBottom: 20 }}>
            <h2 style={{ color: "#e0eaf6", fontSize: 20, margin: "0 0 4px" }}>{mod?.icon} {mod?.label.replace(/^.\s/, "")}</h2>
            <div style={{ height: 2, width: 40, background: "linear-gradient(90deg,#0072ff,#00c6ff)", borderRadius: 2 }} />
          </div>
        )}
        {tab === "welcome" && <WelcomeModule setTab={setTab} />}
        {tab === "research" && <ResearchModule />}
        {tab === "cv" && <CVModule />}
        {tab === "wordtest" && <WordTestModule />}
        {tab === "interview" && <InterviewModule />}
        {tab === "casestudies" && <CaseStudiesModule />}
        {tab === "coach" && <AICoachModule />}
      </div>
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0d1e2e", borderTop: "1px solid #1a2737", display: "flex", justifyContent: "center", padding: "8px 4px 12px", gap: 2, zIndex: 100 }}>
        {MODULES.map(m => (
          <button key={m.id} onClick={() => setTab(m.id)} style={{ flex: 1, maxWidth: 72, background: "none", border: "none", cursor: "pointer", padding: "6px 2px", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontFamily: "inherit" }}>
            <div style={{ fontSize: 18, filter: tab === m.id ? "none" : "grayscale(1) opacity(0.5)" }}>{m.icon}</div>
            <div style={{ fontSize: 9, color: tab === m.id ? "#00c6ff" : "#5a7a94", fontWeight: tab === m.id ? 700 : 400 }}>{m.label.replace(/^.\s/, "").split(" ")[0]}</div>
            {tab === m.id && <div style={{ width: 16, height: 2, background: "#0072ff", borderRadius: 2 }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
