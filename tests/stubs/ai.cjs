// Stub for the 'ai' package and '@/lib/ai' modules. The test does not
// exercise title generation, so a minimal surface keeps the import
// hermetic (no provider SDKs loaded).
exports.generateText = async () => ({ text: '' });
exports.customModel = () => ({});
exports.models = [];
exports.reasoningModels = [];
