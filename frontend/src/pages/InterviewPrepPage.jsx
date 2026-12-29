import React, { useState } from 'react';
import {
  HelpCircle,
  Search,
  BookOpen,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Sparkles,
  Award,
  Zap,
  Lightbulb,
} from 'lucide-react';

export const InterviewPrepPage = () => {
  const [activeCategory, setActiveCategory] = useState('Frontend');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIndex, setExpandedIndex] = useState(0);

  const interviewData = {
    Frontend: [
      {
        question: 'How does React Virtual DOM and the Reconciliation algorithm work?',
        difficulty: 'Medium',
        category: 'React Internals',
        answer: `React creates a lightweight in-memory tree representation of the real DOM called the Virtual DOM. When state or props change:
1. React generates a new Virtual DOM tree.
2. The Diffing / Reconciliation algorithm compares the new tree with the previous snapshot (heuristic O(n) algorithm).
3. It computes the minimal set of real DOM operations and batches them efficiently to minimize expensive browser repaints and reflows.`,
        tip: 'Mention React Fiber, batching in React 18, and keys in list rendering to impress the interviewer.',
      },
      {
        question: 'Explain how you optimize Core Web Vitals (LCP, INP, CLS) in a large React SPA.',
        difficulty: 'Hard',
        category: 'Performance',
        answer: `* **Largest Contentful Paint (LCP)**: Preload hero images with fetchpriority="high", utilize CDN caching, lazy-load non-critical routes via React.lazy and code-splitting.
* **Interaction to Next Paint (INP)**: Break long tasks (>50ms) using requestIdleCallback or startTransition, debounce heavy event handlers, offload intensive computations to Web Workers.
* **Cumulative Layout Shift (CLS)**: Always reserve aspect-ratio placeholders for dynamic images and ad containers, avoid injecting DOM elements above existing content without reserved space.`,
        tip: 'Show that you measure CWV using Lighthouse and real-user monitoring (RUM).',
      },
      {
        question: 'What is the difference between useMemo, useCallback, and React.memo?',
        difficulty: 'Easy',
        category: 'React Hooks',
        answer: `* **React.memo**: A Higher-Order Component that skips re-rendering a component if its props have not changed (shallow comparison).
* **useMemo**: Memoizes the calculated return value of an expensive function between renders until dependencies change.
* **useCallback**: Memoizes a callback function definition itself to maintain referential equality across renders when passed down to memoized child components.`,
        tip: 'Explain that over-using memoization adds memory overhead, so use it judiciously when re-renders actually cause noticeable latency.',
      },
    ],
    Backend: [
      {
        question: 'How do you handle scaling and indexing in MongoDB for high-throughput queries?',
        difficulty: 'Hard',
        category: 'Database Architecture',
        answer: `* **Compound & Partial Indexes**: Create compound indexes matching the exact query patterns (Equality, Sort, Range rule - ESR).
* **Connection Pooling**: Configure appropriate pool size in Mongoose to reuse TCP sockets.
* **Horizontal Sharding**: Partition large collections across replica sets using a high-cardinality shard key.
* **Read Preferences**: Route analytical or read-heavy queries to secondary replicas while directing writes to the primary replica.`,
        tip: 'Mention running explain("executionStats") to inspect query plans and verify index usage (IXSCAN vs COLLSCAN).',
      },
      {
        question: 'How does Node.js Event Loop work with Libuv and asynchronous I/O?',
        difficulty: 'Medium',
        category: 'Node.js Core',
        answer: `Node.js runs on a single-threaded JavaScript execution engine powered by Google V8, backed by Libuv which manages a multi-threaded thread pool for non-blocking I/O.
The Event Loop cycles through phases:
1. **Timers**: executes setTimeout and setInterval callbacks.
2. **Pending I/O**: system callbacks (e.g. TCP errors).
3. **Poll**: retrieves new I/O events (fs, network) and executes their callbacks.
4. **Check**: executes setImmediate callbacks.
5. **Close Callbacks**: socket closes.
Microtasks (process.nextTick, Promise.then) execute immediately between phase transitions.`,
        tip: 'Clarify that while JS execution is single-threaded, file system and crypto operations leverage Libuv background worker threads.',
      },
    ],
    SystemDesign: [
      {
        question: 'Design a high-scale Job Board and Real-time Search Engine like Indeed.',
        difficulty: 'Hard',
        category: 'System Design',
        answer: `Key architectural building blocks:
1. **API Gateway & Load Balancer**: NGINX / Envoy handles rate limiting, SSL termination, and routes requests to microservices.
2. **Core Job Service**: Manages job lifecycle (CRUD, employer posts) stored in PostgreSQL or MongoDB.
3. **Search & Inverted Index Cluster**: Elasticsearch / OpenSearch cluster with sharded indices by country/location. Uses BM25 ranking algorithm and geohashing for distance radius searches.
4. **CDC (Change Data Capture)**: Kafka + Debezium streams database updates into the search cluster asynchronously.
5. **Caching Layer**: Redis cluster stores trending jobs, user session tokens, and cached search query results.`,
        tip: 'Draw clear diagrams for the ingest pipeline vs query pipeline and discuss disaster recovery and replication factor.',
      },
    ],
    Behavioral: [
      {
        question: 'Tell me about a time you had a technical disagreement with a teammate or stakeholder.',
        difficulty: 'Medium',
        category: 'STAR Method',
        answer: `Structure your answer using the **STAR Method**:
* **Situation**: Describe the project context and the core architectural disagreement (e.g., choosing between REST vs GraphQL or SQL vs NoSQL).
* **Task**: Explain your responsibility in finding the best technical outcome without stalling the project deadline.
* **Action**: Explain how you proposed objective benchmarks, built a small proof-of-concept (POC), and facilitated a collaborative data-driven decision meeting.
* **Result**: Highlight how the decision led to positive outcomes (e.g. delivered on time, zero production incidents, strong team relationship).`,
        tip: 'Never blame colleagues. Focus on empathy, objective criteria, and delivering business value.',
      },
    ],
  };

  const currentQuestions = interviewData[activeCategory] || [];
  const filtered = currentQuestions.filter(
    (q) =>
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f3f2f1] py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-3xl p-8 md:p-12 text-white shadow-lg mb-8">
          <span className="inline-block bg-white/20 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            Career Advancement
          </span>
          <h1 className="text-3xl md:text-4xl font-black leading-tight">
            Interview Prep & Technical Guide
          </h1>
          <p className="text-sm md:text-base text-purple-100 mt-2 max-w-2xl">
            Master the most common technical, system design, and behavioral questions asked at companies like Stripe, Google, Figma, and Airbnb.
          </p>

          {/* Search Question input */}
          <div className="mt-6 flex bg-white rounded-xl px-4 py-2.5 text-gray-900 shadow-sm max-w-xl">
            <Search className="w-5 h-5 text-gray-400 mr-2 shrink-0 self-center" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search interview questions (e.g. React, MongoDB, System Design)..."
              className="w-full text-sm font-semibold text-gray-900 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 text-xs">
          {[
            { key: 'Frontend', label: 'Frontend & React' },
            { key: 'Backend', label: 'Backend & Databases' },
            { key: 'SystemDesign', label: 'System Design' },
            { key: 'Behavioral', label: 'Behavioral & STAR' },
          ].map((cat) => (
            <button
              key={cat.key}
              onClick={() => {
                setActiveCategory(cat.key);
                setExpandedIndex(0);
              }}
              className={`px-4 py-2 rounded-xl font-bold border transition-all shrink-0 cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-[#2557a7] text-white border-[#2557a7] shadow-sm'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Question List Accordion */}
        <div className="space-y-4">
          {filtered.map((item, idx) => {
            const isOpen = expandedIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden transition-all"
              >
                <div
                  onClick={() => setExpandedIndex(isOpen ? null : idx)}
                  className="p-6 cursor-pointer flex items-start justify-between gap-4 hover:bg-gray-50/60"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-[#2557a7] border border-blue-200">
                        {item.category}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          item.difficulty === 'Easy'
                            ? 'bg-emerald-50 text-emerald-700'
                            : item.difficulty === 'Medium'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {item.difficulty}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900">{item.question}</h3>
                  </div>

                  <button className="p-1 rounded-full text-gray-400">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-gray-100 space-y-4 text-xs text-gray-800 animate-in fade-in">
                    <div>
                      <span className="font-bold text-gray-900 uppercase block mb-1">Recommended Response:</span>
                      <div className="bg-gray-50 p-4 rounded-xl leading-relaxed whitespace-pre-line text-gray-700 font-normal border border-gray-100">
                        {item.answer}
                      </div>
                    </div>

                    {item.tip && (
                      <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2.5 text-amber-900">
                        <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold block">Recruiter Pro-Tip:</span>
                          <span className="text-amber-800">{item.tip}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
