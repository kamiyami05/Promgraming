let pyodide;
const OUTPUT_LIMIT = 16_000;
let outputSize = 0;
let outputLimited = false;

function sendOutput(stream, text) {
  if (outputLimited) return;
  const value = String(text);
  const remaining = OUTPUT_LIMIT - outputSize;
  if (remaining <= 0) {
    outputLimited = true;
    self.postMessage({ type: 'output-limit', error: 'Đã dừng vì stdout/stderr vượt 16.000 ký tự.' });
    return;
  }
  const limited = value.slice(0, remaining);
  outputSize += limited.length;
  self.postMessage({ type: 'output', stream, text: limited });
  if (limited.length < value.length) {
    outputLimited = true;
    self.postMessage({ type: 'output-limit', error: 'Đã dừng vì stdout/stderr vượt 16.000 ký tự.' });
  }
}

self.onmessage = async ({ data }) => {
  outputSize = 0;
  outputLimited = false;
  try {
    if (!pyodide) {
      const { loadPyodide } = await import('https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs');
      pyodide = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/',
        stdin: () => { throw new Error('Bài thực hành không bật stdin.'); },
      });
    }
    pyodide.setStdout({ batched: (text) => sendOutput('stdout', `${text}\n`) });
    pyodide.setStderr({ batched: (text) => sendOutput('stderr', `${text}\n`) });
    await pyodide.runPythonAsync(data.source);
    const results = [];
    for (const test of data.tests) {
      try {
        await pyodide.runPythonAsync(test.code);
        results.push({ name: test.name, passed: true });
      } catch (error) {
        results.push({ name: test.name, passed: false, error: String(error?.message || error).slice(0, 800) });
      }
    }
    self.postMessage({ type: 'complete', tests: results });
  } catch (error) {
    self.postMessage({ type: 'runtime-error', error: String(error?.stack || error?.message || error).slice(0, 3000) });
  }
};
