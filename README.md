# TouristCare – NLP-Powered Healthcare Assistance for Travelers

## Project Overview

TouristCare is a healthcare navigation web application designed to help domestic and international travelers find reliable healthcare information in unfamiliar cities.

The project uses Natural Language Processing (NLP) to extract, process and compare hospital information collected from official sources.

## Problem Statement

Travelers often face difficulties finding reliable hospitals, understanding language availability and accessing accurate healthcare information. TouristCare aims to address these challenges through an NLP-assisted hospital information verification system.

## NLP Techniques Implemented

- Text preprocessing and cleaning
- Tokenization using spaCy
- Information extraction
- Regular expression-based pattern matching
- Fuzzy string matching using RapidFuzz
- Cross-source hospital name comparison
- Structured data generation using JSON

## System Architecture

Official Sources → Data Collection → NLP Processing → Cross-Source Matching → Human Verification → Publication Safety Check → Next.js Website

## Technology Stack

**Frontend:** Next.js, React.js, JavaScript, Tailwind CSS

**NLP:** Python, spaCy, RapidFuzz, Regular Expressions

**Data Collection:** Requests, BeautifulSoup

**Data Storage:** JSON

**Deployment:** GitHub and Vercel

## Key Features

- NLP-assisted hospital information extraction
- Hospital name similarity analysis
- Field-level verification
- Healthcare search filters
- Emergency assistance
- Publication safety validation
- Planned Health Passport functionality

## NLP Results

The initial experiment collected four hospital records from official sources in Indore.

Two records were identified as possible cross-source matches. All records require human verification before publication.

Similarity scores represent textual similarity, not medical reliability or hospital authenticity.

## Installation

Clone the repository:

```bash
git clone https://github.com/rohitlowanshi123/TouristCare.git
cd TouristCare
npm install
npm run dev
```

For the Python NLP environment:

```bash
cd nlp
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Internal verification records are excluded from the public repository and must be generated or prepared locally before running the complete verification pipeline.

## Safety and Privacy

TouristCare does not automatically publish unverified hospital information. Human review and source-based verification are required.

The application is an academic prototype, not a medical diagnosis or treatment system. Health Passport sharing remains under development.

The NLP engine currently integrates with the website through approved JSON data rather than a real-time API.

## Future Scope

- Multilingual healthcare search
- Named Entity Recognition
- Real-time NLP API integration
- Expansion to additional cities
- Secure Health Passport sharing
- Automated source monitoring

## Live Website

https://tourist-care-six.vercel.app/

## Developed By

**Rohit Lowanshi**

B.Tech – Indore Institute of Science and Technology

Academic NLP Project – 2026