# AI Resume Matching Engine

An Explainable AI-powered Applicant Tracking System (ATS) built for the **Redrob AI Campus Hackathon**.

This project intelligently matches candidates with job descriptions using:

- Skill normalization
- Manual TF-IDF computation
- Binary JD vector generation
- Cosine similarity ranking
- Explainable AI matching
- Interactive recruitment dashboard

---

# Features

## Skill Normalization Engine
- Handles noisy resume skill data
- Converts skills to canonical forms
- Supports typo correction and alias mapping
- Removes duplicates and invalid tokens

Example:

```txt
Pyhton → python
Deep-learning → deep_learning
kubernates → kubernetes
```

---

## TF-IDF Based Resume Representation

Implemented TF-IDF manually without external ML libraries.

### Term Frequency

```math
TF = 1 / N
```

### Inverse Document Frequency

```math
IDF(skill) = ln(10 / df(skill))
```

### TF-IDF

```math
TF-IDF = TF × IDF
```

---

## Cosine Similarity Matching

Resumes are matched against job descriptions using cosine similarity.

```math
cos(θ) = (A · B) / (|A| × |B|)
```

This enables accurate ranking of candidates based on skill relevance.

---

# Advanced Features

## Explainable AI Matching
The system explains:
- Why a candidate matched
- Which skills matched
- Missing skill gaps
- Recruiter-friendly insights

---

## Interactive ATS Dashboard
Modern React-based dashboard featuring:
- Candidate ranking cards
- Skill visualization
- Similarity heatmaps
- Shared vocabulary display
- Matching score visualization

---

## Skill Gap Analysis
Identifies missing skills for each candidate relative to a job description.

Example:

```txt
Missing Skills:
- pytorch
- redis
- ci_cd
```

---

# Tech Stack

| Technology | Usage |
|---|---|
| React | Frontend UI |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| JavaScript | Logic Implementation |
| Git & GitHub | Version Control |

---

# Project Architecture

```txt
Resume Data
     ↓
Skill Normalization
     ↓
Deduplication
     ↓
Vocabulary Creation
     ↓
TF-IDF Vector Generation
     ↓
Binary JD Vector Creation
     ↓
Cosine Similarity Calculation
     ↓
Candidate Ranking
     ↓
Explainable Dashboard Visualization
```

---

# Folder Structure

```txt
resume-matching-engine/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

---

# Installation & Setup

## Clone Repository

```bash
git clone https://github.com/Arpit1608/resume-matching-engine.git
```

---

## Navigate to Project

```bash
cd resume-matching-engine
```

---

## Install Dependencies

```bash
npm install
```

---

## Run Development Server

```bash
npm run dev
```

Open:

```txt
http://localhost:5173
```

---

# Output

The system generates:
- Top 3 ranked candidates for each JD
- Matching scores
- Skill match explanations
- Heatmap visualizations
- Candidate skill-gap analysis

---

# Hackathon Highlights

- Manual implementation of TF-IDF
- No external ML libraries used
- Explainable AI approach
- Modern ATS-style UI
- Real-world recruitment workflow simulation

---

# Future Improvements

- Resume PDF parsing
- Semantic embeddings
- Real-time candidate upload
- Recruiter analytics
- AI-powered interview recommendations
- NLP-based resume understanding

---

# Author

**Arpit Pandey**

Built for the **Redrob AI Campus Hackathon** 🚀
