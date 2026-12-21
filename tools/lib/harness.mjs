// Shared by the rule tests. Prints failures only (VERBOSE=1 shows passes too).
export const results = { passed: 0, failed: [] };
export const t = (name, cond) => {
  if (cond) { results.passed++; if (process.env.VERBOSE) console.log('PASS', name); }
  else { results.failed.push(name); console.log('FAIL', name); }
};