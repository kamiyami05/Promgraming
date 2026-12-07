const MAX_CODE = 20_000;
const MAX_TESTS = 12;

export function runPython(source, tests, onOutput) {
  return new Promise((resolve) => {
    if (typeof Worker === 'undefined') {
      resolve({ type: 'runtime-error', error: 'Trình duyệt này chưa hỗ trợ Web Worker.' });
      return;
    }
    if (typeof source !== 'string' || source.length > MAX_CODE || !Array.isArray(tests) || tests.length > MAX_TESTS) {
      resolve({ type: 'runtime-error', error: 'Mã nguồn hoặc số lượng test vượt giới hạn.' });
      return;
    }

    const worker = new Worker(new URL('../python.worker.js', import.meta.url), { type: 'module', name: 'python-practice' });
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      resolve(result);
    };
    const timer = setTimeout(() => finish({ type: 'timeout', error: 'Đã dừng sau 25 giây. Hãy kiểm tra vòng lặp hoặc kích thước dữ liệu.' }), 25_000);

    worker.onmessage = ({ data }) => {
      if (data.type === 'output') onOutput?.(data);
      else if (data.type === 'complete' || data.type === 'runtime-error' || data.type === 'output-limit') finish(data);
    };
    worker.onerror = (event) => finish({ type: 'runtime-error', error: event.message || 'Không khởi chạy được Python WebAssembly.' });
    worker.postMessage({ source, tests });
  });
}
