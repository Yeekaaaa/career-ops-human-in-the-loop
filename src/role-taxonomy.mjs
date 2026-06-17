// Portions adapted from career-ops by Santiago Fernández de Valderrama (MIT).
// See THIRD_PARTY_NOTICES.md for the full licence text.

/**
 * 5-tier role taxonomy for Australian BA / AI-transformation / data-analyst
 * job classification.
 *
 * Tier 1 — Core BA, automation, transformation (highest priority)
 * Tier 2 — Transformation-adjacent (require context keywords in JD)
 * Tier 3 — Data / BI analyst track
 * Tier 4 — AI / automation keyword boosts (JD-level only)
 * Tier 5 — Government / banking / enterprise transformation boosts
 */

export const AI_KEYWORD_BOOSTS = [
  'artificial intelligence', 'generative ai', 'genai', 'microsoft copilot',
  'chatgpt', 'agentic ai', 'hyperautomation', 'intelligent automation',
  'process automation', 'ai adoption', 'ai enablement', 'ai governance',
  'responsible ai', 'copilot', 'llm', 'automation',
];

export const TRANSFORMATION_KEYWORD_BOOSTS = [
  'future of work', 'digital modernisation', 'digital modernization',
  'business modernisation', 'business modernization', 'operating model',
  'target operating model', 'process transformation',
  'service transformation', 'enterprise transformation',
  'technology transformation', 'business readiness', 'business change',
  'change management', 'transformation program', 'digital transformation',
];

const TIER2_CONTEXT_KEYWORDS = [
  'business', 'change', 'transformation', 'process', 'operating model',
  'target operating model', 'service improvement', 'continuous improvement',
  'operational excellence', 'communications', 'enterprise', 'strategy',
  'digital', 'modernisation', 'modernization', 'program',
];

