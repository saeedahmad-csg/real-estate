# 🏡 Elite Homes

A modern, luxury real estate agency website with an AI-powered property concierge. Elite Homes presents premium property experiences through a responsive interface and lets visitors ask questions about buying, viewings, investment basics, and concierge services.

🔗 **Live Demo:** https://elite-homes1.vercel.app  
💻 **Repository:** https://github.com/saeedahmad-csg/real-estate

---

## ✨ Features

### 🏠 Real Estate Website
- Luxury-focused landing page and responsive layouts
- Featured property showcases and property categories
- Property search and filtering interface
- Agent profiles and customer testimonials
- Market insights and real estate articles
- FAQ section and consultation inquiry experience
- Mobile-friendly navigation and animated interactions

### 🤖 AI Real Estate Chatbot
- Floating chat assistant available across the website
- Powered by the Google Gemini API
- Answers questions about property buying, off-market opportunities, viewings, purchase costs, relocation, rental yields, cryptocurrency payments, and more
- Includes suggested questions to help visitors get started
- Maintains recent conversation context during a chat
- Uses a local FAQ knowledge base to provide relevant context to Gemini
- Keeps the Gemini API key on the server, not in browser code
- Includes input validation and basic API error handling

**How the chatbot works**

1. A visitor sends a message through the chat widget.
2. The widget sends the message and recent chat history to the Next.js `/api/chat` endpoint.
3. The server searches the local FAQ knowledge base using keyword matching.
4. The most relevant FAQ entry is added to the system instructions sent to Gemini.
5. Gemini generates a response, which is returned to the chat widget.

> **Note:** The current knowledge retrieval is a lightweight keyword-matching system. It is not a vector database or embedding-based semantic search system. The chatbot does not connect to live property listings, verify availability, or submit leads to a CRM. Property-specific details must be confirmed by an Elite Homes advisor.

---

## 🧰 Tech Stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| AI | Google Gemini API |
| Server endpoint | Next.js Route Handler |
| Deployment | Vercel |

---

## 🚀 Getting Started

### Prerequisites
- Node.js and npm
- A Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/saeedahmad-csg/real-estate.git
cd real-estate
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a file named `.env.local` in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

Get an API key from [Google AI Studio](https://aistudio.google.com/apikey).

The model can be changed through `GEMINI_MODEL` without editing the API route. The current code defaults to `gemini-3.5-flash-lite` and requests minimal thinking.

**Important:** Never commit your real API key. The repository includes an `.env.example` file as a template. Keep the actual key in `.env.local` locally or configure it as an environment variable in your hosting provider.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

---

## 🔐 Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes | Google Gemini API key used by the server-side chat route |
| `GEMINI_MODEL` | No | Gemini model ID. Defaults to `gemini-3.5-flash-lite` in the current implementation |

For Vercel deployment, add these variables in **Project Settings → Environment Variables**, then redeploy the application.

---

## 📁 Project Structure

```text
real-estate/
├── public/                     # Static assets
├── screenshots/                # Project screenshots
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts    # Server-side Gemini API endpoint
│   │   └── ...                 # App Router pages and layouts
│   ├── components/
│   │   └── floating/
│   │       └── RealEstateChatbot.tsx
│   ├── data/
│   │   └── realEstateKnowledge.ts  # FAQ knowledge base + keyword retrieval
│   └── ...
├── .env.example
├── package.json
└── README.md
```

---

## 📸 Screenshots

### Home & About

| Home | About |
| --- | --- |
| ![](screenshots/01-home.png) | ![](screenshots/02-about.png) |

### Properties & Why Choose Us

| Featured Properties | Why Choose Us |
| --- | --- |
| ![](screenshots/03-properties.png) | ![](screenshots/04-why-us.png) |

### Agents & Testimonials

| Our Agents | Testimonials |
| --- | --- |
| ![](screenshots/05-agents.png) | ![](screenshots/06-testimonials.png) |

### Market Insights & FAQ

| Market Insights | FAQ |
| --- | --- |
| ![](screenshots/07-insights.png) | ![](screenshots/08-faqs.png) |

### Consultation

<p align="center">
  <img src="screenshots/09-consult.png" alt="Consultation page" width="900">
</p>

### Mobile Preview

<p align="center">
  <img src="screenshots/10-mobile preview.png" alt="Mobile website preview" width="300">
</p>

---

## 🛣️ Potential Improvements

- Connect the chatbot to a real property listings database
- Add embedding-based retrieval for more relevant knowledge search
- Capture and qualify buyer and seller inquiries
- Integrate lead delivery with a CRM or email workflow
- Add property detail pages and comparison tools
- Add saved properties and advanced filters
- Add interactive maps and virtual property tours
- Add automated tests and production rate limiting

---

## 👨‍💻 Author

**Saeed Ahmad**

- GitHub: [@saeedahmad-csg](https://github.com/saeedahmad-csg)
- Project repository: [real-estate](https://github.com/saeedahmad-csg/real-estate)

---

## ⭐ Support

If you find this project useful, consider giving the repository a star.
