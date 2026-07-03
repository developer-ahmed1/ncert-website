# National Cyber Emergency Response Team (NCERT) Portal

A premium, highly secure, responsive, and professional front-end landing portal developed for the **National Cyber Emergency Response Team (NCERT) of Pakistan** (commonly referenced as PKCERT under the Cabinet Division).

This portal demonstrates operational capabilities, department scopes, national incident response protocols, and security awareness programs with state-of-the-art web aesthetics.

---

## 🎓 Developer Metadata
*   **Developer Name:** Muhammad Ahmed
*   **Student ID:** 023-23-0301
*   **Course:** AI and Software Development
*   **Academic Year / Context:** National CERT Pakistan Internship / Advanced Cybersecurity Lab

---

## 📁 Directory Structure
The files are organized cleanly in standard root directories to facilitate direct static hosting via Nginx:

```text
files (1)/
├── css/
│   └── style.css            # Base styles, responsive variables, custom glassmorphism & keyframe animations
├── js/
│   └── script.js            # Interactivity (mobile menus, clock sync, typing/stats animations, floating particles)
├── departments/             # Department detail pages detailing operational mandates (Task 5)
│   ├── cyber-security.html      # DEPT-01: Network, Endpoint, VA/PT, Threat Intel, Awareness
│   ├── soc.html                 # DEPT-02: 24/7 Monitoring, SIEM, Log Mgmt, Hunting, Incident Response
│   ├── software-development.html# DEPT-03: Secure Dev, Web/Mobile Apps, API, DevSecOps, Secure Coding
│   ├── grc.html                 # DEPT-04: Policies, Risk, Compliance, ISO 27001, NIST, Audits
│   └── digital-forensics.html   # DEPT-05: Computer, Mobile, Memory, Disk, Malware, Evidence Collection
├── index.html               # Main landing page (Welcome Page, Hero Section, Services, Core Mandate, Programs)
├── workflow.html            # Core workflow page (Detailed 8-stage Emergency Response protocol)
├── contact.html             # Contact page (Official contact details, location, and SOC Incident intake form)
└── README.md                # Project documentation and deployment guides
```

---

## ✨ Features & Requirements Addressed

### Task 4 — NCERT Welcome Page
*   **Official Branding:** Incorporates the authentic emblem and flag attributes from the official `pkcert.gov.pk` domain.
*   **Professional Banner (Hero Section):** Includes a dynamic HUD-style radar scanning animation, elevated threat indicators, live PKT sync clock, and primary interactive action callouts.
*   **Global Navigation:** Adaptive header containing responsive layouts, structural highlights, and persistent quick links.

### Task 5 — NCERT Departments (6 Core Topics per Section)
Comprehensive, bespoke detail sub-pages outlining precise cybersecurity operational mandates:
1.  **Cyber Security (`cyber-security.html`):** Network Security, Endpoint Security, Vulnerability Assessment, Penetration Testing, Threat Intelligence, and Security Awareness.
2.  **Security Operations Center (`soc.html`):** 24/7 Security Monitoring, SIEM Operations, Incident Detection, Log Monitoring, Threat Hunting, and Incident Response.
3.  **Software Development (`software-development.html`):** Secure Software Development, Web Applications, Mobile Applications, API Development, DevSecOps, and Secure Coding Practices.
4.  **Governance, Risk & Compliance (`grc.html`):** Information Security Policies, Risk Assessment, Compliance Management, ISO 27001, NIST CSF, and Internal Security Audits.
5.  **Digital Forensics Laboratory (`digital-forensics.html`):** Computer Forensics, Mobile Device Forensics, Memory Forensics, Disk Analysis, Malware Analysis, and Digital Evidence Collection.

### Task 6 — How NCERT Functions
A clean, visual layout modeling the lifecycle of emergency remediation using an 8-stage workflow:
*   *Threat Detection* ➔ *Alert Generation* ➔ *Incident Analysis* ➔ *Containment* ➔ *Eradication* ➔ *Recovery* ➔ *Reporting* ➔ *Lessons Learned*.

### Task 7 — Design & Technical Standards
*   **Premium Aesthetics:** Modern midnight dark mode theme with glassmorphic accents, tailored HSL colors (neon greens, cyan sweeps, and high contrast alert ambers), and smooth intersection-based scroll-reveal animations.
*   **Pakistan Government-Aligned Footer:** References official Cabinet Division information, Islamabad Secretariat locations, real support numbers (+92 51 1111 62378), and developer academic credentials.
*   **SEO & Responsiveness:** Built using lightweight semantic HTML5, zero heavy dependencies, custom CSS grids/flex layouts, and meta tags optimized for performance.

---

## 💻 Local Testing & Verification
To test changes locally, run a local development server in the project directory:
```bash
# Using Node/npx:
npx serve . -l 5500

# Using Python:
python3 -m http.server 5500
```
Open **`http://localhost:5500`** in a browser to preview the live rendering, transition animations, and interactive forms.
