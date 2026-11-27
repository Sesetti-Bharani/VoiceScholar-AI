# 🎓 VoiceScholar AI

### Your Voice. Your Education. Your Opportunity.

A voice-first scholarship discovery platform designed to make education more accessible to Indian students.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)

## 🌐 Live Demo

[Launch VoiceScholar AI](https://sesetti-bharani.github.io/VoiceScholar-AI/)

## 🏆 Hackathon

- Event: Build for Bharat Hackathon 2026
- Theme: Inclusive Education
- Participation: Solo
- Project: VoiceScholar AI

## 📌 Problem Statement

Many Indian students miss valuable scholarship opportunities because of:

- Language barriers
- Lack of scholarship awareness
- Complicated eligibility requirements
- Difficulty navigating government portals
- Limited accessibility for students with disabilities
- Confusion about required documents

## 💡 Our Solution

VoiceScholar AI simplifies scholarship discovery through a voice-first multilingual interface.

Students can describe their educational background, category, disability information and family income using natural language.

The application analyzes the query and recommends potentially relevant scholarships with preliminary eligibility assessments, document checklists and official application links.

## 🚀 Features

- Voice-based scholarship search
- Manual text-based search
- English, Hindi and Telugu speech support
- Multilingual keyword normalization
- Automatic student profile detection
- Annual family income extraction
- Combined category matching
- Scholarship relevance ranking
- Explainable eligibility assessment
- Multilingual voice responses
- Downloadable document checklists
- Official scholarship portal links
- Quick scholarship category filters
- Dark and light modes
- Persistent theme preferences
- Responsive website design
- Docker containerization
- Automated GitHub Actions testing
- GitHub Pages deployment

## 🎯 Target Users

- School and college students
- Engineering students
- Students from economically weaker backgrounds
- Students with disabilities
- Students from rural communities
- Students facing language barriers
- Students searching for financial assistance

## 📚 Supported Scholarships

1. Central Sector Scholarship
2. Post Matric Scholarship for OBC
3. Post Matric Scholarship for Students with Disabilities
4. AICTE Pragati Scholarship
5. AICTE Saksham Scholarship

Scholarship information is preliminary and must be verified through official government portals.

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| Web Speech API | Speech recognition |
| Speech Synthesis API | Voice responses |
| Local Storage | Theme preferences |
| Docker | Containerization |
| Docker Compose | Container management |
| Nginx | Static website hosting |
| GitHub Actions | Automated testing |
| GitHub Pages | Website deployment |

## ⚙️ How It Works

1. Select your preferred speech language.
2. Click the microphone button or enter a text query.
3. Describe your scholarship requirements.
4. The application normalizes the input.
5. Student profile information is extracted.
6. Scholarships are ranked using keyword matching.
7. Preliminary eligibility conditions are evaluated.
8. Relevant scholarship recommendations are displayed.
9. The application reads the result count aloud.
10. Download the document checklist.
11. Visit the official scholarship portal.

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Student] --> B[Voice or Text Input]
    B --> C[Query Normalization]
    C --> D[Student Profile Detection]
    D --> E[Scholarship Matching Engine]
    F[Scholarship Dataset] --> E
    E --> G[Eligibility Assessment]
    G --> H[Ranked Recommendations]
    H --> I[Voice Response]
    H --> J[Document Checklist]
    H --> K[Official Scholarship Portal]
```

## 🗣️ Example Queries

### English

- I am an OBC B.Tech student.
- Find scholarships for engineering students.
- I am a student with disability.
- My family income is 2 lakh per year.
- Find scholarships for female engineering students.

### Hindi

- मैं ओबीसी छात्र हूँ।
- मेरे परिवार की आय दो लाख है।
- मैं दिव्यांग छात्र हूँ।

### Telugu

- నేను ఓబీసీ విద్యార్థిని.
- నా కుటుంబ ఆదాయం రెండు లక్షలు.
- నేను బీటెక్ విద్యార్థిని.

## 🧠 Scholarship Matching Engine

VoiceScholar AI uses a rule-based recommendation engine.

The engine performs:

- Keyword extraction
- Multilingual query normalization
- Student profile detection
- Category-based matching
- Income-based assessment
- Disability requirement assessment
- Education-based matching
- Relevance score calculation
- Scholarship recommendation ranking

The relevance score represents keyword and profile matching, not the probability of receiving a scholarship.

The application does not use a trained machine learning model or a large language model.

## 📁 Project Structure

```text
VoiceScholar-AI/
│
├── index.html
├── style.css
├── script.js
├── Dockerfile
├── docker-compose.yml
├── README.md
│
└── .github/
    └── workflows/
        └── docker-test.yml
