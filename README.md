# 🎓 RESO Counselling Support Portal

A premium, high-fidelity peer-to-peer B.Tech counseling and mentorship support platform designed specifically for **MMMUT B.Tech Aspirants**. Built using **React + Vite + TailwindCSS** and connected to a live **Supabase** cloud backend.

---

## 🌟 Key Capabilities & Portal Roles

The application features three distinct, secure portals tailored to different stages of the admission cycle:

### 1. 👨‍🎓 Student Portal (Aspirants)
* **Gated Milestones & Checklists**: Interactive milestone timeline tracks seat allocation, physical reporting, and document verification.
* **Intake Form**: Interactive forms capturing JEE Main CRL Ranks, Class 12th Board %, Category, and Preferred Branches.
* **Mentorship Plan Gateway**:
  * **Free**: Grants access to official Telegram counselling links.
  * **Group (₹200)**: Unlocks verified B.Tech peer WhatsApp group chat links.
  * **1:1 Premium (₹250)**: Instantly matches the aspirant with a designated senior B.Tech mentor (e.g. *Pranjal Singh*) and opens live scheduling tools.

### 2. 👨‍🏫 Senior Workspace (Mentors)
* **Choice-Draft Evaluator**: Mentors can inspect assigned student rank profiles and branch preferences. Toggling the choice evaluator lets them approve and lock student drafts.
* **Timeline Meeting Scheduler**: Integrated call log to schedule mock advising sessions, track hours, and join virtual calls.
* **Doubt Resolution Center**: Renders active queries from aspirants. Mentors can type responses instantly, appending a verified senior answering badge.

### 3. 👑 Admin Dashboard (Coordinators)
* **Verify Mentors (Security Queue)**: Reviews incoming B.Tech senior applications containing their official Name, Email, Branch, and Roll Number.
* **One-Click Email Authorization**: Approving a mentor whitelists their credentials and automatically opens a pre-composed confirmation email via your native mail client (`mailto:`).
* **Payment & Conversion Analytics**: Visual metrics displaying plan lock conversions and pairings success ratios.

---

## 🛡️ Core Security Infrastructure

* **Supabase Cloud Authentication**: Syncs user accounts, branches, and ranks securely inside `auth.users` JSONB metadata fields.
* **Anti-Fake Gating**: Newly registered mentors are initialized as `approved: false` and blocked from accessing the system until verified by an Admin coordinator.
* **Developer Rate-Limit Bypass**: Catches Supabase email rate limits (429 errors) and automatically initiates a high-fidelity local developer fallback so active testing is never interrupted.
* **API Keys Shielding**: Configured `.gitignore` to prevent any local connection `.env` files from leaking to public GitHub.

---

## 📂 Project Architecture

```bash
├── public/                  # Core vector assets and favicons
└── src/
    ├── assets/              # Premium branding illustrations
    ├── components/
    │   ├── dashboard/
    │   │   ├── AdminView.jsx   # Superuser applications and logs console
    │   │   ├── MentorView.jsx  # Senior evaluator and doubt forum
    │   │   ├── RoleSelector.jsx# Segmented pills Auth portal
    │   │   └── StudentView.jsx # Progress timelines and matched mentor cards
    │   ├── Dashboard.jsx    # Portal route controller
    │   ├── Hero.jsx         # Landing page presentation
    │   ├── Navbar.jsx       # Header containing user sessions
    │   ├── Plans.jsx        # Premium intake checkout modal
    │   └── FAQ.jsx          # Interactive admissions Q&A
    ├── config/
    │   ├── supabase.js      # Live database initialization
    │   └── telegram.js      # Official counselling links
    ├── utils/
    │   └── auth.js          # Authentication wrappers and local fallbacks
    ├── App.jsx              # Central gatekeeper
    ├── index.css            # Custom CSS animations and Tailwind import
    └── main.jsx             # React DOM launcher
```

---

## 🚀 Running Locally

### 1. Prerequisite Installations
Ensure you have [Node.js](https://nodejs.org/) installed on your computer.

### 2. Clone & Install Dependencies
```bash
git clone https://github.com/Shaurya1707-cell/Resocouncellingsupport.git
cd reso-councelling-support
npm install
```

### 3. Connection Configuration (`.env`)
Create a `.env` file in the root directory (based on `.env.example`) and fill in your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

### 4. Boot Dev Server
```bash
npm run dev
```

### 5. Production Compilation Check
```bash
npm run build
```

---

## 👨‍💻 Access Keys for Quick Testing

* **Admin Role Registration Code**: Enter **`RESO2026`** in the Invite Code field to unlock superuser privileges on signup.
* **Assigned Mentor Sample**: **Pranjal Singh** (B.Tech CSE Senior, `pranjal.mmmut@gmail.com`).
