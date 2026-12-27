<div align="center">

# 🎙️ TechTalk

### Know it. Explain it. Master it.

![Status](https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3-blue?style=for-the-badge&logo=python&logoColor=white)
![DevOps](https://img.shields.io/badge/Project-DevOps-green?style=for-the-badge)

**🎲 Spin a topic** ・ **🔍 Research it** ・ **🎤 Explain it**

</div>

---

## 📖 Overview

TechTalk helps IT professionals, students and anyone curious about technology strengthen their technical knowledge and communicate it with confidence.

It currently runs in the terminal, with a web interface planned.

It is also a hands-on learning project exploring application development, cloud computing, DevOps, security, automation and AI.

| 💼 Professionals | 🎓 Students | 💡 Curious Minds |
|---|---|---|
| Sharpen interview and presentation skills | Strengthen core concepts | Explore technology one topic at a time |

## 🔁 How It Works

```mermaid
flowchart TD
    A[🎲 Random topic] --> B{Accept topic?}
    B -->|Spin again| A
    B -->|Accept| C[🔍 Research: 10 minutes]
    C --> D[Research complete]
    D -->|Press Enter when ready| E[🎤 Speak: 1 minute]
    E --> F[🏁 Session complete]

    classDef pick fill:#fde68a,stroke:#d97706,color:#111
    classDef work fill:#bfdbfe,stroke:#2563eb,color:#111
    classDef done fill:#bbf7d0,stroke:#16a34a,color:#111

    class A,B pick
    class C,D,E work
    class F done
```

Once you accept a topic, the 10-minute research countdown begins immediately.

After the research session ends, press Enter whenever you are ready to begin the 1-minute speaking session. The speaking timer does not start automatically.

**⏱️ Total timed practice: 11 minutes**

Topic selection and preparation before speaking are not included in the timed practice duration.

## 🗣️ Speaking Structure

| 1️⃣ What | 2️⃣ Why | 3️⃣ How | 4️⃣ Example |
|---|---|---|---|
| What is it? | Why does it matter? | How does it work? | Where is it used? |

## ✨ Features

| Feature | Status |
|---|---|
| Technical topic bank | ✅ Done |
| Random topic generation | ✅ Done |
| Accept or Spin Again | ✅ Done |
| Automatic research timer on topic acceptance | ✅ Done |
| 10-minute research countdown | ✅ Done |
| User-controlled speaking timer | ✅ Done |
| 1-minute speaking countdown | ✅ Done |
| Web interface | 🗓️ Planned |

## 📚 Topic Categories

`☁️ Cloud` `♾️ DevOps` `🐧 Linux` `🌐 Networking`
`🔐 Cybersecurity` `🗄️ Databases` `🐳 Docker`
`☸️ Kubernetes` `🏗️ System Design` `💻 Programming`

## 🚀 Getting Started

You need Python 3 and Git.

```bash
git clone <repository-url>
cd <repository-folder>
python main.py
```

## 🧰 Technology Stack

**In use:** Python, Git, GitHub

**Planned:**

| Area | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | FastAPI |
| ORM | SQLAlchemy |
| Database | PostgreSQL |
| Reverse proxy | Nginx |
| Cloud | AWS |
| Containerization | Docker |
| Container orchestration | Kubernetes |
| CI/CD | GitHub Actions |
| Infrastructure as Code | Terraform |
| Monitoring | Prometheus, Grafana |
| AI integration | To be decided |

## 🔭 Roadmap

### Phase 1: MVP

- [x] Topic bank
- [x] Random topic generation
- [x] Accept or Spin Again
- [x] Automatic research timer activation
- [x] 10-minute research countdown
- [x] Manual speaking timer activation
- [x] 1-minute speaking countdown
- [ ] Web interface
- [ ] Local testing

<details>
<summary><b>🔮 See later phases</b></summary>

<br>

| Phase | Focus |
|---|---|
| 2. Enhancements | Database, REST API, custom timers, difficulty levels, login, practice history, dashboard |
| 3. Cloud | AWS EC2, Linux, Nginx, DNS, HTTPS, application security |
| 4. Containers | Dockerfiles, Docker Compose, networking, container registry |
| 5. Automation | Testing, GitHub Actions, Terraform, security scanning, secrets management |
| 6. Kubernetes | Deployments, services, Ingress, Helm, autoscaling, monitoring, logging |
| 7. AI | Speech-to-text, technical accuracy, speaking pace feedback, filler-word detection, recommendations |

</details>

---

<div align="center">

> 💬 The best way to master a technical concept is to explain it clearly to someone else.

**Learn. Practise. Explain. Improve. Repeat.** 🔁

</div>