import { useState } from "react";

const STATS = [
  { value: "~1,200", label: "Registered Voters", sub: "Precinct 27" },
  { value: "26", label: "Avg Precincts", sub: "Per Ward in Chicago" },
  { value: "4,200+", label: "Students", sub: "Loyola University" },
  { value: "2027", label: "Next Election", sub: "City of Chicago" },
];

const PILLARS = [
  {
    icon: "◈",
    title: "Precinct Intelligence",
    color: "#C8F55A",
    desc: "A living system that tracks resident needs, community issues, and voting patterns — so every outreach decision is data-driven, not guesswork.",
    proof: "Starting in Precinct 27. Designed to scale across all 26 precincts of the 48th Ward.",
  },
  {
    icon: "◎",
    title: "Captain Recruitment",
    color: "#FF6B4A",
    desc: "An Arena-powered HR pipeline to identify, screen, and onboard neighborhood ambassadors — structured roles with clear expectations, recognition, and advancement.",
    proof: "The modern alternative to the old patronage model. Motivated by mission, not machines.",
  },
  {
    icon: "◐",
    title: "Campus Lieutenants",
    color: "#7B8EFF",
    desc: "A structured civic internship at Loyola University — giving students a real credential, a real role, and a path from campus to community leadership.",
    proof: "Launching Summer 2026. Fall 2026 cohort of 5 student lieutenants targeted.",
  },
  {
    icon: "◉",
    title: "Civic Engagement Hub",
    color: "#FFD166",
    desc: "A simple, mobile-first platform where residents can report issues, find benefits, register to vote, and stay informed about their neighborhood.",
    proof: "Inspired by Civic Pie principles. Built with no code first, AI-powered second.",
  },
  {
    icon: "◇",
    title: "AI Operations Layer",
    color: "#4ECDC4",
    desc: "Automated workflows that handle the manual — weekly digests, constituent issue routing, captain performance tracking, and misinformation monitoring.",
    proof: "5 n8n workflows. Zero manual newsletter production. < 2hr constituent response time.",
  },
];

const CAMPUS_PROGRAM = [
  { semester: "Fall — Learn", color: "#7B8EFF", items: ["2 ward events/month", "Precinct 101 training", "Shadow a captain", "'State of My Campus' report"] },
  { semester: "Spring — Lead", color: "#FF6B4A", items: ["Voter reg drive on campus", "Organize a Fireside Chat", "Recruit 3 peers", "Deliver outcomes report"] },
  { semester: "Summer — Embed", color: "#C8F55A", items: ["Full precinct captain embed", "Eligible for own precinct", "Apply for ward staff role", "→ Captain track in fall"] },
];

const TIMELINE = [
  { phase: "Now", label: "Foundation", color: "#FF6B4A", items: ["Precinct 27 Hub live", "Captain recruiting open", "Loyola campus outreach"] },
  { phase: "60 Days", label: "Launch", color: "#FFD166", items: ["3 captains onboarded", "2 campus LTs placed", "First ward intel reports"] },
  { phase: "90 Days", label: "Prove It", color: "#C8F55A", items: ["50+ contacts logged", "Digest running autonomously", "Pitch to Leni for ward-wide scale"] },
  { phase: "2027", label: "Scale", color: "#4ECDC4", items: ["All 26 precincts covered", "Loyola MOU signed", "National replication model"] },
];

const PARTNERS = [
  { name: "Alderwoman Leni Manaa-Hoppenworth", role: "48th Ward, Political Champion" },
  { name: "Chicago Board of Elections", role: "Voter data partner — meeting May 22" },
  { name: "Loyola University Chicago", role: "Campus Lieutenant pipeline" },
  { name: "arena.run", role: "Captain talent identification" },
  { name: "ONE Northside", role: "Community organizing network" },
  { name: "48th Ward Dems", role: "Party infrastructure + volunteer base" },
];

