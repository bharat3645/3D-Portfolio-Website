/**
 * Portfolio Data — single source of truth for site copy.
 * Source: Bharat_Parihar_Master_Resume.pdf (Nov 2026), GitHub, LinkedIn.
 * Keep claims here identical to the resume; do not add unverified metrics.
 */

/** Diagram node: title and an optional second line. */
const n = (t: string, s?: string) => ({ t, s });

export const portfolioData = {
    personal: {
        name: "Bharat Singh Parihar",
        handle: "404ghost",
        title: "AI Engineer",
        positioning: "I build AI systems and the security layer around them.",
        subtitle: "LLM agents, AI security and post-quantum cryptography",
        tagline: "AI engineer building LLM and agent systems, Go and Python backends, and React front ends.",
        summary: "AI engineer with about one year of experience building LLM and agent systems, Go and Python backends, and React front ends. Cut AI inference cost 58% to 65% with a model-routing harness and held false positives under 1% in a zero-trust endpoint agent. Co-founder of Astraon Labs, a healthcare software company. 1 Springer Nature Q1 paper, 3 Scopus-indexed IEEE papers and an Indian patent application.",
        location: "Lucknow, India",
        availability: "Open to onsite roles in India, remote roles, and roles abroad with visa sponsorship",
        email: "bharat3645@gmail.com",
        phone: "+91 9451747691",
        website: "https://bharat.astraonlabs.com",
        github: "https://github.com/bharat3645",
        linkedin: "https://www.linkedin.com/in/bharat-singh-parihar/",
        company: "https://astraonlabs.com",
        scholar: "https://scholar.google.com/citations?user=UMDUEPgAAAAJ&hl=en",
        openTo: ["Funded PhD positions, Fall 2027", "Full-time AI and backend roles", "Contract work"],
        update: { date: "Nov 2026", text: "Applying for funded PhD positions in AI security for Fall 2027, and open to full-time roles and contract work." },
        quickStats: {
            publications: 4,
            patents: 1,
            hackathonPodiums: 3,
        }
    },

    skillDomains: [
        {
            id: "genai",
            title: "AI Agents & LLM Systems",
            description: "Agents with tool use, MCP servers, RAG and GraphRAG pipelines, and LLM evaluation",
            icon: "brain",
            technologies: ["AI Agents", "Model Context Protocol (MCP)", "RAG", "GraphRAG", "LangChain", "LangGraph", "FAISS", "LLM Evaluation", "Prompt Engineering", "Claude Code"],
            capabilities: ["Model routing for inference cost", "Agent tool use and orchestration", "Knowledge-graph retrieval", "LLM evaluation harnesses"]
        },
        {
            id: "ml-dl",
            title: "Machine Learning & Computer Vision",
            description: "Deep learning, computer vision and time-series forecasting",
            icon: "cpu",
            technologies: ["PyTorch", "TensorFlow", "CUDA", "YOLOv8", "CNN", "Time-Series Analysis", "Data Science", "Geospatial Analytics"],
            capabilities: ["Object detection & classification", "Deepfake detection", "Medical imaging", "Groundwater level forecasting"]
        },
        {
            id: "backend-distributed",
            title: "Backend & Distributed Systems",
            description: "Go and Python services, workflow orchestration and cloud-native infrastructure",
            icon: "server",
            technologies: ["Go", "Python", "FastAPI", "Node.js", "Temporal", "gRPC", "GraphQL", "sqlc", "PostgreSQL", "Neo4j", "Redis", "MongoDB", "Docker", "Kubernetes", "AWS", "GCP", "GitHub Actions"],
            capabilities: ["Microservices with Temporal", "Multi-tenant routing", "REST, GraphQL & gRPC APIs", "CI/CD"]
        },
        {
            id: "fullstack",
            title: "Full-Stack, Security & Web3",
            description: "React front ends, zero-trust design and smart contracts",
            icon: "code",
            technologies: ["TypeScript", "React", "Next.js", "Vite", "OAuth2", "JWT", "Zero-Trust Design", "Post-Quantum Cryptography", "Solidity", "Hardhat", "Web3"],
            capabilities: ["Admin dashboards", "AI security", "Smart-contract escrow", "Decentralized applications"]
        }
    ],

    featuredProjects: [
        {
            id: "genai-assistant",
            title: "GenAI Realtime Assistant",
            tagline: "Multi-criterial AI assistant with GraphRAG and VectorDB",
            period: "Feb 2025 - May 2025",
            problem: "Traditional chatbots lack contextual understanding and struggle with complex, multi-faceted queries requiring knowledge graph reasoning.",
            solution: "Built a real-time GenAI assistant using GraphRAG for knowledge graph integration, LangChain for orchestration, and Neo4j for graph storage.",
            architecture: [
                "LangGraph for multi-agent workflows",
                "Neo4j for knowledge graph storage",
                "FAISS for vector similarity search",
                "OpenAI GPT-4 for generation",
                "FastAPI backend with WebSocket support"
            ],
            techStack: ["LangChain", "LangGraph", "OpenAI", "Neo4j", "FAISS", "FastAPI", "Python"],
            impact: [
                "Document-QA accuracy close to 4x over a baseline RAG pipeline",
                "Real-time contextual responses",
                "Knowledge graph reasoning"
            ],
            featured: true,
            highlight: true,
            diagram: { columns: [[n("User query")], [n("Router agent", "classifies intent")], [n("Graph agent", "Neo4j"), n("Vector agent", "FAISS")], [n("Synthesis agent")], [n("Grounded answer")]], accent: "Router agent" },
            longDescription: `
## Overview
The GenAI Realtime Assistant represents a leap forward in how we interact with knowledge bases. By combining GraphRAG with vector databases, we achieved a system that understands not just the "what" but the "how" and "why" of complex queries.

## Key Challenges
- **Latency:** Traditional RAG pipelines were too slow for real-time conversation.
- **Context Loss:** Long conversations often lost context.
- **Hallucination:** Pure LLM approaches were prone to making things up.

## The Solution
We implemented a multi-agent system using LangGraph where specialized agents handle different aspects of the query. The Knowledge Graph (Neo4j) provides structured ground truth, while the Vector DB (FAISS) handles unstructured semantic search.

### Architecture Highlights
1. **Router Agent:** Classifies intent and routes to the best sub-agent.
2. **Graph Agent:** Traverses Neo4j to find connected entities.
3. **Vector Agent:** Retrieves semantic matches from documentation.
4. **Synthesis Agent:** Combines all retrieval results into a coherent answer.
            `
        },
        {
            id: "federated-learning",
            title: "Federated Learning for Anomaly Detection",
            tagline: "Privacy-preserving fraud detection with 91% accuracy",
            period: "Jan 2025 - May 2025",
            problem: "Financial institutions need fraud detection without sharing sensitive customer data across organizations.",
            solution: "Implemented federated learning system enabling collaborative model training while preserving data privacy.",
            architecture: [
                "FedML framework for distributed training",
                "gRPC for secure communication",
                "TensorFlow for model architecture",
                "Differential privacy mechanisms"
            ],
            techStack: ["FedML", "TensorFlow", "gRPC", "NumPy", "Python"],
            impact: [
                "91% fraud detection accuracy",
                "Zero data sharing required",
                "Privacy-preserving ML"
            ],
            featured: true,
            highlight: false,
            diagram: { columns: [[n("Bank A"), n("Bank B"), n("Bank C")], [n("Local training", "data stays put")], [n("Noised gradients", "differential privacy")], [n("Secure aggregation")], [n("Global model")]], accent: "Secure aggregation" },
            longDescription: `
## Overview
In the financial sector, data privacy is paramount. This project demonstrates how we can train powerful fraud detection models across multiple institutions without ever sharing the raw transaction data.

## Methodology
Using FedML, we established a central server that coordinates the training process. Each participating node (bank) trains a local model on its private data and sends only the model updates (gradients) to the central server.

### Privacy Mechanisms
- **Differential Privacy:** Added noise to gradients to prevent reverse-engineering of data.
- **Secure Aggregation:** The central server only sees the aggregated updates, not individual contributions.

## Results
The system achieved 91% accuracy in detecting fraudulent transactions, comparable to centralized training but with zero data leakage.
            `
        },
        {
            id: "gigx",
            title: "GigX: Decentralized Freelance Marketplace",
            tagline: "Smart contract-based escrow on Ethereum blockchain",
            period: "Jan 2025 - Mar 2025",
            problem: "Traditional freelance platforms charge high fees and lack transparency in payment disputes.",
            solution: "Built decentralized marketplace with smart contract escrow, eliminating intermediaries and ensuring trustless transactions.",
            architecture: [
                "Solidity smart contracts for escrow",
                "Hardhat for development & testing",
                "Next.js frontend with Web3 integration",
                "IPFS for decentralized storage",
                "Ethereum testnet deployment"
            ],
            techStack: ["Next.js", "Solidity", "Hardhat", "Docker", "Ethers.js", "IPFS"],
            impact: [
                "3rd place, BITS Pilani Web 3.0 Hackathon 2025",
                "Trustless escrow system",
                "Transparent dispute resolution"
            ],
            github: "https://github.com/bharat3645/AppXcess-GigX",
            featured: true,
            highlight: true,
            diagram: { columns: [[n("Client deposits")], [n("Escrow contract", "Solidity")], [n("Approve"), n("Dispute", "2-of-3 vote")], [n("Funds released")]], accent: "Escrow contract" },
            longDescription: `
## Overview
GigX addresses the high fees and lack of trust in traditional freelance platforms. By leveraging Ethereum smart contracts, we created a trustless escrow system where funds are only released when work is verified.

## Smart Contract Architecture
The core is an Escrow contract that holds funds. It implements a "2-of-3" multi-signature scheme for dispute resolution (Client, Freelancer, Arbiter).

## Frontend Integration
We used Next.js with Wagmi and Viem for seamless wallet connection and contract interaction. The UI updates in real-time as blockchain state changes.
            `
        },
        {
            id: "ai-image-encryption",
            title: "AI-Driven Image Encryption",
            tagline: "Novel GAN-LSTM encryption for one-pass workflow",
            period: "Feb 2025 - May 2025",
            problem: "Traditional image encryption methods are computationally expensive and vulnerable to attacks.",
            solution: "Developed novel GAN-LSTM based encryption system for secure, efficient one-pass image encryption.",
            architecture: [
                "GAN for encryption key generation",
                "LSTM for temporal dependencies",
                "PyTorch implementation",
                "Docker containerization"
            ],
            techStack: ["PyTorch", "GAN", "LSTM", "Docker", "Python"],
            impact: [
                "One-pass encryption workflow",
                "Enhanced security",
                "Reduced computational overhead"
            ],
            github: "https://github.com/bharat3645/pbl",
            featured: true,
            highlight: false,
            diagram: { columns: [[n("Seed")], [n("GAN", "chaotic key map")], [n("LSTM", "permute and diffuse")], [n("Encrypted image")]], accent: "GAN" },
            longDescription: `
## Overview
Standard encryption like AES is secure but not optimized for the massive size of image data. This project explores using Generative Adversarial Networks (GANs) combined with LSTMs to create a chaotic encryption map.

## The Approach
The GAN generates a chaotic key map based on a seed. The LSTM then processes the image pixels in sequence, using the chaotic map to permute and diffuse the pixel values.

## Performance
The one-pass workflow significantly reduces encryption time compared to traditional multi-round block ciphers, making it suitable for real-time video streams.
            `
        },
        {
            id: "deepfake-detection",
            title: "DeepFake Detection System",
            tagline: "CNN-based detector with MCDM enhancement",
            period: "May 2024 - Jul 2024",
            problem: "Rising deepfake content threatens media authenticity and trust.",
            solution: "Built CNN-based detection system with multi-criteria decision making for robust deepfake identification.",
            architecture: [
                "Custom CNN architecture",
                "MCDM for decision fusion",
                "TensorFlow/Keras implementation",
                "OpenCV for preprocessing"
            ],
            techStack: ["TensorFlow", "Keras", "CNN", "OpenCV", "Python"],
            impact: [
                "93.5% detection accuracy",
                "Fed a Scopus-indexed IEEE paper",
                "MCDM-enhanced reliability"
            ],
            research: "Summer Research Internship - PGDAV College, University of Delhi",
            github: "https://github.com/bharat3645/Real-and-fake-face-distinction",
            featured: true,
            highlight: true,
            diagram: { columns: [[n("Video frames")], [n("Face crops", "OpenCV")], [n("CNN detectors")], [n("MCDM fusion", "TOPSIS")], [n("Real or fake")]], accent: "MCDM fusion" },
            longDescription: `
## Overview
With the rise of realistic AI-generated media, distinguishing truth from fiction is a critical challenge. This system uses a custom CNN architecture focused on detecting artifacts common in GAN-generated faces.

## Multi-Criteria Decision Making (MCDM)
We didn't rely on a single model. We used an ensemble approach where MCDM algorithms (like TOPSIS) weighed the outputs of different detectors (eye blinking, lip sync, artifact analysis) to make a final decision.
            `
        },
        {
            id: "brain-tumor-detection",
            title: "Brain Tumor Detection",
            tagline: "Containerised YOLOv8 MRI detector at 89% accuracy",
            period: "2025",
            problem: "Manual review of MRI scans is slow, and detectors that over-flag healthy tissue waste radiologist time.",
            solution: "Trained a YOLOv8 detector on MRI scans and packaged it in a CUDA-enabled Docker container so it runs the same way on any GPU host.",
            architecture: [
                "YOLOv8 object detection on MRI slices",
                "PyTorch training pipeline",
                "CUDA-accelerated inference",
                "Docker image for reproducible deployment"
            ],
            techStack: ["YOLOv8", "PyTorch", "CUDA", "Docker", "Python"],
            impact: [
                "89% detection accuracy",
                "15% fewer false positives",
                "Reproducible containerised inference"
            ],
            featured: true,
            highlight: true,
            diagram: { columns: [[n("MRI slice")], [n("Preprocess")], [n("YOLOv8", "PyTorch, CUDA")], [n("Tumor regions")]], accent: "YOLOv8" },
            longDescription: `
## Overview
A containerised brain-tumor detector for MRI scans built on YOLOv8 and PyTorch, reaching 89% accuracy with 15% fewer false positives.

## Pipeline
1. **Preprocessing:** MRI slices are normalised and resized for the detector.
2. **Detection:** YOLOv8 localises tumor regions on each slice.
3. **Serving:** The model ships in a CUDA-enabled Docker image, so the same build runs on a laptop GPU or a cloud instance.
            `
        },
        {
            id: "neuroocr",
            title: "NeuroOCR",
            tagline: "Handwriting recognition that runs entirely in the browser",
            period: "2025",
            problem: "Server-side OCR sends user handwriting to a backend and adds a network round trip to every stroke.",
            solution: "Ran the recognition model client-side with TensorFlow.js inside a React and TypeScript app, so inference happens in real time on the user's device.",
            architecture: [
                "TensorFlow.js model loaded in the browser",
                "React + TypeScript drawing canvas",
                "Real-time client-side inference"
            ],
            techStack: ["TensorFlow.js", "React", "TypeScript"],
            impact: [
                "Real-time recognition with no server",
                "Handwriting never leaves the device",
                "Works offline once loaded"
            ],
            github: "https://github.com/bharat3645/NeuroOCR",
            featured: true,
            highlight: true,
            diagram: { columns: [[n("Canvas strokes")], [n("Rasterise")], [n("CNN", "TensorFlow.js, in browser")], [n("Prediction")]], accent: "CNN" },
            longDescription: `
## Overview
NeuroOCR is a browser-based handwriting recognition app. The model runs client-side with TensorFlow.js, so recognition is real time and private by default.

## How it works
The user draws on a canvas; strokes are rasterised and fed to a TensorFlow.js model already loaded in the page, and predictions update as the user writes.
            `
        },
        {
            id: "book-detection",
            title: "Book Detection for Visually Impaired",
            tagline: "Real-time OCR-to-speech system for accessibility",
            period: "Feb 2024 - Jun 2024",
            problem: "Visually impaired individuals lack accessible tools for reading physical books.",
            solution: "Developed real-time computer vision system with OCR and text-to-speech for book accessibility.",
            architecture: [
                "OpenCV for book detection",
                "PyTesseract for OCR",
                "pyttsx3 for text-to-speech",
                "Real-time processing pipeline"
            ],
            techStack: ["OpenCV", "PyTesseract", "pyttsx3", "Python"],
            impact: [
                "Real-time book reading",
                "Accessibility enhancement",
                "Low-latency processing"
            ],
            featured: true,
            highlight: false,
            diagram: { columns: [[n("Camera")], [n("Book detection")], [n("Page dewarp")], [n("OCR", "Tesseract")], [n("Speech")]], accent: "OCR" },
            longDescription: `
## Overview
Access to physical books remains a challenge for the visually impaired. This computer vision system runs on low-power devices to detect book pages, unwarp them, and read the text aloud.

## Pipeline
1. **Detection:** YOLOv8 detects the book object.
2. **Segmentation:** Extracts the page area.
3. **Dewarping:** Corrects the perspective and page curl.
4. **OCR:** Tesseract extracts text.
5. **TTS:** Converts text to speech.
            `
        },
        {
            id: "smart-city-traffic",
            title: "Smart City Traffic Management",
            tagline: "IoT & AI based adaptive traffic control",
            period: "Aug 2024 - Oct 2024",
            problem: "Static traffic timers cause unnecessary congestion.",
            solution: "Developed an adaptive system using camera feeds to adjust signal timings in real-time.",
            architecture: [
                "YOLO for vehicle counting",
                "Edge devices for processing",
                "Cloud dashboard for analytics"
            ],
            techStack: ["Python", "YOLO", "MQTT", "AWS IoT"],
            impact: [
                "Signal timing driven by live vehicle counts",
                "Edge processing keeps raw video local",
                "Real-time analytics"
            ],
            featured: true,
            highlight: false,
            diagram: { columns: [[n("CCTV feeds")], [n("Edge vehicle count", "YOLO")], [n("MQTT")], [n("Timing algorithm")], [n("Signals")]], accent: "Edge vehicle count" },
            longDescription: `
## Overview
Urban congestion is a major issue. This project utilizes existing CCTV infrastructure to count vehicles and optimize traffic light timings dynamically.

## System Design
Edge devices (Raspberry Pi/Jetson Nano) process video feeds locally to count vehicles. This data is sent via MQTT to a central server which calculates optimal green light durations using a weighted algorithm.
            `
        },
        {
            id: "velmora",
            title: "Velmora",
            tagline: "Cross-chain NFT gaming platform with real-time multiplayer battles",
            period: "Aug 2026",
            problem: "Most NFT games either bolt gameplay onto static JPEGs with no real interaction, or run real-time state entirely off-chain with no verifiable ownership behind it.",
            solution: "Built a five-subsystem monorepo where NFT minting and ownership live entirely on-chain while movement, trading, and combat are relayed through a server-authoritative real-time backend that validates every action.",
            architecture: [
                "Next.js 14 + Phaser 3 + Three.js game client with Privy wallet auth",
                "Node.js/Express/Socket.IO server-authoritative relay for player position, combat, and room state",
                "Hono on Cloudflare Workers backend for player profiles and XP, gated behind wallet-signature auth",
                "Solidity 0.8.24 contracts (Hardhat, OpenZeppelin): VelmoraCoin ERC-20 economy, an ERC-721 NFT collection with a Polygon mirror, and non-transferable soulbound achievement tokens",
                "Custom generative art engine producing the 1,200-piece layered NFT collection"
            ],
            techStack: ["Next.js", "Phaser 3", "Three.js", "Socket.IO", "Solidity", "Hardhat", "OpenZeppelin", "Cloudflare Workers", "MongoDB"],
            impact: [
                "Server-validated movement and combat, clamped and sanitized so a malicious client can't teleport or god-mode",
                "EIP-191 signature auth required on every mutating backend request",
                "Soulbound achievement tokens enforced as non-transferable at the contract level"
            ],
            github: "https://github.com/bharat3645/Velmora",
            featured: true,
            highlight: false,
            diagram: { columns: [[n("Game client", "Next.js, Phaser")], [n("Realtime server", "Socket.IO, authoritative"), n("Profile API", "Workers, signed")], [n("Contracts", "ERC-20, ERC-721, soulbound")]], accent: "Realtime server" },
            longDescription: `
## Overview
Velmora is a cross-chain NFT gaming platform: players connect a wallet, mint a hand of generative NFTs, and take them into a real-time 2D multiplayer world to trade, battle, and earn soulbound achievement tokens.

## Architecture
The game is split into five independently deployable subsystems: a Next.js/Phaser/Three.js game client, a Socket.IO game server, a Cloudflare Workers backend for persistent progress, a Solidity contract suite, and a generative art engine for the NFT collection.

### Key Design Decisions
- **On-chain truth for ownership:** Minting and ownership are entirely on-chain — the client talks to the deployed contracts directly, no off-chain database of record.
- **Server-authoritative real-time state:** Movement and combat are relayed live through Socket.IO, with positions and health server-validated so clients can't cheat.
- **Wallet-signed persistence:** Every mutating request to the profile/XP backend requires an EIP-191 signature proving control of the wallet being modified.

## What's Next
The roadmap includes AI-driven NPCs for dynamic trade/battle negotiation, Chainlink VRF to replace the current pseudo-random mint draw, and trustless cross-chain bridging via LayerZero.
            `
        },
        {
            id: "firesat-ai",
            title: "FireSat-AI: Wildfire Risk Forecasting",
            tagline: "CNN-LSTM + attention model forecasting wildfire risk from satellite imagery",
            period: "Aug 2026",
            problem: "Wildfire risk models are frequently opaque and rarely disclose where they actually fail, making it hard to trust them for real decisions.",
            solution: "Built an end-to-end pipeline fusing Sentinel-1/2, Landsat, and MODIS satellite imagery with ERA5 reanalysis weather through a CNN + attention encoder feeding a BiLSTM, producing interpretable 1/3/6-month wildfire risk classifications for two fire-active Alaska regions.",
            architecture: [
                "ResNet-style CNN encoder with squeeze-excite channel attention over monthly satellite feature stacks (NDVI, NBR, SAR, fuel moisture)",
                "Bidirectional LSTM over a 24-month lookback, fused with ERA5 weather features",
                "Additive temporal attention feeding three multi-horizon classification heads (No Risk / Moderate / High)",
                "FastAPI backend + Leaflet dashboard exposing risk, attention, and historical trend data",
                "Real acquisition clients for Earth Engine, ERA5, NASA FIRMS, and Alaska Fire Service, plus a physically-motivated synthetic generator for offline development"
            ],
            techStack: ["PyTorch", "FastAPI", "CNN", "BiLSTM", "Attention", "Docker", "GitHub Actions"],
            impact: [
                "49/49 tests passing across feature indices, model, dataset, training, and API layers",
                "Gradient x input saliency and attention visualizations for model interpretability",
                "Evaluation report honestly discloses where the model does and doesn't beat a majority-class baseline"
            ],
            github: "https://github.com/bharat3645/firesat-ai",
            featured: true,
            highlight: true,
            diagram: { columns: [[n("Sentinel-1/2, Landsat", "MODIS"), n("ERA5 weather")], [n("CNN encoder", "channel attention")], [n("BiLSTM", "24-month lookback")], [n("Temporal attention")], [n("Risk at 1, 3, 6 months")]], accent: "Temporal attention" },
            longDescription: `
## Overview
FireSat-AI is a GSoC-style MVP for the "Alaska Wildfire Prediction Using Satellite Imagery" proposal: a hybrid CNN-LSTM + attention model that fuses multi-source satellite imagery with weather reanalysis data to forecast wildfire risk at 1, 3, and 6 month horizons.

## Architecture
Monthly satellite feature stacks pass through a ResNet-style CNN with squeeze-excite channel attention, producing a spatial embedding per month. These are concatenated with ERA5 weather features and fed through a bidirectional LSTM over a 24-month lookback, with additive temporal attention producing the final context vector for three multi-horizon classification heads.

### Interpretability by Design
Both the channel attention and temporal attention are surfaced directly in the API and dashboard, alongside gradient x input saliency maps, so a predicted risk level always comes with an explanation of which regions and months drove it.

## Honesty Notes
The shipped demo ships with a physically-motivated synthetic dataset (real Alaska climate normals, seasonal vegetation cycles) rather than live satellite pulls, and the evaluation report plainly states where the demo checkpoint does and doesn't beat a naive majority-class baseline — reported rather than hidden.
            `
        },
        {
            id: "infranest-platform",
            title: "InfraNest: AI Backend-Generation Platform",
            tagline: "Natural language to a production-ready Django, Go Fiber, or Rails backend",
            period: "Aug 2026",
            problem: "Bootstrapping a new backend service means rewriting the same models, CRUD endpoints, auth wiring, and Docker config over and over, in whichever framework a team happens to use.",
            solution: "Built a platform that turns a plain-English description, or a hand-edited DSL spec, into a real, runnable backend project across three frameworks — verified by CI that builds the generated code with each framework's own toolchain.",
            architecture: [
                "React + Vite + TypeScript frontend with a visual DSL builder",
                "Flask code-generation engine: an agentic parser (GPT-4o/Claude, with a deterministic offline fallback) turns prompts into a validated DSL spec",
                "Three framework generators (Django + DRF, Go Fiber + GORM, Ruby on Rails) rendering Jinja2 templates and structured source",
                "Copilot CLI for describing, previewing, and generating backends from the terminal",
                "CI generator-smoke job that builds each generated project with its real toolchain (manage.py check, go build && go vet, ruby -c)"
            ],
            techStack: ["React", "TypeScript", "Flask", "Jinja2", "Python", "GPT-4o", "Claude", "Docker"],
            impact: [
                "74 backend pytest tests at 94% line coverage, plus 18 frontend Vitest tests",
                "CI verifies generated Django/Go/Rails projects actually compile with their real toolchains, not just that files are produced",
                "Works with zero API keys via a deterministic fallback parser when no LLM key is configured"
            ],
            github: "https://github.com/bharat3645/Backend-Builder",
            featured: true,
            highlight: false,
            diagram: { columns: [[n("Prompt or DSL")], [n("Agentic parser")], [n("Validated spec")], [n("Django"), n("Go Fiber"), n("Rails")], [n("CI builds each")]], accent: "Validated spec" },
            longDescription: `
## Overview
InfraNest collapses backend bootstrapping into one step: describe the system once, in English or in a small declarative DSL, and get a real, runnable project back for the framework you actually need — Django + DRF, Go Fiber + GORM, or Ruby on Rails.

## Pipeline
A prompt goes through an agentic parser to become a DSL spec; the spec is validated, then handed to one of three generator classes, which render Jinja2 templates (Django) or structured source (Go/Rails) into a project directory, zipped and returned to the client.

### Trust, Not Just Output
Generating files is easy; generating files that actually build is the hard part. CI doesn't just check that the generator ran — it builds every generated project with that ecosystem's real toolchain (\`manage.py check\`, \`go build && go vet\`, \`ruby -c\`) on every push, backed by 74 backend tests at 94% coverage and 18 frontend tests.

## Degrading Gracefully
When no OpenAI or Anthropic key is configured, prompt parsing falls back to a deterministic keyword-based parser instead of failing closed, so the platform works end-to-end with zero external dependencies.
            `
        }
    ],

    research: {
        interests: [
            { title: "Securing tool-using agents", text: "Least-privilege enforcement, prompt-injection defence and audit for LLM agents that call tools over MCP." },
            { title: "Learning from unreliable telemetry", text: "Machine learning on noisy, gappy field-sensor time series, such as groundwater levels, where validation comes before prediction." },
            { title: "Applied post-quantum cryptography", text: "Getting ML-KEM and crypto inventories into real codebases: correct implementations, and knowing what has to migrate." },
        ],
        // Verified against Crossref (DOI) and Google Scholar. Others are listed at the
        // level the resume states until full citations are confirmed.
        citations: [
            {
                authors: ["V. Shrirao", "B. S. Parihar", "N. Rakesh", "M. Gulhane", "S. Choudhary", "P. Agrawal"],
                title: "The Impact of Digitalization on Psychological Treatment: Exploring Emerging Technologies in Mental Health Care",
                venue: "2024 International Conference on Information Science and Communications Technologies (ICISCT), IEEE, pp. 301–305",
                year: 2024,
                doi: "10.1109/ICISCT64202.2024.10957151",
            },
            {
                authors: ["T. Likhar", "A. Khan", "B. S. Parihar", "N. Rakesh", "M. Gulhane", "P. Agrawal"],
                title: "Integration of Computer Vision for Book Detection and Text-to-Speech Conversion Using API for Blind People",
                venue: "2024 International Conference on Information Science and Communications Technologies (ICISCT), IEEE, pp. 306–313",
                year: 2024,
                doi: "10.1109/ICISCT64202.2024.10956795",
            },
        ],
        alsoPublished: [
            "Journal paper, Springer Nature (Q1), 2026",
            "Conference paper, IEEE ICPCT 2025, Amity University (Scopus-indexed)",
            "Two book chapters (2025)",
        ],
    },

    // Measured numbers come from each repository's own README.
    openSource: [
        { name: "promptproof", lang: "Rust", repo: "https://github.com/bharat3645/promptproof", what: "Scans untrusted tool results, documents and web pages for prompt injection and exfiltration before they reach the model.", metric: "12 of 12 malicious samples flagged, 0 benign samples flagged dangerous, about 72 µs per 1 KB" },
        { name: "mcp-gateway-lite", lang: "Go", repo: "https://github.com/bharat3645/mcp-gateway-lite", what: "Reverse proxy for MCP servers: per-tool allow and deny on calls and listings, a JSONL audit trail and tool-schema drift detection.", metric: "About 40 µs added per request" },
        { name: "toolcage", lang: "Rust", repo: "https://github.com/bharat3645/toolcage", what: "Runs every MCP tool call in a fresh wasmtime sandbox that sees only the files its policy grants.", metric: "0.33 ms median added per call" },
        { name: "The-Ideal-Harness", lang: "TypeScript", repo: "https://github.com/bharat3645/The-Ideal-Harness", what: "Control plane around a stateless LLM: a policy floor on tool hooks, secret redaction, injection fencing and tool-result compression.", metric: "Structured tool output cut from 100,728 to 196 tokens; unique logs only 3.4%, reported as measured" },
        { name: "agent-rules-audit", lang: "JavaScript", repo: "https://github.com/bharat3645/agent-rules-audit", what: "Offline scanner for AGENTS.md, CLAUDE.md, .cursorrules, skills and MCP configs: injection payloads, hidden Unicode and exfiltration patterns.", metric: "10 rules, zero dependencies, zero network calls" },
        { name: "mcp-sentinel", lang: "Rust", repo: "https://github.com/bharat3645/mcp-sentinel", what: "Grades each MCP server in a client config from A to F for supply-chain and secret-exposure risk, fully offline.", metric: "37 tests" },
        { name: "acts-as-mcp", lang: "Ruby", repo: "https://github.com/bharat3645/acts-as-mcp", what: "Exposes a Rails app as a read-only, policy-aware MCP server with explicit attribute exposure and per-call authorization.", metric: "About 4 µs median per tool-call dispatch (5,000 calls)" },
        { name: "ml-kem-rb", lang: "Ruby", repo: "https://github.com/bharat3645/ml-kem-rb", what: "Pure-Ruby ML-KEM (FIPS 203) post-quantum key encapsulation with zero dependencies, Keccak and SHAKE included.", metric: "Final FIPS 203 test vectors pass; 10,000 full cycles per parameter set in CI" },
        { name: "pqc-scan", lang: "Rust", repo: null, what: "Builds a cryptography inventory (CycloneDX CBOM) and grades a codebase A to F for post-quantum readiness.", metric: "21 detection rules; CBOM and SARIF output. Private repository, launching soon" },
    ],

    services: [
        { title: "AI agents and LLM apps", text: "Agents with tool use and MCP, RAG and GraphRAG, evaluation, and model routing that keeps inference cost down." },
        { title: "AI security and blockchain", text: "Threat-modelling agent tool calls, injection defence, zero-trust design, and smart contracts with escrow." },
        { title: "Web and app development", text: "Go and Python backends, React and Next.js front ends, dashboards and APIs built to ship." },
        { title: "ML, data science and computer vision", text: "Detection and classification models, time-series forecasting and data pipelines." },
    ],

    // Counts and venues exactly as on the resume.
    publications: [
        { type: "Journal Paper", venue: "Springer Nature (Q1)", year: 2026 },
        { type: "Conference Paper", venue: "IEEE ICISCT 2024, Kookmin University (Scopus-indexed)", year: 2024 },
        { type: "Conference Paper", venue: "IEEE ICISCT 2024, Kookmin University (Scopus-indexed)", year: 2024 },
        { type: "Conference Paper", venue: "IEEE ICPCT 2025, Amity University (Scopus-indexed)", year: 2025 },
        { type: "Book Chapter", venue: "Industry 4.0: Federated Learning", year: 2025 },
        { type: "Book Chapter", venue: "AI Forecasting for Renewable Energy", year: 2025 },
    ],

    patent: {
        title: "Comprehensive Groundwater Level Analysis and Prediction System Using Integrated Machine Learning and Time Series Analysis",
        number: "202621033605",
        office: "Indian Patent Office",
        role: "Co-inventor",
        filed: "2026-03-18",
        published: "2026-05-15",
    },

    awards: [
        { title: "Winner, GDSC Hackathon", year: 2023 },
        { title: "3rd place, BITS Pilani Web 3.0 Hackathon (GigX)", year: 2025 },
        { title: "3rd place, IEEE Research Competition", year: 2023 },
        { title: "Top 5, Hackronyx", year: 2025 },
        { title: "Top 5, CyberHack", year: 2025 },
    ],

    leadership: [
        { title: "Chairperson", organization: "CSI Student Chapter, SIT Nagpur", period: "Dec 2024 - Jul 2025" },
        { title: "Vice Chair", organization: "CSI Student Chapter, SIT Nagpur", period: "Jul 2024 - Nov 2024" },
        { title: "Core Member", organization: "IEEE Student Chapter", period: "Jun 2023 - May 2024" },
    ],

    experience: [
        {
            title: "AI Engineer",
            organization: "Nextent Labs",
            location: "India",
            period: "Aug 2026 - Present",
            start: "2026-08",
            current: true,
            bullets: [
                "AI and backend engineering on environmental field-sensor data: validation of readings, reporting workflows and edge-AI architecture.",
                "Product details are under NDA.",
            ],
        },
        {
            title: "Co-Founder",
            organization: "Astraon Labs Pvt. Ltd.",
            url: "https://astraonlabs.com",
            location: "India",
            period: "2026 - Present",
            start: "2026",
            current: true,
            bullets: [
                "Co-founded a registered healthcare software company with products for clinics, hospitals and colleges.",
                "Mednova: doctor-facing medical AI, in development. InCube: ICU vital monitoring (Node, TypeScript). Astraon Atlas: 3D anatomy for colleges. Vetflow: veterinary clinic software.",
            ],
        },
        {
            title: "AI/ML Developer",
            organization: "RnR Consulting Pvt. Ltd.",
            location: "Delhi, India",
            period: "Dec 2025 - Jul 2026",
            start: "2025-12",
            end: "2026-07",
            bullets: [
                "Cut AI inference cost 58% on large tasks and 65% on small tasks with a 5-module model-routing harness.",
                "Contributed to a 29-microservice Go backend orchestrated with Temporal, integrating 14+ database, SaaS and cloud connectors including PostgreSQL, AWS S3 and Salesforce.",
                "Wrote the discovery-service Go proxy layer with sqlc-compiled queries, multi-tenant routing, SHA256 API-key validation and background polling.",
                "Built Verhoeff and Luhn-mod-36 validators for a zero-trust endpoint agent in Go (Windows and macOS), holding false positives under 1% across 13+ national and financial identifiers.",
                "Shipped a 22-route React and Vite admin dashboard serving 100+ concurrent users.",
            ],
        },
        {
            title: "Summer Research Intern",
            organization: "PGDAV College, University of Delhi",
            location: "Delhi, India",
            period: "May 2024 - Jul 2024",
            start: "2024-05",
            end: "2024-07",
            bullets: [
                "Built a CNN deepfake-detection pipeline at 93.5% accuracy; the work fed a Scopus-indexed IEEE paper.",
            ],
        },
    ],

    education: [
        {
            degree: "B.Tech. (Hons.) in Computer Science Engineering, Data Science",
            institution: "Symbiosis Institute of Technology, Nagpur",
            university: "Symbiosis International (Deemed University)",
            url: "https://www.sitnagpur.siu.edu.in/",
            period: "2022 - 2026",
            note: "Conferred 3 June 2026",
            grade: "CGPA 7.78/10",
        },
        {
            degree: "Higher Secondary (PCM with Computer Science)",
            institution: "Kendriya Vidyalaya, Unnao",
            period: "2022",
            grade: "87.44%",
        },
    ],

    certifications: [
        "Google Cloud Data Engineer",
        "AWS Cloud and Cybersecurity Foundations",
        "ServiceNow Certified System Administrator (CSA)",
        "ServiceNow Certified Application Developer (CAD)",
        "NVIDIA CUDA C",
        "HackerRank SQL (Advanced)",
    ],

    languages: ["English (professional working proficiency)", "Hindi (native)"],

    contact: {
        message: "Let's build something ambitious.",
        email: "bharat3645@gmail.com",
        github: "https://github.com/bharat3645",
        linkedin: "https://www.linkedin.com/in/bharat-singh-parihar/",
        // The résumé PDF is offline until an NDA-safe version exists; CVs go out by email.
        cvRequest: "mailto:bharat3645@gmail.com?subject=CV%20request",
    }
};

export type PortfolioData = typeof portfolioData;
