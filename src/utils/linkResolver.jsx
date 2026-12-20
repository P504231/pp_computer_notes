import React from 'react';
import { Link } from 'react-router-dom';
import { TOPICS } from '../data/knowledgeRegistry';

const TERM_ENTRIES = [];
TOPICS.forEach((topic) => {
  const candidates = [topic.title, ...(topic.aliases || [])];
  candidates.forEach((term) => {
    if (term && term.length >= 3) {
      TERM_ENTRIES.push({ term, topicId: topic.id, topicTitle: topic.title });
    }
  });
});

TERM_ENTRIES.sort((a, b) => b.term.length - a.term.length);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const COMBINED_REGEX = new RegExp(
  `\\b(${TERM_ENTRIES.map((e) => escapeRegex(e.term)).join('|')})\\b`,
  'gi'
);

const TERM_LOOKUP = new Map();
TERM_ENTRIES.forEach((entry) => {
  const key = entry.term.toLowerCase();
  if (!TERM_LOOKUP.has(key)) {
    TERM_LOOKUP.set(key, entry);
  }
});

// Highlight keyboard shortcuts, port numbers, Excel errors, and file extensions inside plain text chunks
const HIGHLIGHT_REGEX =
  /((?:Ctrl|Shift|Alt|Win)(?:\s*\+\s*(?:Ctrl|Shift|Alt|Win|F\d{1,2}|[A-Za-z0-9=~;+-]|Enter|Space|Tab|Esc|Backspace|Delete))+|Port\s+\d+(?:\/\d+)?|#[A-Z0-9/]+[!?]?|#{5}|IEEE\s+802\.\d+|\.[a-z]{2,5}\b)/g;

function highlightInlineTokens(chunk, keyPrefix) {
  if (!chunk) return null;
  const parts = [];
  let last = 0;
  for (const m of chunk.matchAll(HIGHLIGHT_REGEX)) {
    if (m.index > last) parts.push(chunk.slice(last, m.index));
    parts.push(
      <code key={`${keyPrefix}-hl-${m.index}`} className="key-badge">
        {m[0]}
      </code>
    );
    last = m.index + m[0].length;
  }
  if (last < chunk.length) parts.push(chunk.slice(last));
  return parts;
}

export function renderLinkedText(text, currentTopicId) {
  if (!text) return null;
  const linkedTopicIds = new Set();
  const nodes = [];
  let lastIndex = 0;

  for (const match of text.matchAll(COMBINED_REGEX)) {
    const matchedText = match[0];
    const startIdx = match.index;
    const entry = TERM_LOOKUP.get(matchedText.toLowerCase());

    if (!entry || entry.topicId === currentTopicId || linkedTopicIds.has(entry.topicId)) {
      continue;
    }

    if (startIdx > lastIndex) {
      nodes.push(
        <React.Fragment key={`txt-${lastIndex}`}>
          {highlightInlineTokens(text.slice(lastIndex, startIdx), `t${lastIndex}`)}
        </React.Fragment>
      );
    }

    linkedTopicIds.add(entry.topicId);
    nodes.push(
      <Link
        key={`${entry.topicId}-${startIdx}`}
        to={`/topic/${entry.topicId}`}
        className="concept-link"
        title={`Go to topic: ${entry.topicTitle}`}
      >
        {matchedText}
      </Link>
    );

    lastIndex = startIdx + matchedText.length;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <React.Fragment key={`txt-end-${lastIndex}`}>
        {highlightInlineTokens(text.slice(lastIndex), `end${lastIndex}`)}
      </React.Fragment>
    );
  }

  return nodes;
}
