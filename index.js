/**
 * ai-agent-scanner - DEMAND VALIDATION RELEASE
 * This is NOT a functional scanner yet.
 * Main export for programmatic use (placeholder).
 */

module.exports = {
  name: 'ai-agent-scanner',
  version: require('./package.json').version,
  description: 'Unified security scanner for AI agents - DEMAND VALIDATION RELEASE',
  scan: async (path) => {
    console.log('DEMAND VALIDATION MODE - no analysis performed');
    return { status: 'demand-validation', path };
  },
  init: async (path) => {
    console.log('NOT IMPLEMENTED - demand validation release only');
    return { status: 'not-implemented', path };
  }
};