const UNRELATED_ROLE_PATTERNS = [
  { pattern: /\btest analyst\b/i, label: 'unrelated_test_qa' },
  { pattern: /\bqa analyst\b/i, label: 'unrelated_test_qa' },
  { pattern: /\bquality assurance analyst\b/i, label: 'unrelated_test_qa' },
  { pattern: /\bsales (executive|representative|consultant|manager)\b/i, label: 'unrelated_sales' },
  { pattern: /\b(accountant|accounting clerk|tax accountant)\b/i, label: 'unrelated_accounting' },
  { pattern: /\bequity research\b/i, label: 'unrelated_investment_banking' },
  { pattern: /\binvestment banking\b/i, label: 'unrelated_investment_banking' },
  { pattern: /\binfrastructure coverage analyst\b/i, label: 'unrelated_investment_banking' },
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function mkEntry(tier, role, family, opts = {}) {
  return {
    tier,
    role,
    family,
    requiresContext: Boolean(opts.requiresContext),
    contextKeywords: opts.contextKeywords || TIER2_CONTEXT_KEYWORDS,
    pattern: new RegExp(escapeRegex(role), 'i'),
  };
}

export const TIER1_ROLES = [
  mkEntry(1, 'Business Analyst', 'core_ba'),
  mkEntry(1, 'ICT Business Analyst', 'core_ba'),
  mkEntry(1, 'Business Systems Analyst', 'core_ba'),
  mkEntry(1, 'Junior Business Analyst', 'core_ba'),
  mkEntry(1, 'Graduate Business Analyst', 'core_ba'),
  mkEntry(1, 'AI Business Analyst', 'ai_automation_ba'),
  mkEntry(1, 'GenAI Business Analyst', 'ai_automation_ba'),
  mkEntry(1, 'Automation Business Analyst', 'ai_automation_ba'),
  mkEntry(1, 'Digital Transformation Analyst', 'transformation'),
  mkEntry(1, 'Business Transformation Analyst', 'transformation'),
  mkEntry(1, 'Transformation Analyst', 'transformation'),
  mkEntry(1, 'Process Analyst', 'process'),
  mkEntry(1, 'Business Process Analyst', 'process'),
  mkEntry(1, 'Process Improvement Analyst', 'process'),
  mkEntry(1, 'Automation Analyst', 'ai_automation_ba'),
  mkEntry(1, 'Intelligent Automation Analyst', 'ai_automation_ba'),
  mkEntry(1, 'Business Improvement Analyst', 'process'),
  mkEntry(1, 'Project Analyst', 'pmo'),
  mkEntry(1, 'PMO Analyst', 'pmo'),
];

export const TIER2_ROLES = [
  mkEntry(2, 'Digital Analyst', 'transformation_adjacent', { requiresContext: true }),
  mkEntry(2, 'Transformation Coordinator', 'transformation_adjacent', { requiresContext: true }),
  mkEntry(2, 'Business Change Analyst', 'change'),
  mkEntry(2, 'Change Analyst', 'change', { requiresContext: true }),
  mkEntry(2, 'Change and Communications Analyst', 'change', { requiresContext: true }),
  mkEntry(2, 'Operational Excellence Analyst', 'improvement'),
  mkEntry(2, 'Continuous Improvement Analyst', 'improvement'),
  mkEntry(2, 'Service Improvement Analyst', 'improvement'),
  mkEntry(2, 'Operating Model Analyst', 'operating_model'),
  mkEntry(2, 'Target Operating Model Analyst', 'operating_model'),
  mkEntry(2, 'Strategy Analyst', 'strategy', { requiresContext: true }),
  mkEntry(2, 'Enterprise Analyst', 'enterprise', { requiresContext: true }),
];

const TIER3_COMMERCIAL_CONTEXT = /\b(commercial|business|revenue|pricing|market|customer|stakeholder)\b/i;
const TIER3_RISK_CONTEXT = /\b(risk analytics|credit risk|operational risk|compliance|regulatory|data|reporting|business)\b/i;
const TIER3_FINANCE_CONTEXT = /\b(analyst|analysis|reporting|forecast|fp&a|financial planning|business|data|commercial)\b/i;

export const TIER3_ROLES = [
  mkEntry(3, 'Data Analyst', 'data_bi'),
  mkEntry(3, 'Business Intelligence Analyst', 'data_bi'),
  mkEntry(3, 'BI Analyst', 'data_bi'),
  mkEntry(3, 'Reporting Analyst', 'data_bi'),
  mkEntry(3, 'Insights Analyst', 'data_bi'),
  mkEntry(3, 'Commercial Analyst', 'commercial', { requiresContext: true, contextKeywords: ['commercial', 'business', 'revenue', 'pricing', 'market'] }),
  mkEntry(3, 'Performance Analyst', 'commercial'),
  mkEntry(3, 'Operations Analyst', 'commercial'),
  mkEntry(3, 'Customer Analyst', 'commercial'),
  mkEntry(3, 'Risk Analyst', 'risk_finance', { requiresContext: true, contextKeywords: ['risk', 'analytics', 'data', 'reporting', 'compliance', 'business'] }),
  mkEntry(3, 'Finance Analyst', 'risk_finance', { requiresContext: true, contextKeywords: ['analyst', 'analysis', 'reporting', 'forecast', 'financial', 'business', 'data'] }),
  mkEntry(3, 'Graduate Analyst', 'graduate'),
  mkEntry(3, 'Graduate Data Analyst', 'graduate'),
];

export const ALL_ROLES = [...TIER1_ROLES, ...TIER2_ROLES, ...TIER3_ROLES];

function hasContext(text, keywords) {
  const lower = text.toLowerCase();
  return keywords.some((k) => lower.includes(k.toLowerCase()));
}

function tier3ContextOk(entry, text) {
  if (entry.role === 'Commercial Analyst') return TIER3_COMMERCIAL_CONTEXT.test(text);
  if (entry.role === 'Risk Analyst') {
    if (/\b(equity research|investment banking|infrastructure coverage)\b/i.test(text)) return false;
    return TIER3_RISK_CONTEXT.test(text);
  }
  if (entry.role === 'Finance Analyst') {
    if (/\b(accountant|accounting only)\b/i.test(text)) return false;
    return TIER3_FINANCE_CONTEXT.test(text);
  }
  return true;
}

export function assessUnrelatedRole(title, snippet = '') {
  const text = `${title} ${snippet}`;
  for (const { pattern, label } of UNRELATED_ROLE_PATTERNS) {
    if (pattern.test(text)) return { status: 'reject', label };
  }
  return { status: 'ok', label: 'no_unrelated_signal' };
}

export function matchRoleTaxonomy(title, snippet = '') {
  const text = `${title} ${snippet}`;

  if (/\b(senior|lead|principal|manager|director|head of)\b/i.test(title)) {
    return { status: 'none', label: 'no_taxonomy_match' };
  }

  const unrelated = assessUnrelatedRole(title, snippet);
  if (unrelated.status === 'reject') return unrelated;

  const sorted1 = [...TIER1_ROLES].sort((a, b) => b.role.length - a.role.length);
  for (const entry of sorted1) {
    if (entry.pattern.test(title)) {
      return { status: 'match', label: 'tier1_core', tier: 1, family: entry.family, matchedRole: entry.role };
    }
  }

  const sorted2 = [...TIER2_ROLES].sort((a, b) => b.role.length - a.role.length);
  for (const entry of sorted2) {
    if (!entry.pattern.test(title)) continue;
    if (entry.requiresContext && !hasContext(text, entry.contextKeywords)) {
      return { status: 'partial', label: 'tier2_needs_context', tier: 2, matchedRole: entry.role };
    }
    return { status: 'match', label: 'tier2_transformation', tier: 2, family: entry.family, matchedRole: entry.role };
  }

  const sorted3 = [...TIER3_ROLES].sort((a, b) => b.role.length - a.role.length);
  for (const entry of sorted3) {
    if (!entry.pattern.test(title)) continue;
    if (entry.requiresContext && !tier3ContextOk(entry, text)) {
      return { status: 'reject', label: 'tier3_needs_context', tier: 3, matchedRole: entry.role };
    }
    return { status: 'match', label: 'tier3_data_bi', tier: 3, family: entry.family, matchedRole: entry.role };
  }

  return { status: 'none', label: 'no_taxonomy_match' };
}

export function computeKeywordBoosts(title, snippet = '') {
  const text = `${title} ${snippet}`.toLowerCase();
  let aiBoost = 0;
  let transformationBoost = 0;
  const aiHits = [];
  const transformationHits = [];

  for (const kw of AI_KEYWORD_BOOSTS) {
    if (text.includes(kw)) {
      aiHits.push(kw);
      aiBoost += kw.length > 6 ? 2 : 1;
    }
  }
  if (/\bai\b/.test(text) && !/\bwait\b/.test(text)) {
    aiHits.push('ai');
    aiBoost += 1;
  }

  for (const kw of TRANSFORMATION_KEYWORD_BOOSTS) {
    if (text.includes(kw)) {
      transformationHits.push(kw);
      transformationBoost += 1;
    }
  }

  return {
    aiBoost: Math.min(8, aiBoost),
    transformationBoost: Math.min(7, transformationBoost),
    aiHits,
    transformationHits,
  };
}
