# Civic OS: System Architecture & Data Flow

## 1. The Data "Engine" (Backend)
- **Input Sources:**
    - `CBOE_RAW`: Voter registration, turnout history, precinct mapping.
    - `WARD_INTAKE`: Squarespace forms, Airtable service requests, zoning feedback.
    - `NEIGHBOR_LOGS`: Direct interactions from Building Captains (via the Civic OS Agent).
- **Processing Layer:**
    - **LLM Synthesis:** Aggregating raw text into "Issue Clusters" and "Priority Tags."
    - **Geographic Mapping:** Visualizing needs by block/building to identify gaps in service.

## 2. The "Interface" (Frontend)
- **Staff Dashboard:** Nicole and Audrey's view. High-level summaries, weekly digests, and "Drafting Assistants" for comms.
- **Precinct Dashboard:** Your view (Precinct 27). Granular map of buildings, captains, and "Heat Maps" of engagement.
- **Public Resource Hub:** A lightweight, mobile-first page for residents to find their "Welcome Card" and report issues.

## 3. The "Activation" Loop
```mermaid
graph TD
    A[CBOE/Ward Data] --> B{Civic OS Agent}
    B --> C[Staff Briefings]
    B --> D[Precinct Insights]
    D --> E[Building Captain Outreach]
    E --> F[Resident Interaction]
    F --> G[Data Feedback Loop]
    G --> B
```

## 4. Tech Stack Recommendations
- **Database:** Airtable (Current) -> Supabase (Scaling) for structured relational data.
- **AI:** Claude / OpenAI API for synthesis and drafting.
- **Automation:** Make.com / Zapier to bridge Airtable, Email, and Google Sheets.
- **Visualization:** Google Looker Studio or a custom Next.js dashboard for mapping.

## 5. Security & Trust
- **Data Sovereignty:** No personal identifiable information (PII) processed by public AI.
- **Staff Review:** AI never sends a message without a "Human-in-the-Loop" (HITL) approval step.
- **Transparency:** Publicly stating how ward data is used to improve services.
