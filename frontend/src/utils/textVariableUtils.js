const VARIABLE_REGEX = /(?<!\\)\{\{\s*([A-Za-z_][A-Za-z0-9_.-]*)\s*\}\}/g;
const OPEN_BRACE_REGEX = /(?<!\\)\{\{/g;
const CLOSE_BRACE_REGEX = /(?<!\\)\}\}/g;

export const extractTemplateVariables = (text) => {
  if (!text || typeof text !== 'string') return [];

  VARIABLE_REGEX.lastIndex = 0;
  const found = [];
  let match = VARIABLE_REGEX.exec(text);
  while (match) {
    found.push((match[1] || '').trim());
    match = VARIABLE_REGEX.exec(text);
  }

  return found;
};

export const dedupeVariables = (variables) => {
  const seen = new Set();
  const ordered = [];

  variables.forEach((v) => {
    if (!v || seen.has(v)) return;
    seen.add(v);
    ordered.push(v);
  });

  return ordered;
};

export const parseVariables = (text) => {
  return dedupeVariables(extractTemplateVariables(text));
};

export const hasMalformedTemplate = (text) => {
  if (!text || typeof text !== 'string') return false;
  const openCount = (text.match(OPEN_BRACE_REGEX) || []).length;
  const closeCount = (text.match(CLOSE_BRACE_REGEX) || []).length;
  return openCount !== closeCount;
};

