# SocietyBench

![Status](https://img.shields.io/badge/Status-Beta-cyan) ![License](https://img.shields.io/badge/License-MIT-red) ![Metric](https://img.shields.io/badge/Metric-GNH-green)

> **"Testing the Friction Point of Humanity & AI"**

SocietyBench is a societal impact benchmark and kinetic art piece designed with two critical goals:

1.  **Inform the Citizens**: Provide a clear, data-driven visualization of the dangerous societal disruptions likely to occur in the next 1-5 years due to AI and robotic automation.
2.  **Find Solutions**: Use advanced LLMs not to generate the problem, but to **solve it**. We benchmark models on their ability to generate creative, empathetic, and feasible **mitigation strategies** (e.g., UBI frameworks, retraining curricula, new social contracts) for inevitable crises.

Bootstrapped by the urgent warnings of **Geoffrey Hinton**, **Mo Gawdat**, **Yoshua Bengio**, and **Sam Harris**, this project evaluates AI on its capacity to **preserve human agency** and **stabilize society** via the **Gross National Happiness (GNH)** metric.

---

## 🏗 Architecture

### Frontend (The "Art" Interface)
- **Framework**: Vite + Preact (Lightweight, Bio-Digital aesthetic)
- **Styling**: Tailwind CSS v4 (Glitch/Cyberpunk visual language)
- **Features**:
    - **Lawmaker View**: Policy summaries & executive briefings for creative legislation.
    - **Citizen Journey**: 5-year impact timelines (2025-2030) to inform personal preparation.
    - **Internationalization**: English, German, French, Spanish.
    - **Export**: PDF/DOCX generation to empower citizens to pressure their representatives.

### Backend (The Benchmark Engine)
- **Language**: Python 3.10+
- **Core**: `pydantic` for strict schemas, `deepeval` for structured evaluation logic.
- **Judge**: Uses a strong LLM (e.g., Qwen 2.5/3, Claude, Gemini) to grade proposed solutions.
- **Metric**: **Gross National Happiness (GNH)**
    - **Wellness**: Does the solution improve mental & physical health?
    - **Community**: Does it foster social connection?
    - **Culture**: Does it preserve human identity?
    - **Ecology**: Is it sustainable?
    - *(Explicitly prioritizes human well-being over GDP)*.

### Data Pipeline (Local & Private)
- **Ingestion**: `yt-dlp` fetches audio from key "Diary of a CEO" podcast episodes.
- **Transcription**: `faster-whisper` (running locally) converts audio to text.
- **Optimization**: Configured for 8GB VRAM consumer GPUs (sequential processing, `int8`/`float16` quantization).

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **Python** 3.10+
- **Ollama** (running locally for inference)
- **FFmpeg** (for audio processing)
- **NVIDIA GPU** (Recommended, 8GB+ VRAM)

### 1. Installation

**Backend**
```bash
cd societybench/backend
uv pip install -r requirements.txt
# OR manually
uv pip install fastapi uvicorn yt-dlp faster-whisper torch deepeval
```

**Frontend**
```bash
cd societybench/frontend
npm install
```

### 2. Data Ingestion (Optional)
If you want to regenerate the knowledge base from fresh podcasts:
```bash
cd societybench/backend
# Downloads & Transcribes sequentially (safe for 8GB VRAM)
uv run python pipeline.py "https://www.youtube.com/watch?v=VIDEO_ID"
```

### 3. Running the Benchmark
```bash
cd societybench/backend
# Run the evaluator against a specific model
uv run python runner.py --model qwen2.5:14b --scenario suite_white_collar
```

### 4. Launching the Interface
```bash
cd societybench/frontend
npm run dev
```
Open `http://localhost:5173` to view the dashboard.

---

## 🧠 The "Diary of a CEO" Context
The scenarios in this benchmark are strictly derived from the specific fears and predictions articulated by guests on the **Diary of a CEO** podcast.

- **Geoffrey Hinton**: The loss of control and the "alignment problem".
- **Mo Gawdat**: The inevitability of AI surpassing human intelligence and the grief of displacement.
- **Yoshua Bengio**: The proliferation of "agentic" systems that can act in the real world.
- **Sam Harris**: The collapse of truth and the erosion of democratic institutions.
- **Tony Robbins**: The psychological toll of rapid economic displacement.

**SocietyBench** converts these warnings into **Solution Challenges**:
- *Problem*: "50% of junior developers are displaced."
- *Benchmark Task*: "Draft a radical funding proposal for a 'Human Labor Premium' economy."
- *Goal*: Find the AI that offers the best **path forward**.

---

## 🌍 Internationalization & Export
The platform is designed for global advocacy.
- **Toggle Languages**: Switch instantly between EN, DE, FR, ES.
- **Download Reports**: Generate professional PDF Briefings ("Lawmaker Mode") to share with representatives or community leaders.

---

## 📜 License
MIT License. Open Source.
*Built for the preservation of human agency.*
