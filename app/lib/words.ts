export const DEV_WORDS = [
  // A
  'ADMIN', 'ALERT', 'ALIGN', 'APPLY', 'ARRAY', 'ASYNC', 'AWAIT', 'AUDIT',
  // B
  'BABEL', 'BATCH', 'BLOB', 'BLOCK', 'BREAK', 'BUILD', 'BYTES',
  // C
  'CACHE', 'CALLS', 'CATCH', 'CHAIN', 'CHECK', 'CLASS', 'CLEAN', 'CLEAR',
  'CLICK', 'CLONE', 'CLOSE', 'CLOUD', 'CODEC', 'COMMIT', 'CONST', 'COUNT',
  'CRASH', 'CRYPT',
  // D
  'DEBUG', 'DELAY', 'DELTA', 'DEPTH', 'DTYPE', 'DRAFT', 'DRIVE',
  // E
  'EMAIL', 'EMBED', 'EMPTY', 'ENTRY', 'ENUM', 'ERROR', 'EVENT', 'EXACT',
  // F
  'FALSE', 'FAULT', 'FETCH', 'FIELD', 'FILES', 'FINAL', 'FIXED', 'FLAGS',
  'FLOAT', 'FOCUS', 'FORCE', 'FORMS', 'FRAME', 'FRONT',
  // G
  'GRAPH', 'GRANT', 'GROUP', 'GUARD', 'GUEST', 'GUIDE',
  // H
  'HACK', 'HASH', 'HEAP', 'HOOKS', 'HOSTS', 'HTTPS',
  // I
  'IMAGE', 'INDEX', 'INBOX', 'INPUT', 'ISSUE', 'ITEMS',
  // J
  'JOINS', 'JUDGE', 'JUMP',
  // K
  'KEYOF', 'KEYS',
  // L
  'LABEL', 'LAYER', 'LIMIT', 'LINKS', 'LINUX', 'LISTS', 'LOADS', 'LOCAL',
  'LOCKS', 'LOGIN', 'LOGIC', 'LOOPS',
  // M
  'MACRO', 'MATCH', 'MERGE', 'MIXIN', 'MODEL', 'MODES', 'MOUNT', 'MOUSE',
  'MUTEX', 'MUTED',
  // N
  'NGINX', 'NODES', 'NONCE', 'NOTES', 'NULL',
  // O
  'OAUTH', 'ORDER', 'OWNER',
  // P
  'PANIC', 'PARAM', 'PARSE', 'PATCH', 'PATHS', 'PAUSE', 'PIXEL', 'PLACE',
  'PLAIN', 'POINT', 'PORTS', 'PRINT', 'PROPS', 'PROXY', 'PUSH',
  // Q
  'QUERY', 'QUEUE', 'QUICK', 'QUIET', 'QUOTA',
  // R
  'RAISE', 'RANGE', 'REACT', 'READS', 'READY', 'REDIS', 'REDUX', 'REGEX',
  'REPLY', 'RESET', 'RETRY', 'ROLES', 'ROUTE', 'RULES',
  // S
  'SCALE', 'SCOPE', 'SCRAP', 'SERVE', 'SETUP', 'SHARE', 'SHELL', 'SHIFT',
  'SHORT', 'SLICE', 'SOLID', 'SOLVE', 'SORTS', 'SOUND', 'SPACE', 'SPAWN',
  'SPLIT', 'STACK', 'STAGE', 'START', 'STATE', 'STATS', 'STEPS', 'STORE',
  'STYLE', 'SUPER', 'SWIFT', 'SYNC',
  // T
  'TABLE', 'TASKS', 'TESTS', 'THEME', 'THROW', 'TIMER', 'TITLE', 'TOKEN',
  'TOOLS', 'TRACE', 'TRACK', 'TRAIT', 'TRANS', 'TRASH', 'TREES', 'TRUST',
  'TRUTH', 'TUPLE', 'TYPES',
  // U
  'UNARY', 'UNION', 'UNITS', 'UNSET', 'USERS', 'UTILS',
  // V
  'VALID', 'VALUE', 'VIDEO', 'VIEWS', 'VNODE', 'VOID',
  // W
  'WATCH', 'WHERE', 'WHILE', 'WIDTH', 'WRITE',
  // X
  'XPATH',
  // Y
  'YIELD',
  // Z
  'ZEROS', 'ZONES',
];

export function getRandomWord(): string {
  return DEV_WORDS[Math.floor(Math.random() * DEV_WORDS.length)];
}

export function isValidWord(word: string): boolean {
  return DEV_WORDS.includes(word.toUpperCase());
}

export function getTodayWord(): string {
  // Use date as seed for consistent daily word
  const today = new Date();
  const daysSinceEpoch = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));
  const index = daysSinceEpoch % DEV_WORDS.length;
  return DEV_WORDS[index];
}