export default function ExternalPitch() {
  const [activeSection, setActiveSection] = useState("vision");

  const sections = [
    { id: "vision", label: "Vision" },
    { id: "pillars", label: "The System" },
    { id: "campus", label: "Campus Program" },
    { id: "timeline", label: "Timeline" },
    { id: "partners", label: "Partners" },
    { id: "join", label: "Join Us" },
  ];

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#F8F5EE",
      minHeight: "100vh",
      color: "#1A1A1A",
    }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(160deg, #1A2A1A 0%, #0D1A0D 60%, #1A2A1A 100%)",
        padding: "64px 40px 56px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -80, right: -80,
          width: 400, height: 400, borderRadius: "50%",
          border: "1px solid #C8F55A10",
        }} />
        <div style={{
          position: "absolute", top: 40, right: 40,
          width: 200, height: 200, borderRadius: "50%",
          border: "1px solid #C8F55A08",
        }} />
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
            <div style={{ background: "#C8F55A", color: "#0D1A0D", fontSize: 10, fontWeight: 800, letterSpacing: 2.5, padding: "4px 14px", fontFamily: "monospace" }}>
              48TH WARD · CHICAGO
            </div>
            <div style={{ color: "#3A5A3A", fontSize: 10, letterSpacing: 2, fontFamily: "monospace", display: "flex", alignItems: "center" }}>
              EDGEWATER + UPTOWN · PRECINCT 27
            </div>
          </div>
          <h1 style={{ fontSize: "clamp(32px, 6vw, 68px)", fontWeight: 400, lineHeight: 1.05, margin: "0 0 20px", color: "#F5F0E8", letterSpacing: "-1.5px" }}>
            Rebuilding Civic<br />
            <span style={{ color: "#C8F55A", fontStyle: "italic" }}>Infrastructure</span><br />
            From the Ground Up.
          </h1>
          <p style={{ fontSize: 18, color: "#6A8A6A", maxWidth: 600, lineHeight: 1.8, margin: "0 0 36px", fontStyle: "italic" }}>
            A modern precinct captain model for the 48th Ward — combining neighborhood relationships, student energy, and AI operations to build the most engaged community in Chicago.
          </p>
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {STATS.map(s => (
              <div key={s.label} style={{ borderLeft: "2px solid #C8F55A40", paddingLeft: 16 }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#C8F55A", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#6A8A6A", marginTop: 2 }}>{s.label}</div>
                <div style={{ fontSize: 10, color: "#3A5A3A", fontFamily: "monospace", letterSpacing: 1 }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ background: "#FFF", borderBottom: "1px solid #E8E0D0", padding: "0 40px", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", overflowX: "auto" }}>
          {sections.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
              background: "none", border: "none",
              borderBottom: activeSection === s.id ? "2px solid #1A2A1A" : "2px solid transparent",
              color: activeSection === s.id ? "#1A2A1A" : "#888",
              padding: "16px 20px", cursor: "pointer",
              fontSize: 12, letterSpacing: 1.5, fontFamily: "monospace",
              fontWeight: activeSection === s.id ? 700 : 400, whiteSpace: "nowrap",
            }}>{s.label.toUpperCase()}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "56px 40px" }}>

        {/* VISION */}
        {activeSection === "vision" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 32 }}>
              <div style={{ background: "#FFF", border: "1px solid #E8E0D0", borderTop: "3px solid #1A2A1A", padding: 32, gridColumn: "1 / -1" }}>
                <div style={{ fontSize: 10, color: "#888", letterSpacing: 2, fontFamily: "monospace", marginBottom: 12 }}>THE PROBLEM</div>
                <p style={{ fontSize: 17, lineHeight: 1.9, color: "#333", margin: 0 }}>
                  Chicago's political machine was built on a simple exchange: favors for votes. That system is gone — and nothing has replaced it. Ward offices are stretched thin, neighborhoods feel disconnected from their representatives, and young people see politics as something that happens <em>to</em> them, not something they can shape. The precinct captain role exists on paper but rarely in practice.
                </p>
              </div>
              <div style={{ background: "#0D1A0D", border: "1px solid #1A3A1A", padding: 28 }}>
                <div style={{ fontSize: 10, color: "#C8F55A", letterSpacing: 2, fontFamily: "monospace", marginBottom: 12 }}>OUR ANSWER</div>
                <p style={{ fontSize: 15, color: "#8AAA8A", lineHeight: 1.8, margin: 0 }}>
                  The Civic OS — a replicable neighborhood infrastructure that starts in Precinct 27 and scales to every precinct in the 48th Ward. Not top-down. Not tech-first. Human relationships backed by intelligent systems.
                </p>
              </div>
              <div style={{ background: "#FFF8EE", border: "1px solid #E8E0D0", borderLeft: "3px solid #C8F55A", padding: 28 }}>
                <div style={{ fontSize: 10, color: "#888", letterSpacing: 2, fontFamily: "monospace", marginBottom: 12 }}>OUR GOAL</div>
                <p style={{ fontSize: 15, color: "#555", lineHeight: 1.8, margin: 0 }}>
                  Make one person in every precinct a trusted community resource — someone neighbors actually call when they need help navigating city government, understanding their rights, or getting involved in civic life.
                </p>
              </div>
            </div>
            <div style={{ background: "#1A2A1A", padding: 32 }}>
              <div style={{ fontSize: 10, color: "#C8F55A", letterSpacing: 2, fontFamily: "monospace", marginBottom: 12 }}>A NOTE FROM PAT · PRECINCT 27 CAPTAIN</div>
              <p style={{ fontSize: 16, color: "#8AAA8A", lineHeight: 1.9, margin: 0, fontStyle: "italic" }}>
                "I moved to Edgewater in November 2025. Within two months I was at a town hall, doing the ward's digital newsie program, and now I'm a precinct captain meeting with the Chicago Board of Elections. What changed? Someone made it easy for me to get involved. That's what this system does — it makes civic participation accessible, meaningful, and connected to real outcomes."
              </p>
              <div style={{ marginTop: 14, fontSize: 10, color: "#3A5A3A", fontFamily: "monospace", letterSpacing: 1.5 }}>— PATRICK DIAMITANI · PRECINCT 27 CAPTAIN · GTM AI MANAGER, ATLAS HXM</div>
            </div>
          </div>
        )}

        {/* PILLARS */}
        {activeSection === "pillars" && (
          <div>
            <div style={{ fontSize: 10, color: "#888", letterSpacing: 2, fontFamily: "monospace", marginBottom: 32 }}>FIVE PILLARS OF THE CIVIC OS</div>
            {PILLARS.map((p, i) => (
              <div key={i} style={{ display: "flex", gap: 24, marginBottom: 24 }}>
                <div style={{ flexShrink: 0, width: 56, textAlign: "center" }}>
                  <div style={{ fontSize: 32, color: p.color }}>{p.icon}</div>
                  <div style={{ fontSize: 10, fontFamily: "monospace", color: "#CCC", marginTop: 4 }}>0{i + 1}</div>
                </div>
                <div style={{ flex: 1, background: "#FFF", border: "1px solid #E8E0D0", borderLeft: `3px solid ${p.color}`, padding: "20px 24px" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A", marginBottom: 8 }}>{p.title}</div>
                  <p style={{ fontSize: 14, color: "#555", lineHeight: 1.8, margin: "0 0 10px" }}>{p.desc}</p>
                  <div style={{ fontSize: 11, color: p.color, fontFamily: "monospace", borderTop: `1px solid ${p.color}20`, paddingTop: 10 }}>▸ {p.proof}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CAMPUS PROGRAM */}
        {activeSection === "campus" && (
          <div>
            <div style={{ background: "#0D1A0D", border: "1px solid #1A3A1A", borderTop: "3px solid #7B8EFF", padding: 32, marginBottom: 32 }}>
              <div style={{ fontSize: 10, color: "#7B8EFF", letterSpacing: 2, fontFamily: "monospace", marginBottom: 14 }}>CAMPUS LIEUTENANT PROGRAM · LOYOLA UNIVERSITY CHICAGO</div>
              <p style={{ fontSize: 16, color: "#8AAA8A", lineHeight: 1.8, margin: 0 }}>
                A structured civic internship giving Loyola students — political science, public policy, sociology, communications — a real credential, real responsibility, and a direct path into neighborhood leadership. Not a résumé line. An actual role.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
              {CAMPUS_PROGRAM.map((sem, i) => (
                <div key={i} style={{ background: "#FFF", border: "1px solid #E8E0D0", borderTop: `3px solid ${sem.color}`, padding: 24 }}>
                  <div style={{ fontSize: 10, color: sem.color, letterSpacing: 2, fontFamily: "monospace", marginBottom: 14 }}>{sem.semester.toUpperCase()}</div>
                  {sem.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", gap: 8, padding: "8px 0", borderBottom: j < sem.items.length - 1 ? "1px solid #F0E8D8" : "none", fontSize: 13, color: "#555" }}>
                      <span style={{ color: sem.color }}>→</span>{item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: "#FFF", border: "1px solid #E8E0D0", padding: 24 }}>
                <div style={{ fontSize: 10, color: "#888", letterSpacing: 2, fontFamily: "monospace", marginBottom: 12 }}>WHAT STUDENTS GET</div>
                {["Real organizing experience (not coffee runs)", "Resume credential: '48th Ward Campus Lieutenant'", "Mentorship from Pat (AI/tech) + Kathy (organizing)", "Path to become full precinct captain post-grad", "Credit eligible (Career Center coordination)", "Direct access to Alderwoman Leni Manaa-Hoppenworth"].map(b => (
                  <div key={b} style={{ display: "flex", gap: 8, padding: "7px 0", borderBottom: "1px solid #F5F0E8", fontSize: 13, color: "#555" }}>
                    <span style={{ color: "#C8F55A" }}>✦</span>{b}
                  </div>
                ))}
              </div>
              <div style={{ background: "#FFF", border: "1px solid #E8E0D0", padding: 24 }}>
                <div style={{ fontSize: 10, color: "#888", letterSpacing: 2, fontFamily: "monospace", marginBottom: 12 }}>TARGET DEPARTMENTS</div>
                {["Political Science", "Public Policy & Administration", "Sociology / Community Studies", "School of Communication", "Computer Science / Data Science", "School of Education"].map(d => (
                  <div key={d} style={{ display: "flex", gap: 8, padding: "7px 0", borderBottom: "1px solid #F5F0E8", fontSize: 13, color: "#555" }}>
                    <span style={{ color: "#7B8EFF" }}>◐</span>{d}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TIMELINE */}
        {activeSection === "timeline" && (
          <div>
            <div style={{ fontSize: 10, color: "#888", letterSpacing: 2, fontFamily: "monospace", marginBottom: 32 }}>BUILD ROADMAP — PRECINCT 27 → WARD-WIDE MODEL</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
              {TIMELINE.map((t, i) => (
                <div key={i} style={{ background: "#FFF", border: "1px solid #E8E0D0", borderTop: `3px solid ${t.color}`, padding: 28 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                    <div style={{ fontSize: 10, color: t.color, letterSpacing: 2, fontFamily: "monospace", fontWeight: 700 }}>{t.phase}</div>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: t.color + "20", border: `1px solid ${t.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: t.color, fontFamily: "monospace" }}>0{i + 1}</div>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: "#1A1A1A", marginBottom: 16 }}>{t.label}</div>
                  {t.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", gap: 8, padding: "8px 0", borderBottom: j < t.items.length - 1 ? "1px solid #F5F0E8" : "none", fontSize: 13, color: "#555" }}>
                      <span style={{ color: t.color }}>✦</span>{item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PARTNERS */}
        {activeSection === "partners" && (
          <div>
            <div style={{ fontSize: 10, color: "#888", letterSpacing: 2, fontFamily: "monospace", marginBottom: 32 }}>COMMUNITY PARTNERS & STAKEHOLDERS</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, marginBottom: 32 }}>
              {PARTNERS.map((p, i) => (
                <div key={i} style={{ background: "#FFF", border: "1px solid #E8E0D0", borderLeft: "3px solid #1A2A1A", padding: "18px 20px" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A", marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: "#888" }}>{p.role}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#0D1A0D", border: "1px solid #1A3A1A", padding: 28 }}>
              <div style={{ fontSize: 10, color: "#C8F55A", letterSpacing: 2, fontFamily: "monospace", marginBottom: 14 }}>WHY ARENA.RUN</div>
              <p style={{ fontSize: 14, color: "#8AAA8A", lineHeight: 1.8, margin: 0 }}>
                Arena is an AI-powered hiring platform that matches candidates to roles using behavioral and skills data. We use it as the backbone of our captain recruitment pipeline — so we find the right people, not just the available people. Every application is scored on neighborhood rootedness, civic motivation, reliability, and network potential. Minimum 8/12 to advance to interview.
              </p>
            </div>
          </div>
        )}

        {/* JOIN */}
        {activeSection === "join" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
              {[
                { title: "Become a Precinct Captain", color: "#C8F55A", bg: "#0D1A0D", desc: "3–5 hrs/week. Be the trusted point person for your block. Build relationships, report issues, activate voters. No political experience required — just love for your neighborhood.", cta: "Apply via Arena →", href: "arena.run" },
                { title: "Become a Campus Lieutenant", color: "#7B8EFF", bg: "#0D0D1A", desc: "Loyola student? Earn a real credential, get mentorship from ward leadership, and build a career in civic life. Credit eligible. Summer and fall cohorts available.", cta: "Connect with Pat →", href: "calendly.com/diamitani" },
                { title: "Partner With Us", color: "#FFD166", bg: "#1A1A0D", desc: "Nonprofit, gallery, business, university? We're building the civic infrastructure for Edgewater and Uptown. Let's find where your mission and ours overlap.", cta: "Start a conversation →", href: "the48thward.org" },
                { title: "Support Art for the Halls", color: "#FF6B4A", bg: "#1A0D0D", desc: "Our school beautification initiative for 8 CPS schools in the ward. Donate art, volunteer for installations, or help us apply for DCASE and NEA grants.", cta: "Learn more →", href: "the48thward.org" },
              ].map((card, i) => (
                <div key={i} style={{ background: card.bg, border: `1px solid ${card.color}20`, borderTop: `3px solid ${card.color}`, padding: 28 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#FFF", marginBottom: 12 }}>{card.title}</div>
                  <p style={{ fontSize: 13, color: "#888", lineHeight: 1.8, margin: "0 0 20px" }}>{card.desc}</p>
                  <div style={{ fontSize: 12, color: card.color, fontFamily: "monospace", letterSpacing: 1 }}>{card.cta} {card.href}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#1A2A1A", padding: 32, textAlign: "center" }}>
              <div style={{ fontSize: 10, color: "#3A5A3A", letterSpacing: 2, fontFamily: "monospace", marginBottom: 12 }}>CONTACT</div>
              <div style={{ fontSize: 20, color: "#C8F55A", marginBottom: 8 }}>Patrick Diamitani</div>
              <div style={{ fontSize: 13, color: "#6A8A6A", marginBottom: 4 }}>Precinct 27 Captain · 48th Ward</div>
              <div style={{ fontSize: 12, color: "#3A5A3A", fontFamily: "monospace" }}>patrick.diamitani@gmail.com · calendly.com/diamitani</div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid #E8E0D0", padding: "20px 40px", background: "#FFF", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <div style={{ fontSize: 10, color: "#AAA", fontFamily: "monospace", letterSpacing: 1.5 }}>48TH WARD · ALDERWOMAN LENI MANAA-HOPPENWORTH · CHICAGO IL</div>
        <div style={{ fontSize: 10, color: "#AAA", fontFamily: "monospace", letterSpacing: 1.5 }}>CIVIC OS v1.0 · APRIL 2026 · PREPARED BY PAT DIAMITANI</div>
      </div>
    </div>
  );
}