```

## 💻 Run Locally

### Prerequisites

- Visual Studio Code
- Live Server extension
- A supported web browser
- Internet connection for online speech services

### Installation

Clone the repository:

```bash
git clone https://github.com/Sesetti-Bharani/VoiceScholar-AI.git
```

Navigate to the project folder:

```bash
cd VoiceScholar-AI
```

Open the project in Visual Studio Code:

```bash
code .
```

Right-click `index.html` and select:

```text
Open with Live Server
```

Allow microphone permission when requested.

Google Chrome is recommended for testing browser-based speech recognition.

## 🐳 Run Using Docker

### Prerequisites

- Docker
- Docker Compose

Clone the repository:

```bash
git clone https://github.com/Sesetti-Bharani/VoiceScholar-AI.git
```

Navigate to the project directory:

```bash
cd VoiceScholar-AI
```

Build and start the container:

```bash
docker compose up --build
```

Open the website:

```text
http://localhost:3000
```

To run the container in the background:

```bash
docker compose up -d --build
```

To stop the container:

```bash
docker compose down
```

Docker provides a consistent environment for running the application using Nginx.

## 🔄 Continuous Integration

The project uses GitHub Actions to automate Docker-based testing.

The workflow performs:

1. Repository checkout
2. Docker image build
3. Container startup
4. Website availability testing
5. Container cleanup

The workflow runs automatically when changes are pushed to the main branch and can also be triggered manually.

[View GitHub Actions](https://github.com/Sesetti-Bharani/VoiceScholar-AI/actions)

## 🌍 Deployment

VoiceScholar AI is deployed using GitHub Pages.

Live application:

https://sesetti-bharani.github.io/VoiceScholar-AI/

No backend server or paid API key is required for the current prototype.

## 📊 Project Statistics

| File | Non-empty Lines |
|------|-----------------|
| HTML | 201 |
| CSS | 557 |
| JavaScript | 652 |
| Total | 1410 |

These statistics represent the development snapshot recorded on 27 November 2026 and exclude blank lines and configuration files.

## ♿ Accessibility and Inclusion

VoiceScholar AI aims to reduce barriers to scholarship discovery through:

- Voice-first interaction
- Regional language support
- Text input alternatives
- Spoken result summaries
- Simple navigation
- Responsive layouts
- Dark and light themes
- Disability-related scholarship discovery

## 🔐 Privacy

VoiceScholar AI does not maintain a backend database of student profiles.

- Student queries are processed by the application.
- Theme preferences are stored locally in the browser.
- Speech recognition may process audio through the browser provider.
- Microphone access requires user permission.
- No account registration is required.

Users should not enter Aadhaar numbers, bank details or other sensitive personal information.

## 📖 Official Resources

- National Scholarship Portal:
  https://scholarships.gov.in/

- Ministry of Education:
  https://www.education.gov.in/

- AICTE:
  https://www.aicte-india.org/

- Ministry of Social Justice and Empowerment:
  https://socialjustice.gov.in/

- Department of Empowerment of Persons with Disabilities:
  https://depwd.gov.in/

## ⚠️ Disclaimer

VoiceScholar AI is an educational hackathon prototype.

Scholarship recommendations are indicative and do not guarantee eligibility, selection or financial assistance.

Students must verify current eligibility requirements, scholarship benefits, application deadlines and required documents through official scholarship portals.

Voice recognition accuracy and availability depend on browser support, internet connectivity and language recognition capabilities.

## 🚧 Current Limitations

- Limited scholarship dataset
- Rule-based recommendation system
- Limited multilingual vocabulary
- Browser-dependent speech recognition
- No real-time scholarship database
- No automatic scholarship application submission
- Preliminary eligibility assessment only

## 🔮 Future Enhancements

- Verified real-time scholarship database
- AI-powered conversational assistant
- Additional Indian regional languages
- Advanced eligibility assessment
- Scholarship deadline notifications
- State-specific scholarship recommendations
- Personalized scholarship dashboard
- Progressive Web App support
- Improved accessibility features
- Offline scholarship browsing

## 🤝 Development

This project was developed as a solo hackathon prototype using web technologies and AI-assisted development guidance.

The project focuses on inclusive education, accessibility and simplifying scholarship discovery for Indian students.

## 👨‍💻 Developer

**Sesetti Bharani**

B.Tech - Computer Science and Engineering

Indian Institute of Information Technology, Sonepat

GitHub:
https://github.com/Sesetti-Bharani

## ❤️ Built for Bharat

Technology should make educational opportunities accessible to everyone, regardless of language, location, disability or financial background.

**Making scholarship discovery more accessible, one voice at a time.**

---

### 🎓 VoiceScholar AI

**Your Voice. Your Education. Your Opportunity.**
