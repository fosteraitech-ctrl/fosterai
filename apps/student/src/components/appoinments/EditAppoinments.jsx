import React, { useEffect, useMemo, useState } from 'react';
import { Layout, Menu, Typography, Spin, Button, List, Space, Drawer, Flex, Col, Row, Progress, Radio, Divider } from 'antd';
import { Link } from 'react-router-dom';
import { CheckCircleTwoTone, LockOutlined } from '@ant-design/icons';
import { parsePdfUrlToJson } from '../../utils/pdfToJson';
import config from '../../services/apiConfig';
import { useParams } from 'react-router-dom';

const { Sider, Content, Header } = Layout;
const { Title, Text, Paragraph } = Typography;

const CourseReadingPage = () => {
  const [pdfsData, setPdfsData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedKey, setSelectedKey] = useState(null);
  const [selectedName, setSelectedName] = useState('');
  const [selectedUrl, setSelectedUrl] = useState('');
  const [parsed, setParsed] = useState(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const PROGRESS_STORAGE_KEY = 'course_reader_last_pdf_progress';
  const COMPLETED_STORAGE_KEY = 'course_reader_completed_pdf_keys';
  const [completedKeys, setCompletedKeys] = useState([]);
  const PASS_THRESHOLD = 0.7; // 70% required to pass
  const { courseId } = useParams();
  // Quiz states
  const QUIZ_CACHE_PREFIX = 'course_reader_quiz_bank_';
  const QUIZ_RESULT_PREFIX = 'course_reader_quiz_result_';
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [userSelections, setUserSelections] = useState([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const pagesWithLines = useMemo(() => {
    if (!parsed?.pages) return null;
    return parsed.pages.map((page) => {
      const items = (page.items || []).filter((i) => typeof i.text === 'string' && i.text.trim().length > 0);
      if (items.length === 0) return { lines: [], maxFont: 0 };
      const sorted = [...items].sort((a, b) => {
        if (Math.abs(b.y - a.y) > 0.5) return b.y - a.y; // group by y descending (top to bottom visually)
        return a.x - b.x; // then by x ascending
      });
      const lines = [];
      let current = { y: null, parts: [], fontSizes: [], bolds: [], xs: [] };
      const yThreshold = 2; // allowable y delta to consider same line
      for (const it of sorted) {
        const isBold = typeof it.fontName === 'string' && /(bold|semibold|black)/i.test(it.fontName);
        if (current.y === null || Math.abs(it.y - current.y) <= yThreshold) {
          current.y = current.y === null ? it.y : Math.min(current.y, it.y);
          current.parts.push(it.text);
          if (typeof it.fontSize === 'number') current.fontSizes.push(it.fontSize);
          current.bolds.push(isBold ? 1 : 0);
          current.xs.push(typeof it.x === 'number' ? it.x : 0);
        } else {
          const text = current.parts.join(' ').replace(/\s+/g, ' ').trim();
          const avgFont = current.fontSizes.length ? current.fontSizes.reduce((a, b) => a + b, 0) / current.fontSizes.length : 0;
          const boldRatio = current.bolds.length ? current.bolds.reduce((a, b) => a + b, 0) / current.bolds.length : 0;
          const avgX = current.xs.length ? current.xs.reduce((a, b) => a + b, 0) / current.xs.length : 0;
          lines.push({ y: current.y, text, avgFont, boldRatio, avgX });
          current = { y: it.y, parts: [it.text], fontSizes: typeof it.fontSize === 'number' ? [it.fontSize] : [], bolds: [isBold ? 1 : 0], xs: [typeof it.x === 'number' ? it.x : 0] };
        }
      }
      if (current.parts.length) {
        const text = current.parts.join(' ').replace(/\s+/g, ' ').trim();
        const avgFont = current.fontSizes.length ? current.fontSizes.reduce((a, b) => a + b, 0) / current.fontSizes.length : 0;
        const boldRatio = current.bolds.length ? current.bolds.reduce((a, b) => a + b, 0) / current.bolds.length : 0;
        const avgX = current.xs.length ? current.xs.reduce((a, b) => a + b, 0) / current.xs.length : 0;
        lines.push({ y: current.y, text, avgFont, boldRatio, avgX });
      }
      const maxFont = lines.reduce((m, l) => Math.max(m, l.avgFont || 0), 0);
      const minFont = lines.reduce((m, l) => {
        const f = l.avgFont || 0;
        if (m === 0) return f;
        return f > 0 ? Math.min(m, f) : m;
      }, 0);
      return { lines, maxFont, minFont };
    });
  }, [parsed]);

  // Identify the first header-like line across the entire PDF
  const firstHeaderLocator = useMemo(() => {
    if (!pagesWithLines || pagesWithLines.length === 0) return null;
    for (let p = 0; p < pagesWithLines.length; p += 1) {
      const pageMeta = pagesWithLines[p];
      if (!pageMeta || !Array.isArray(pageMeta.lines)) continue;
      for (let i = 0; i < pageMeta.lines.length; i += 1) {
        const line = pageMeta.lines[i];
        if (!line || !line.text) continue;
        const isHeaderByFont = line.avgFont && pageMeta?.maxFont && (line.avgFont >= (pageMeta.maxFont - 0.1));
        const isHeaderByBold = (line.boldRatio || 0) > 0.6;
        if (isHeaderByFont || isHeaderByBold) {
          return { pageIndex: p, lineIndex: i };
        }
      }
    }
    return null;
  }, [pagesWithLines]);

  const pageWrapperStyle = {
    // display: 'flex',
    // justifyContent: 'center',
    // padding: '24px 0',
    // background: '#f5f5f5',
  };

  const pageStyle = {
    // width: 794, // ~A4 width at 96dpi
    // minHeight: 1123, // ~A4 height at 96dpi
    // background: '#fff',
    // boxShadow: '0 2px 6px rgba(0,0,0,0.12), 0 12px 28px rgba(0,0,0,0.12)',
    // borderRadius: 2,
    // padding: '48px 64px',
    // color: '#111',
    // fontFamily: 'Times New Roman, Times, serif',
    // lineHeight: 1.45,
  };

  const accent = '#0062FF';
  const headerColor = '#0f172a';

  useEffect(() => {
    if (!courseId) {
      setError(new Error('No course ID provided'));
      return;
    }

    const fetchPdfs = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`http://localhost:8081/api/courses/${courseId}`);
        if (!res.ok) throw new Error('Failed to load course');
        const course = await res.json(); // Single course object, not array

        // Handle nested course data structure
        const courseData = course.course || course; // Handle both nested and direct structures


        // Extract PDFs from the single course's course_syllabus array
        const allPdfs = [];
        if (courseData && courseData.course_syllabus && Array.isArray(courseData.course_syllabus)) {
          courseData.course_syllabus.forEach((syllabusPath) => {

            try {
              // Extract filename from path and decode URL encoding
              const rawFileName = syllabusPath.split('/').pop();
              const fileName = decodeURIComponent(rawFileName)
                .replace(/%20/g, ' ') // Replace %20 with spaces
                .replace(/_/g, ' ') // Replace underscores with spaces
                .replace(/\s+/g, ' ') // Replace multiple spaces with single space
                .trim(); // Remove leading/trailing spaces

              const pdfObj = {
                name: fileName,
                url: `http://localhost:8081${syllabusPath}`,
                courseName: courseData.course_name,
                courseId: courseData.course_ID || courseData._id
              };

              allPdfs.push(pdfObj);
            } catch (decodeError) {
              console.error('Error processing syllabus path:', syllabusPath, decodeError);
              // Fallback - use raw filename if decoding fails
              const fileName = syllabusPath.split('/').pop().replace(/_/g, ' ');
              const pdfObj = {
                name: fileName,
                url: `http://localhost:8081${syllabusPath}`,
                courseName: courseData.course_name,
                courseId: courseData.course_ID || courseData._id
              };
              allPdfs.push(pdfObj);
            }
          });
        }
        setPdfsData(allPdfs);
      } catch (e) {
        setError(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPdfs();
  }, [courseId]); // Add courseId as dependency

  const list = Array.isArray(pdfsData) ? pdfsData : (pdfsData ? Object.values(pdfsData) : []);

  const normalizedList = useMemo(() => {
    const result = list.map((item, idx) => {
      const name = typeof item === 'string'
        ? item
        : (item.name || item.assign_pdf || item.filename || item.fileName || item.title || item.url || item.path || `PDF ${idx + 1}`);
      const url = (typeof item === 'object' && item?.url)
        ? item.url
        : null;
      return {
        key: `pdf-${idx}`,
        name: String(name),
        url,
        // courseName: item.courseName || 'Unknown Course',
        courseId: item.courseId
      };
    });
    return result;
  }, [list]);

  const completedSet = useMemo(() => new Set(completedKeys), [completedKeys]);

  // Determine which index is currently unlocked: contiguous completed from start unlocks the next
  const unlockedIndex = useMemo(() => {
    let idx = 0;
    for (; idx < normalizedList.length; idx += 1) {
      const key = normalizedList[idx]?.key;
      if (!key || !completedSet.has(key)) break;
    }
    return idx; // user can access indices <= unlockedIndex
  }, [normalizedList, completedSet]);

  const pdfMenuGroup = {
    type: 'group',
    key: 'group-pdfs',
    children: isLoading
      ? [{ key: 'pdf-loading', label: <span>Loading...</span>, disabled: true }]
      : error
        ? [{ key: 'pdf-error', label: <span style={{ color: '#f5222d' }}>Failed to load</span>, disabled: true }]
        : normalizedList.map((i, idx) => ({
          key: i.key,
          label: (
            <div className="flex flex-col">
              <div className="flex flex-row items-center gap-2">
                {completedSet.has(i.key) ? (
                  <CheckCircleTwoTone twoToneColor="#52c41a" />
                ) : idx > unlockedIndex ? (
                  <LockOutlined style={{ color: '#94a3b8' }} />
                ) : null}
                <span>{i.name.replace('.pdf', '')}</span>
              </div>
              {i.courseName && (
                <span className="text-xs text-gray-500 ml-6">{i.courseName}</span>
              )}
            </div>

          ),
          disabled: idx > unlockedIndex,
        })),
  };

  const items = [pdfMenuGroup];

  const selectPdf = async (pdfItem, preferredPageIndex = 0) => {
    if (!pdfItem) return;
    // Enforce lock: if requested item is locked, redirect to the currently unlocked one
    const idx = normalizedList.findIndex((i) => i.key === pdfItem.key);
    if (idx >= 0 && idx > unlockedIndex) {
      const fallback = normalizedList[unlockedIndex] || normalizedList[0];
      if (fallback) pdfItem = fallback;
    }
    setSelectedKey(pdfItem.key);
    setSelectedName(pdfItem.name);
    setSelectedUrl(pdfItem.url);
    setIsParsing(true);
    setParseError(null);
    setParsed(null);
    // reset quiz state on selection
    setQuizQuestions([]);
    setQuizIndex(0);
    setSelectedOptionIndex(null);
    setQuizSubmitted(false);
    setQuizError(null);
    setQuizLoading(false);
    try {
      const json = await parsePdfUrlToJson(pdfItem.url);
      setParsed(json);
      const clamped = Math.max(0, Math.min((json?.pageCount ?? 1) - 1, preferredPageIndex));
      setPageIndex(clamped);
    } catch (e) {
      setParseError(e);
    } finally {
      setIsParsing(false);
    }
  };

  // Auto-select last viewed PDF and page from storage, or first PDF by default
  useEffect(() => {
    if (!normalizedList || normalizedList.length === 0) return;
    if (selectedKey) return; // already selected
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : null;
      const fallback = normalizedList[Math.min(unlockedIndex, normalizedList.length - 1)] || normalizedList[0];
      let found = saved ? (normalizedList.find(i => i.key === saved.key) || fallback) : fallback;
      const savedIdx = found ? normalizedList.findIndex((i) => i.key === found.key) : -1;
      if (savedIdx > unlockedIndex) {
        found = fallback;
      }
      const preferredPageIndex = saved && found && saved.key === (saved.key) ? Number(saved.pageIndex) || 0 : 0;
      selectPdf(found, preferredPageIndex);
    } catch {
      // on any parse error just fallback to unlocked
      const fallback = normalizedList[Math.min(unlockedIndex, normalizedList.length - 1)] || normalizedList[0];
      selectPdf(fallback, 0);
    }
  }, [normalizedList, unlockedIndex]);

  // Persist progress whenever selection or page changes
  useEffect(() => {
    if (!selectedKey) return;
    try {
      const data = { key: selectedKey, name: selectedName, url: selectedUrl, pageIndex };
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }, [selectedKey, selectedName, selectedUrl, pageIndex]);

  // Load completed PDF keys from storage on first list load
  useEffect(() => {
    if (!normalizedList || normalizedList.length === 0) return;
    try {
      const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : [];
      if (Array.isArray(saved)) {
        // keep only keys that still exist in the current list
        const valid = saved.filter((k) => normalizedList.some((i) => i.key === k));
        setCompletedKeys(valid);
      }
    } catch {
      // ignore parse errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedList.length]);

  // Mark a PDF completed ONLY when last page reached AND quiz submitted with >= PASS_THRESHOLD
  useEffect(() => {
    if (!parsed || !selectedKey) return;
    const lastPageIndex = Math.max(0, (parsed?.pageCount || 1) - 1);
    const hasReadToEnd = pageIndex === lastPageIndex;
    let hasSubmittedQuiz = false;
    let passed = false;
    // Check current session submission state
    if (quizSubmitted) {
      hasSubmittedQuiz = true;
      if (quizQuestions.length > 0) {
        const ratio = quizScore / quizQuestions.length;
        passed = ratio >= PASS_THRESHOLD;
      }
    }
    // Or prior stored result
    try {
      const resultKey = `${QUIZ_RESULT_PREFIX}${selectedKey}`;
      const raw = localStorage.getItem(resultKey);
      if (raw) {
        hasSubmittedQuiz = true;
        try {
          const r = JSON.parse(raw);
          if (Number.isFinite(r?.score) && Number.isFinite(r?.total) && r.total > 0) {
            passed = (r.score / r.total) >= PASS_THRESHOLD || passed;
          }
        } catch {
          // ignore parse errors
        }
      }
    } catch {
      // ignore
    }
    if (hasReadToEnd && hasSubmittedQuiz && passed && !completedSet.has(selectedKey)) {
      setCompletedKeys((prev) => {
        const next = prev.includes(selectedKey) ? prev : [...prev, selectedKey];
        try {
          localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
    }
  }, [pageIndex, parsed, selectedKey, completedSet, quizSubmitted, quizScore, quizQuestions.length]);

  // Overall gamified progress across PDFs (e.g., 0/2 -> 100%)
  const overallPercent = useMemo(() => {
    const total = normalizedList.length || 0;
    if (total === 0) return 0;
    const done = completedSet.size;
    return Math.round((done / total) * 100);
  }, [normalizedList.length, completedSet]);

  // Helpers for AI/fallback quiz generation
  const seededRandom = (seedString) => {
    let seed = 1779033703 ^ seedString.length;
    for (let i = 0; i < seedString.length; i += 1) {
      seed = Math.imul(seed ^ seedString.charCodeAt(i), 3432918353);
      seed = (seed << 13) | (seed >>> 19);
    }
    return function next() {
      seed = Math.imul(seed ^ (seed >>> 16), 2246822507);
      seed = Math.imul(seed ^ (seed >>> 13), 3266489909);
      const t = (seed ^= seed >>> 16) >>> 0;
      return (t / 4294967296);
    };
  };

  const tokenizeWords = (text) => {
    return (text || '')
      .split(/[^A-Za-z]+/)
      .map((w) => w.trim())
      .filter((w) => w.length > 0);
  };

  const stopwords = new Set([
    'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'your', 'have', 'will', 'about', 'there', 'their', 'they', 'them', 'you', 'are', 'was', 'were', 'been', 'can', 'could', 'should', 'would', 'shall', 'may', 'might', 'must', 'not', 'but', 'all', 'any', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'too', 'very', 'of', 'in', 'on', 'at', 'to', 'by', 'as', 'is', 'it', 'or', 'an', 'a'
  ]);

  const buildHeuristicQuiz = (pdfKey, textLines, numQuestions = 5) => {
    const rng = seededRandom(pdfKey);
    const longLines = textLines.filter((t) => t && t.length >= 60);
    const fallbackLines = textLines.filter((t) => t && t.length >= 30);
    const questions = [];
    const poolWords = [];
    for (const ln of textLines) {
      const words = tokenizeWords(ln).filter((w) => w.length >= 4 && !stopwords.has(w.toLowerCase()));
      for (const w of words) poolWords.push(w);
      if (poolWords.length > 500) break;
    }
    const pickRandom = (arr) => arr[Math.floor(rng() * arr.length)];
    const uniqueSample = (arr, n, excludeLower = new Set()) => {
      const selected = [];
      const used = new Set();
      while (selected.length < n && used.size < arr.length) {
        const item = pickRandom(arr);
        const low = item.toLowerCase();
        if (!used.has(low) && !excludeLower.has(low)) {
          selected.push(item);
          used.add(low);
        }
      }
      return selected;
    };
    for (let q = 0; q < numQuestions; q += 1) {
      const baseLine = (longLines.length > 0 ? pickRandom(longLines) : pickRandom(fallbackLines)) || 'Learning objectives and key concepts are presented in this document.';
      const candidateWords = tokenizeWords(baseLine).filter((w) => w.length >= 5 && !stopwords.has(w.toLowerCase()));
      const answerWord = candidateWords.length ? pickRandom(candidateWords) : 'concepts';
      const answerLower = answerWord.toLowerCase();
      const distractorPool = poolWords.filter((w) => Math.abs(w.length - answerWord.length) <= 3 && w.toLowerCase() !== answerLower);
      const distractors = uniqueSample(distractorPool.length ? distractorPool : poolWords, 3, new Set([answerLower]));
      while (distractors.length < 3) distractors.push(pickRandom(['knowledge', 'methods', 'systems', 'practice', 'process']));
      const blanked = (() => {
        const idx = baseLine.toLowerCase().indexOf(answerLower);
        if (idx >= 0) {
          return baseLine.slice(0, idx) + '____' + baseLine.slice(idx + answerWord.length);
        }
        return baseLine.replace(answerWord, '____');
      })();
      const options = [answerWord, ...distractors];
      // shuffle options deterministically with rng
      for (let i = options.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = options[i]; options[i] = options[j]; options[j] = tmp;
      }
      const correctIndex = options.findIndex((o) => o === answerWord);
      questions.push({
        id: `${pdfKey}-q${q + 1}`,
        type: 'mcq-blank',
        question: `Complete the sentence: ${blanked}`,
        options,
        correctIndex: correctIndex >= 0 ? correctIndex : 0,
      });
    }
    return questions;
  };

  const extractTextLinesFromParsed = (json) => {
    if (!json?.pages) return [];
    const lines = [];
    for (const page of json.pages) {
      const items = (page.items || []).filter((i) => typeof i.text === 'string' && i.text.trim().length > 0);
      const sorted = [...items].sort((a, b) => {
        if (Math.abs(b.y - a.y) > 0.5) return b.y - a.y;
        return a.x - b.x;
      });
      let current = { y: null, parts: [] };
      const yThreshold = 2;
      for (const it of sorted) {
        if (current.y === null || Math.abs(it.y - current.y) <= yThreshold) {
          current.y = current.y === null ? it.y : Math.min(current.y, it.y);
          current.parts.push(it.text);
        } else {
          const text = current.parts.join(' ').replace(/\s+/g, ' ').trim();
          if (text) lines.push(text);
          current = { y: it.y, parts: [it.text] };
        }
      }
      if (current.parts.length) {
        const text = current.parts.join(' ').replace(/\s+/g, ' ').trim();
        if (text) lines.push(text);
      }
    }
    // de-duplicate lines
    const seen = new Set();
    const deduped = [];
    for (const ln of lines) {
      const key = ln.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      deduped.push(ln);
    }
    return deduped.slice(0, 600);
  };

  const tryGenerateQuizWithAI = async (pdfKey, textLines, count = 5) => {
    try {
      const sample = textLines.join('\n').slice(0, 5000);
      const res = await fetch(`${config.apiBaseUrl}/ai/generate-quiz`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: sample, numQuestions: count, format: 'mcq' }),
      });
      if (!res.ok) throw new Error('AI endpoint unavailable');
      const data = await res.json();
      const qs = Array.isArray(data?.questions) ? data.questions : [];
      const normalized = qs.map((q, idx) => ({
        id: `${pdfKey}-ai-q${idx + 1}`,
        type: 'mcq-ai',
        question: String(q.question || q.prompt || `Question ${idx + 1}`),
        options: Array.isArray(q.options) ? q.options.map(String) : [],
        correctIndex: Number.isInteger(q.correctIndex) ? q.correctIndex : 0,
      })).filter((q) => q.options.length >= 2);
      if (normalized.length === 0) throw new Error('AI returned no questions');
      return normalized.slice(0, count);
    } catch (e) {
      throw e;
    }
  };

  const ensureQuizForCurrentPdf = async () => {
    if (!selectedKey || !parsed) return;
    const cacheKey = `${QUIZ_CACHE_PREFIX}${selectedKey}`;
    try {
      const cachedRaw = localStorage.getItem(cacheKey);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (Array.isArray(cached) && cached.length > 0) {
          setQuizQuestions(cached);
          return;
        }
      }
    } catch {
      // ignore parse errors and regenerate
    }
    setQuizLoading(true);
    setQuizError(null);
    try {
      const lines = extractTextLinesFromParsed(parsed);
      let questions = [];
      // Try AI backend first; fallback to heuristic
      try {
        questions = await tryGenerateQuizWithAI(selectedKey, lines, 5);
      } catch {
        questions = buildHeuristicQuiz(selectedKey, lines, 5);
      }
      setQuizQuestions(questions);
      try {
        localStorage.setItem(cacheKey, JSON.stringify(questions));
      } catch {
        // ignore storage errors
      }
    } catch (e) {
      setQuizError(e);
    } finally {
      setQuizLoading(false);
    }
  };

  // Build quiz whenever a new PDF is parsed
  useEffect(() => {
    if (!parsed || !selectedKey) return;
    ensureQuizForCurrentPdf();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parsed, selectedKey]);

  const submitQuiz = () => {
    const total = quizQuestions.length;
    let score = 0;
    for (let i = 0; i < total; i += 1) {
      if (userSelections[i] === quizQuestions[i].correctIndex) score += 1;
    }
    setQuizScore(score);
    setQuizSubmitted(true);
    // persist result
    const resultKey = `${QUIZ_RESULT_PREFIX}${selectedKey}`;
    try {
      localStorage.setItem(resultKey, JSON.stringify({ score, total, at: Date.now(), selections: userSelections }));
    } catch {
      // ignore storage errors
    }
    // Also try to mark complete if user has read to the end and passed threshold
    if (parsed && selectedKey) {
      const lastPageIndex = Math.max(0, (parsed?.pageCount || 1) - 1);
      const hasReadToEnd = pageIndex === lastPageIndex;
      const passed = total > 0 ? (score / total) >= PASS_THRESHOLD : false;
      if (hasReadToEnd && passed && !completedSet.has(selectedKey)) {
        setCompletedKeys((prev) => {
          const next = prev.includes(selectedKey) ? prev : [...prev, selectedKey];
          try {
            localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
          } catch {
            // ignore storage errors
          }
          return next;
        });
      }
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Drawer placement="left" closable={false} onClose={() => setOpen(false)} open={open} width={300}>
        <div style={{ padding: 0 }}>
          <Title level={4}>Course Learning</Title>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Progress percent={overallPercent} status="active" style={{ flex: 1 }} />
          </div>
          <Text type="secondary">Completed: {completedSet.size} / {normalizedList.length || 0}</Text>
        </div>
        <Sider style={{ background: '#fff' }}>
          <div style={{ padding: 1 }}>
            <Title level={4} style={{ marginBottom: 0 }}>Course Materials</Title>
          </div>
          <Menu
            mode="inline"
            items={items}
            selectedKeys={selectedKey ? [selectedKey] : []}
            onClick={async (info) => {
              const found = normalizedList.find((i) => i.key === info.key);
              if (!found) return;
              await selectPdf(found, 0);
            }}
          />
        </Sider>
      </Drawer>
      <Layout>
        <Flex vertical gap="middle">
          <Header style={{ backgroundColor: '#0062FF', color: '#fff', padding: '0 2rem' }}>
            <Row justify="space-between">
              <Col><Button onClick={() => setOpen(true)}>Menu</Button></Col>
              <Col style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Button onClick={() => setQuizOpen(true)} disabled={!selectedKey || isParsing} type="default">Quiz</Button>
                <Link to="/courseslist" style={{ color: '#fff' }}>EXIT COURSE</Link>
              </Col>
            </Row>
          </Header>
          <Content style={{ padding: 24 }}>
            {isLoading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Spin size="small" /> <Text>Loading PDFs…</Text>
              </div>
            )}
            {!isLoading && error && (
              <Text type="danger">Failed to load PDFs: {error?.message || 'Unknown error'}</Text>
            )}
            {!isLoading && !error && list.length === 0 && (
              <Text type="secondary">No PDFs found.</Text>
            )}
            {!isLoading && !error && list.length > 0 && (
              <div>
                {!selectedKey && (
                  <Title level={5} style={{ marginTop: 0 }}>Select a PDF from the sidebar</Title>
                )}
                {selectedKey && (
                  <div>
                    {isParsing && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Spin size="small" /> <Text>Parsing PDF…</Text>
                      </div>
                    )}
                    {!isParsing && parseError && (
                      <Text type="danger">Failed to parse PDF: {parseError?.message || 'Unknown parsing error'}</Text>
                    )}
                    {!isParsing && parsed && (
                      <div>
                        <div style={pageWrapperStyle}>
                          <div style={pageStyle}>
                            {(pagesWithLines?.[pageIndex]?.lines || []).map((line, idx) => {
                              const pageMeta = pagesWithLines?.[pageIndex];
                              const isHeaderByFont = line.avgFont && pageMeta?.maxFont && (line.avgFont >= (pageMeta.maxFont - 0.1));
                              const isHeaderByBold = (line.boldRatio || 0) > 0.6;
                              // Only treat the very first detected header in the entire PDF as the heading
                              const isHeaderCandidate = isHeaderByFont || isHeaderByBold;
                              const isHeader = !!firstHeaderLocator &&
                                firstHeaderLocator.pageIndex === pageIndex &&
                                firstHeaderLocator.lineIndex === idx &&
                                isHeaderCandidate;
                              const bulletMatch = /^([\u2022•\-\*]|\d+\.)\s+/.exec(line.text);
                              const content = bulletMatch ? line.text.replace(/^([\u2022•\-\*]|\d+\.)\s+/, '') : line.text;
                              // Map PDF avgFont to a visual px size range
                              const minF = pageMeta?.minFont || 0;
                              const maxF = pageMeta?.maxFont || 0;
                              const spread = Math.max(1, maxF - minF);
                              const norm = Math.max(0, (line.avgFont || minF) - minF) / spread;
                              const basePx = 20; // base font size
                              const rangePx = 10; // how much to vary
                              const fontSizePx = Math.round(basePx + norm * rangePx + (isHeader ? 4 : 0));
                              if (isHeader) {
                                const centerThis = idx === 0; // center the top-most header
                                return (
                                  <div key={idx} style={{ marginTop: idx === 0 ? 0 : 14, marginBottom: 10 }}>
                                    <div style={{
                                      color: headerColor,
                                      fontWeight: 800,
                                      fontSize: fontSizePx,
                                      textAlign: centerThis ? 'center' : 'left',
                                      borderBottom: '2px solid ' + accent,
                                      paddingBottom: 6,
                                    }}>
                                      {content}
                                    </div>
                                  </div>
                                );
                              }
                              if (bulletMatch) {
                                return (
                                  <div key={idx} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 8, paddingLeft: 6 }}>
                                    <div style={{ width: 6, height: 6, borderRadius: '50%', marginTop: 8 }} />
                                    <Paragraph style={{ marginBottom: 0, fontSize: fontSizePx }}>{content}</Paragraph>
                                  </div>
                                );
                              }
                              // regular paragraph
                              // indent first paragraph slightly if it's near the left edge
                              const indent = (line.avgX || 0) < 60 ? 20 : 0;
                              return (
                                <Paragraph key={idx} style={{ marginBottom: 10, textIndent: indent, fontSize: fontSizePx }}>
                                  {content}
                                </Paragraph>
                              );
                            })}
                            <Space style={{ marginBottom: 8, alignItems: 'center' }}>
                              <Button size="small" onClick={() => setPageIndex((p) => Math.max(0, p - 1))} disabled={pageIndex === 0}>Prev</Button>
                              <Text>Page {pageIndex + 1} / {parsed.pageCount}</Text>
                              <Button size="small" onClick={() => setPageIndex((p) => Math.min(parsed.pageCount - 1, p + 1))} disabled={pageIndex >= parsed.pageCount - 1}>Next</Button>
                            </Space>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </Content>
        </Flex>
      </Layout>
      {/* Quiz Drawer */}
      <Drawer
        title={selectedName ? `Quiz • ${selectedName.replace('.pdf', '')}` : 'Quiz'}
        placement="right"
        width={480}
        onClose={() => setQuizOpen(false)}
        open={quizOpen}
      >
        {quizLoading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Spin size="small" /> <Text>Generating questions…</Text>
          </div>
        )}
        {!quizLoading && quizError && (
          <Text type="danger">Failed to generate quiz: {quizError?.message || 'Unknown error'}</Text>
        )}
        {!quizLoading && !quizError && quizQuestions.length === 0 && (
          <Text type="secondary">No questions yet. Open a PDF and try again.</Text>
        )}
        {!quizLoading && !quizError && quizQuestions.length > 0 && (
          <div>
            <div style={{ marginBottom: 12 }}>
              <Text>Question {quizIndex + 1} of {quizQuestions.length}</Text>
              <Divider style={{ margin: '8px 0' }} />
              <Title level={5} style={{ marginTop: 0 }}>{quizQuestions[quizIndex].question}</Title>
            </div>
            <Radio.Group
              onChange={(e) => {
                setSelectedOptionIndex(e.target.value);
              }}
              value={userSelections[quizIndex] ?? selectedOptionIndex}
              style={{ display: 'block' }}
            >
              {quizQuestions[quizIndex].options.map((opt, idx) => (
                <Radio key={idx} value={idx} style={{ display: 'block', margin: '8px 0' }}>{opt}</Radio>
              ))}
            </Radio.Group>
            {!quizSubmitted && (
              <Space style={{ marginTop: 16 }}>
                <Button
                  onClick={() => {
                    const nextSelections = [...userSelections];
                    nextSelections[quizIndex] = selectedOptionIndex;
                    setUserSelections(nextSelections);
                    setSelectedOptionIndex(null);
                    if (quizIndex < quizQuestions.length - 1) setQuizIndex(quizIndex + 1);
                  }}
                  disabled={selectedOptionIndex === null}
                  type="primary"
                >
                  {quizIndex < quizQuestions.length - 1 ? 'Save & Next' : 'Save'}
                </Button>
                <Button
                  onClick={() => {
                    // allow navigate back
                    if (quizIndex > 0) {
                      setQuizIndex(quizIndex - 1);
                      setSelectedOptionIndex(userSelections[quizIndex - 1] ?? null);
                    }
                  }}
                  disabled={quizIndex === 0}
                >
                  Back
                </Button>
                <Button
                  onClick={() => submitQuiz()}
                  disabled={userSelections.filter((x) => Number.isInteger(x)).length !== quizQuestions.length}
                >
                  Submit Quiz
                </Button>
              </Space>
            )}
            {quizSubmitted && (
              <div style={{ marginTop: 16 }}>
                <Title level={5} style={{ marginTop: 0 }}>Results</Title>
                <Text strong>Score: {quizScore} / {quizQuestions.length}</Text>
                <List
                  style={{ marginTop: 12 }}
                  size="small"
                  bordered
                  dataSource={quizQuestions.map((q, i) => ({
                    idx: i,
                    q,
                    correct: q.options[q.correctIndex],
                    selected: Number.isInteger(userSelections[i]) ? q.options[userSelections[i]] : '—',
                    isCorrect: Number.isInteger(userSelections[i]) && userSelections[i] === q.correctIndex,
                  }))}
                  renderItem={(item) => (
                    <List.Item>
                      <div>
                        <div style={{ marginBottom: 4 }}>
                          <Text>Q{item.idx + 1}. {item.q.question}</Text>
                        </div>
                        <div>
                          <Text type={item.isCorrect ? 'success' : 'danger'}>
                            Your answer: {item.selected}
                          </Text>
                        </div>
                        {!item.isCorrect && (
                          <div>
                            <Text type="secondary">Correct: {item.correct}</Text>
                          </div>
                        )}
                      </div>
                    </List.Item>
                  )}
                />
              </div>
            )}
          </div>
        )}
      </Drawer>
    </Layout>
  );
};

export default CourseReadingPage;