import { useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const LOYOLA_TIMELINE = [
  {
    date: "APR 25–28",
    label: "THIS WEEK — CODE RED",
    urgent: true,
    color: "#FF4444",
    tasks: [
      { done: false, task: "Text S'nail TODAY — 'Hey, it's Pat from the 48th Ward tour. Can we grab 20 min this week? Want to loop you in on something exciting for students staying in Edgewater this summer.'" },
      { done: false, task: "Email Loyola Campus Democrats president — request 5-min slot at their next meeting or a coffee chat before May 1" },
      { done: false, task: "Email Student Government Association — ask if S'nail or another rep can make an intro" },
      { done: false, task: "Email Career Center — request to be listed as a civic internship partner for summer/fall" },
      { done: false, task: "Email Poli Sci dept chair — offer to guest speak in a class or be listed as a community partner" },
    ],
  },
  {
    date: "APR 28 – MAY 2",
    label: "LAST ACTIVE CAMPUS WEEK",
    urgent: true,
    color: "#FF8C42",
    tasks: [
      { done: false, task: "In-person info session on campus (if S'nail can book a room — even 15 students is a win)" },
      { done: false, task: "Drop flyers: Campus Dems board, Poli Sci dept, Student Life office, Career Center bulletin board" },
      { done: false, task: "Capture emails of anyone interested — use a simple Google Form QR code" },
      { done: false, task: "Offer 'Summer Lieutenant' track: 5 hrs/week, casual, neighborhood-based, perfect for students staying in Chicago" },
    ],
  },
  {
    date: "MAY 3–9",
    label: "COMMENCEMENT WEEK",
    urgent: false,
    color: "#FFD166",
    tasks: [
      { done: false, task: "Catch graduating seniors who plan to stay in Chicago/Edgewater — pitch them as full captains, not campus LTs" },
      { done: false, task: "Get S'nail's personal contact + ask who in Student Gov is staying for summer or returning in fall" },
      { done: false, task: "Follow up with all April email outreach — send reminder before campus empties" },
    ],
  },
  {
    date: "MAY 10 – AUG 15",
    label: "SUMMER: PLANT SEEDS",
    urgent: false,
    color: "#4ECDC4",
    tasks: [
      { done: false, task: "Host one casual 'Civic Summer Social' in Edgewater — target Loyola students who stayed" },
      { done: false, task: "Build the Fall 2026 Campus LT program doc — so you can hand it to new student org leadership in September" },
      { done: false, task: "Stay in contact with S'nail monthly — become the ward's campus connection" },
      { done: false, task: "Work with Career Center to get Campus LT listed as official internship for fall credit" },
    ],
  },
  {
    date: "AUG 25 – SEP 15",
    label: "FALL ACTIVATION — LAUNCH",
    urgent: false,
    color: "#C8F55A",
    tasks: [
      { done: false, task: "Welcome Week tabling — set up a table at Loyola's clubs fair (typically late August)" },
      { done: false, task: "Formal Campus LT applications open — target 5 students for fall cohort" },
      { done: false, task: "Host first Fireside Chat of the year — Leni as guest speaker on campus" },
      { done: false, task: "Voter registration drive — partner with Campus Dems for National Voter Registration Day (Sept 17)" },
    ],
  },
];

const CBOE_PREP = [
  { category: "Know Before You Go", color: "#C8F55A", items: [
    "Precinct 27 exact registered voter count (pull from chicagoelections.gov)",
    "Turnout % for: 2024 General, 2023 Municipal, 2022 General (3 election baseline)",
    "Which blocks/buildings in P27 had lowest turnout — your opportunity zones",
    "Compare P27 turnout to 48th Ward average — are you above or below?",
    "Who are the 'super voters' (voted 4/4 recent elections) vs dropoff voters",
  ]},
  { category: "Ask at the Meeting", color: "#FFD166", items: [
    "Can we get precinct-level voter file data for all 48th Ward precincts?",
    "What's the CBOE's process for updating precinct maps — when is the next redistricting?",
    "Are there any 48th Ward precincts with registration vs turnout gaps we should focus on?",
    "Can we partner on a voter registration event targeting Loyola's campus precinct?",
    "What data does CBOE share with ward offices vs what requires formal request?",
  ]},
  { category: "Your One Concrete Proposal", color: "#FF6B4A", items: [
    "PITCH: 'I want to build a precinct-level dashboard for the 48th Ward that maps turnout gaps to outreach priorities. What data format can CBOE provide, and who do we coordinate with?'",
    "Frame it as: better precinct captain coverage → higher turnout → less work for CBOE on Election Day",
    "Ask if CBOE has a civic tech contact or if they've partnered with ward offices on data projects before",
  ]},
];

const CONTACTS = [
  { name: "S'nail (Loyola Student Gov)", action: "Text TODAY", channel: "SMS", template: "Hey S'nail! It's Pat from the 48th Ward tour. Really enjoyed meeting you. I'm working on a civic engagement program for Loyola students — especially those staying in Edgewater this summer. Any chance you have 20 min this week to chat? Would love your thoughts and maybe your help getting the word out.", priority: "🔴 NOW" },
  { name: "Loyola Campus Democrats", action: "Email Apr 26", channel: "Email", template: "Hi [President name], I'm Pat Diamitani, Precinct 27 Captain for the 48th Ward under Alderwoman Leni Manaa-Hoppenworth. I'd love to connect before the semester ends — I'm launching a Campus Lieutenant program for students who want real civic experience this summer and fall. Could we get 15 minutes at your next meeting or grab coffee this week?", priority: "🔴 URGENT" },
  { name: "Student Government Association", action: "Email Apr 26", channel: "Email", template: "Hi [SGA President], S'nail [last name] connected me with your office. I'm building a civic internship pipeline between Loyola and the 48th Ward — giving students a real leadership role in local government. Would love to discuss how SGA might help us get the word out to students staying in Chicago this summer.", priority: "🟠 THIS WEEK" },
  { name: "Career Center", action: "Email Apr 27", channel: "Email", template: "Hi [Director], I'm Precinct 27 Captain for the 48th Ward and I'm launching a Campus Lieutenant civic internship program. Students gain real organizing experience, a political credential, and mentorship from ward leadership. I'd love to be listed as a community partner for students seeking summer/fall civic internships. Who should I connect with?", priority: "🟠 THIS WEEK" },
  { name: "Poli Sci Dept Chair", action: "Email Apr 28", channel: "Email", template: "Dear Professor [Name], I'm Pat Diamitani, Precinct 27 Captain for the 48th Ward under Alderwoman Leni Manaa-Hoppenworth. I'm building a community partnership with Loyola to create a Campus Lieutenant program — giving Poli Sci students hands-on organizing experience in a real ward. I'd welcome the chance to speak to a class or connect with students interested in civic careers.", priority: "🟡 THIS WEEK" },
  { name: "Kathy Herwig", action: "Text this weekend", channel: "SMS", template: "Hey Kathy! Pat here. Great hearing from you on the thread. Want to get on a call this weekend to prep for the May 22 CBOE meeting? Also have some Loyola campus ideas I think you'd love. I'm free Sat/Sun after 10am — calendly.com/diamitani if easier.", priority: "🟠 THIS WEEK" },
  { name: "Eric Smith (VoteBuilder)", action: "Email via Kathy", channel: "Email", template: "Hi Eric, Kathy suggested I reach out. I'm Pat Diamitani, Precinct 27 Captain for the 48th Ward. I'm building a precinct data dashboard and Kathy mentioned you're a VoteBuilder pro. Would love to connect before our May 22 CBOE meeting — even 20 minutes would be super helpful.", priority: "🟡 BEFORE MAY 22" },
  { name: "Nicole Granacki", action: "Email May 5", channel: "Email", template: "Hi Nicole! Wanted to send over the first Precinct 27 intel report — here's what I'm hearing from neighbors this week. Also have a newsletter template draft for Audrey whenever she has a moment. And I'm making progress on the Loyola campus LT program!", priority: "🟢 MAY 5" },
];

const WEEKLY_SOP = [
  { day: "MON", time: "45 min", color: "#C8F55A", task: "Intelligence sweep: 311 requests, NextDoor, Facebook. Log issues in Airtable by tag." },
  { day: "TUE", time: "60 min", color: "#FF8C42", task: "Outreach block: 5 door knocks or 10 texts from 'Not Yet Contacted' list." },
  { day: "WED", time: "30 min", color: "#4ECDC4", task: "Ward sync: Draft intel report for Nicole. Flag urgent items." },
  { day: "THU", time: "60 min", color: "#7B8EFF", task: "Community presence: rotating between block club / CPD beat / school event / business walk." },
  { day: "FRI", time: "30 min", color: "#FFD166", task: "Content: One Digital Newsie post via Claude. Update monthly digest draft." },
  { day: "MONTHLY", time: "90 min", color: "#FF6B4A", task: "Precinct 27 Meetup: 45-min gathering. Sign-in sheet → Airtable. Follow-up within 24hrs." },
];

export default function InternalOps() {
  const [activeTab, setActiveTab] = useState("loyola");
  const [checks, setChecks] = useState({});
  const [expandedContact, setExpandedContact] = useState(null);
  const [copiedIdx, setCopiedIdx] = useState(null);

  const toggle = (key) => setChecks(prev => ({ ...prev, [key]: !prev[key] }));
  
  const copyTemplate = (idx, text) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const tabs = [
    { id: "loyola", label: "🎓 Loyola Blitz" },
    { id: "cboe", label: "🗳 CBOE May 22" },
    { id: "contacts", label: "📱 Contact Queue" },
    { id: "sop", label: "📋 Weekly SOP" },
  ];

  return (
    <div style={{
      fontFamily: "'Courier New', monospace",
      background: "#0A0A0A",
      minHeight: "100vh",
      color: "#D4D4D4",
    }}>
      {/* Header */}
      <div style={{
        background: "#111",
        borderBottom: "1px solid #222",
        padding: "28px 28px 24px",
      }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontSize: 10, color: "#444", letterSpacing: 3, marginBottom: 8 }}>
                INTERNAL OPS · RESTRICTED · PAT DIAMITANI ONLY
              </div>
              <h1 style={{ margin: 0, fontSize: "clamp(22px, 4vw, 38px)", fontWeight: 700, color: "#FFF", letterSpacing: -0.5 }}>
                48th Ward<br /><span style={{ color: "#C8F55A" }}>Command Center</span>
              </h1>
              <div style={{ fontSize: 11, color: "#444", marginTop: 8, letterSpacing: 2 }}>
                PRECINCT 27 · EDGEWATER · CAPTAIN: PAT DIAMITANI
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
              {[
                { label: "DAYS TO LOYOLA END", value: "~7", color: "#FF4444" },
                { label: "CBOE MEETING", value: "MAY 22", color: "#FFD166" },
                { label: "CAPTAIN TARGET", value: "3", color: "#C8F55A" },
              ].map(m => (
                <div key={m.label} style={{ textAlign: "right" }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: m.color }}>{m.value}</span>
                  <span style={{ fontSize: 9, color: "#444", marginLeft: 8, letterSpacing: 1.5 }}>{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: "1px solid #1A1A1A", padding: "0 28px", background: "#0A0A0A", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 960, margin: "0 auto", display: "flex", gap: 0, overflowX: "auto" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              background: "none", border: "none",
              borderBottom: activeTab === t.id ? "2px solid #C8F55A" : "2px solid transparent",
              color: activeTab === t.id ? "#C8F55A" : "#444",
              padding: "14px 18px", cursor: "pointer",
              fontSize: 11, letterSpacing: 1.5, fontFamily: "monospace",
              fontWeight: activeTab === t.id ? 700 : 400,
              whiteSpace: "nowrap",
            }}>{t.label.toUpperCase()}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 28px" }}>

        {/* LOYOLA BLITZ */}
        {activeTab === "loyola" && (
          <div>
            <div style={{ background: "#1A0000", border: "1px solid #FF4444", padding: "14px 18px", marginBottom: 28, borderLeft: "4px solid #FF4444" }}>
              <div style={{ fontSize: 11, color: "#FF4444", letterSpacing: 2, fontWeight: 700 }}>⚡ CRITICAL: LOYOLA COMMENCEMENT IS MAY 3–9</div>
              <div style={{ fontSize: 13, color: "#AA8888", marginTop: 6 }}>You have ~7 days of active campus life. After May 2, students are in finals. After May 9, campus empties. Move NOW or wait until August 25 (Fall Welcome Week).</div>
            </div>

            {LOYOLA_TIMELINE.map((phase, pi) => (
              <div key={pi} style={{ marginBottom: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: phase.color, flexShrink: 0 }} />
                  <div style={{ fontSize: 10, color: phase.color, letterSpacing: 2, fontWeight: 700 }}>{phase.date}</div>
                  <div style={{ fontSize: 13, color: "#888", flex: 1 }}>{phase.label}</div>
                  {phase.urgent && <div style={{ fontSize: 9, background: "#FF444420", color: "#FF4444", padding: "2px 8px", border: "1px solid #FF444440", letterSpacing: 1 }}>URGENT</div>}
                </div>
                {phase.tasks.map((t, ti) => {
                  const key = `${pi}-${ti}`;
                  return (
                    <div key={ti} onClick={() => toggle(key)} style={{
                      display: "flex", gap: 12, alignItems: "flex-start",
                      padding: "12px 14px",
                      background: checks[key] ? "#0A150A" : "#111",
                      border: `1px solid ${checks[key] ? "#1A3A1A" : "#1A1A1A"}`,
                      borderLeft: `3px solid ${checks[key] ? "#C8F55A" : phase.color}`,
                      marginBottom: 6, cursor: "pointer",
                    }}>
                      <div style={{
                        width: 16, height: 16, borderRadius: 2,
                        border: `1px solid ${checks[key] ? "#C8F55A" : "#333"}`,
                        background: checks[key] ? "#C8F55A" : "transparent",
                        flexShrink: 0, marginTop: 1, display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 10,
                      }}>{checks[key] ? "✓" : ""}</div>
                      <div style={{ fontSize: 12, color: checks[key] ? "#4A6A4A" : "#AAA", lineHeight: 1.7, textDecoration: checks[key] ? "line-through" : "none" }}>{t.task}</div>
                    </div>
                  );
                })}
              </div>
            ))}

            <div style={{ background: "#0A1A0A", border: "1px solid #C8F55A30", padding: 20, marginTop: 8 }}>
              <div style={{ fontSize: 10, color: "#C8F55A", letterSpacing: 2, marginBottom: 8 }}>S'NAIL — YOUR INSIDER KEY</div>
              <div style={{ fontSize: 12, color: "#888", lineHeight: 1.8 }}>
                S'nail is a Student Government rep — that means access to the student org listserv, meeting slots, bulletin board approvals, and peer trust. A 20-minute coffee with S'nail is worth 10 cold emails to department chairs. Text them TODAY before you do anything else on this list. Reference the campus tour. Keep it casual — you're a neighbor, not a recruiter.
              </div>
            </div>
          </div>
        )}

        {/* CBOE PREP */}
        {activeTab === "cboe" && (
          <div>
            <div style={{ background: "#111", border: "1px solid #FFD16640", padding: "14px 18px", marginBottom: 28, borderLeft: "4px solid #FFD166" }}>
              <div style={{ fontSize: 11, color: "#FFD166", letterSpacing: 2, fontWeight: 700 }}>📅 FRIDAY MAY 22 · 11:30AM · 1129 W BRYN MAWR</div>
              <div style={{ fontSize: 13, color: "#888", marginTop: 6 }}>Meeting with Leni, Kathy, Nicole + Chicago Board of Elections. Review precinct mapping and voting trends. <strong style={{ color: "#FFF" }}>Walk in with Precinct 27 data already in hand.</strong> This is your credibility moment — don't waste it.</div>
            </div>

            <div style={{ background: "#111", border: "1px solid #222", padding: 18, marginBottom: 20 }}>
              <div style={{ fontSize: 10, color: "#555", letterSpacing: 2, marginBottom: 12 }}>WHAT IS THE CHICAGO BOARD OF ELECTIONS?</div>
              <div style={{ fontSize: 12, color: "#888", lineHeight: 1.9 }}>
                The CBOE is the independent city agency that runs ALL elections in Chicago — 1.5M registered voters, 1,291 precincts, 50 wards. They own the voter file: every registered voter, their address, their precinct, and their voting history across every election. They set precinct boundaries (last done in 2022 post-census), designate polling places, certify candidates for the ballot, and publish turnout data ward-by-ward, precinct-by-precinct.<br /><br />
                <strong style={{ color: "#C8F55A" }}>Why this meeting matters:</strong> Leni invited you personally to a meeting with the agency that controls the data that determines who wins elections. They can tell you exactly how many people in Precinct 27 voted in the last 3 elections, which buildings are registered vs. which buildings voted, and where the turnout gaps are. That data is your map.
              </div>
            </div>

            {CBOE_PREP.map((section, si) => (
              <div key={si} style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 10, color: section.color, letterSpacing: 2, marginBottom: 12, fontWeight: 700 }}>{section.category.toUpperCase()}</div>
                {section.items.map((item, ii) => (
                  <div key={ii} onClick={() => toggle(`cboe-${si}-${ii}`)} style={{
                    display: "flex", gap: 12, alignItems: "flex-start",
                    padding: "11px 14px",
                    background: checks[`cboe-${si}-${ii}`] ? "#0A150A" : "#111",
                    border: `1px solid ${checks[`cboe-${si}-${ii}`] ? "#1A3A1A" : "#1A1A1A"}`,
                    borderLeft: `3px solid ${checks[`cboe-${si}-${ii}`] ? "#C8F55A" : section.color}`,
                    marginBottom: 6, cursor: "pointer",
                  }}>
                    <div style={{
                      width: 14, height: 14, borderRadius: 2,
                      border: `1px solid ${checks[`cboe-${si}-${ii}`] ? "#C8F55A" : "#333"}`,
                      background: checks[`cboe-${si}-${ii}`] ? "#C8F55A" : "transparent",
                      flexShrink: 0, marginTop: 2, fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center",
                    }}>{checks[`cboe-${si}-${ii}`] ? "✓" : ""}</div>
                    <div style={{ fontSize: 12, color: checks[`cboe-${si}-${ii}`] ? "#4A6A4A" : "#AAA", lineHeight: 1.7 }}>{item}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* CONTACT QUEUE */}
        {activeTab === "contacts" && (
          <div>
            <div style={{ fontSize: 10, color: "#444", letterSpacing: 2, marginBottom: 20 }}>PRIORITIZED CONTACT QUEUE — COPY TEMPLATES AND SEND</div>
            {CONTACTS.map((c, ci) => (
              <div key={ci} style={{ marginBottom: 10 }}>
                <div onClick={() => setExpandedContact(expandedContact === ci ? null : ci)} style={{
                  background: "#111", border: "1px solid #1A1A1A",
                  padding: "14px 16px", cursor: "pointer",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div>
                    <span style={{ fontSize: 13, color: "#FFF", fontWeight: 700 }}>{c.name}</span>
                    <span style={{ fontSize: 10, color: "#555", marginLeft: 12, letterSpacing: 1 }}>{c.channel} · {c.action}</span>
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 11 }}>{c.priority}</span>
                    <span style={{ color: "#444", fontSize: 12 }}>{expandedContact === ci ? "▲" : "▼"}</span>
                  </div>
                </div>
                {expandedContact === ci && (
                  <div style={{ background: "#0D0D0D", border: "1px solid #1A1A1A", borderTop: "none", padding: 16 }}>
                    <div style={{ fontSize: 10, color: "#444", letterSpacing: 2, marginBottom: 8 }}>MESSAGE TEMPLATE</div>
                    <div style={{ fontSize: 12, color: "#888", lineHeight: 1.8, padding: "12px 14px", background: "#111", border: "1px solid #1A1A1A", marginBottom: 10 }}>{c.template}</div>
                    <button onClick={() => copyTemplate(ci, c.template)} style={{
                      background: copiedIdx === ci ? "#C8F55A" : "#1A1A1A",
                      color: copiedIdx === ci ? "#000" : "#C8F55A",
                      border: "1px solid #C8F55A40", padding: "7px 16px",
                      cursor: "pointer", fontSize: 10, letterSpacing: 1.5, fontFamily: "monospace",
                    }}>{copiedIdx === ci ? "COPIED ✓" : "COPY TEMPLATE"}</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* WEEKLY SOP */}
        {activeTab === "sop" && (
          <div>
            <div style={{ fontSize: 10, color: "#444", letterSpacing: 2, marginBottom: 20 }}>WEEKLY PRECINCT CAPTAIN ROUTINE — ~3.5 HRS/WEEK</div>
            {WEEKLY_SOP.map((s, i) => (
              <div key={i} style={{
                display: "flex", gap: 20, padding: "18px 16px",
                background: "#111", border: "1px solid #1A1A1A",
                borderLeft: `4px solid ${s.color}`, marginBottom: 8,
              }}>
                <div style={{ flexShrink: 0, width: 70 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.day}</div>
                  <div style={{ fontSize: 10, color: "#444", marginTop: 2 }}>{s.time}</div>
                </div>
                <div style={{ fontSize: 12, color: "#AAA", lineHeight: 1.8 }}>{s.task}</div>
              </div>
            ))}
            <div style={{ background: "#0A150A", border: "1px solid #C8F55A20", padding: 20, marginTop: 16 }}>
              <div style={{ fontSize: 10, color: "#C8F55A", letterSpacing: 2, marginBottom: 8 }}>TOOLS NEEDED BEFORE DAY 1</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  ["Airtable", "CRM — free tier", "airtable.com"],
                  ["Carrd", "Landing page — free", "carrd.co"],
                  ["Beehiiv", "Newsletter — free", "beehiiv.com"],
                  ["arena.run", "Captain recruiting", "arena.run"],
                  ["chicagoelections.gov", "CBOE voter data", "chicagoelections.gov"],
                  ["calendly.com/diamitani", "Already live ✓", ""],
                ].map(([tool, desc, url]) => (
                  <div key={tool} style={{ background: "#111", border: "1px solid #1A1A1A", padding: "10px 12px" }}>
                    <div style={{ fontSize: 12, color: "#C8F55A", fontWeight: 700 }}>{tool}</div>
                    <div style={{ fontSize: 10, color: "#555", marginTop: 2 }}>{desc}</div>
                    {url && <div style={{ fontSize: 9, color: "#333", marginTop: 2 }}>{url}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
