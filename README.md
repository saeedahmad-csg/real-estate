# 🏡 Elite Homes

A modern, luxury real estate agency website with an AI-powered property concierge. Elite Homes presents premium property experiences through a responsive interface and lets visitors ask questions about buying, viewings, investment basics, and concierge services.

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
2. The Next.js `/api/chat` route validates the JSON body, message length, history shape, request origin, and content type.
3. Property-search requests are parsed and filtered against the local structured property dataset. Search results are formatted deterministically by the server, so Gemini cannot omit or invent listings in a basic search response.
4. For conversational questions, the server retrieves a relevant FAQ entry using a conservative local keyword scorer and sends the retrieved context plus relevant property facts to Gemini.
5. Gemini generates the conversational response. The API applies a timeout, handles provider errors, and returns safe user-facing error messages.

> **Data limitation:** The FAQ retrieval is lightweight lexical matching, not vector/embedding-based semantic search. Property listings are local sample data, not a live inventory feed. Availability and exact street addresses are not present in the dataset. The chatbot does not currently submit leads to a CRM.

### API safeguards

- Gemini credentials are read only on the server and sent in the provider request header, never returned to the browser.
- Request bodies are capped at 16 KB and messages at 1,000 characters.
- The chat endpoint applies a 20-request / 10-minute best-effort in-memory rate limit per detected client IP.
- Gemini requests have a 20-second timeout and provider errors are mapped to safe HTTP responses.
- Browser-supplied conversation history is shape-checked and length-limited; it is treated as untrusted context.
- The site sends baseline browser security headers, including clickjacking and MIME-sniffing protections.

> **Production rate-limit note:** The in-memory limiter is per server instance and can reset or vary across serverless instances. For enforceable production-wide abuse protection, configure a shared rate-limit store (such as Redis/Upstash) or Vercel Firewall rules.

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
| `npm run lint` | Run ESLint |\n| `npm run typecheck` | Run TypeScript checks without emitting files |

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
- Add a shared, persistent production rate limiter (Redis/Upstash or Vercel Firewall)\n- Add automated unit and end-to-end tests

---

## 👨‍💻 Author

**Saeed Ahmad**

- GitHub: [@saeedahmad-csg](https://github.com/saeedahmad-csg)
- Project repository: [real-estate](https://github.com/saeedahmad-csg/real-estate)

---

## ⭐ Support

If you find this project useful, consider giving the repository a star.
