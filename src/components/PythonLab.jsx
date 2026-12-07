import { useState } from 'react';
import { runPython } from '../lib/pythonRunner.js';

export default function PythonLab({ lesson, draft = '', onDraft, onRunComplete }) {
  const [source, setSource] = useState(draft || lesson.starterCode || '');
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState({ stdout: '', stderr: '' });
  const [result, setResult] = useState(null);
  const tests = (lesson.testCases || []).map((test, index) => typeof test === 'string'
    ? { name: `Kiểm tra ${index + 1}`, code: test }
    : test);

  function updateSource(value) {
    setSource(value);
    onDraft?.(value);
  }

  async function execute() {
    setRunning(true);
    setOutput({ stdout: '', stderr: '' });
    setResult(null);
    const outcome = await runPython(source, tests, ({ stream, text }) => {
      setOutput((previous) => ({ ...previous, [stream]: previous[stream] + text }));
    });
    setRunning(false);
    setResult(outcome);
    if (outcome.type === 'runtime-error' || outcome.type === 'timeout' || outcome.type === 'output-limit') {
      setOutput((previous) => ({ ...previous, stderr: previous.stderr || outcome.error || '' }));
    }
    onRunComplete?.(outcome);
  }

  function handleEditorKeyDown(event) {
    const editor = event.currentTarget;
    if (event.key === 'Tab') {
      event.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      const next = `${source.slice(0, start)}    ${source.slice(end)}`;
      updateSource(next);
      requestAnimationFrame(() => {
        editor.focus();
        editor.setSelectionRange(start + 4, start + 4);
      });
    } else if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      if (!running) execute();
    }
  }

  return (
    <section className="lab-card" aria-labelledby="lab-title">
      <div className="lab-heading"><div><div className="eyebrow">GÓC THỰC HÀNH</div><h2 id="lab-title">Viết Python, chạy thử, xem kết quả</h2></div><span className="runtime-tag"><i /> Pyodide · WebAssembly</span></div>
      <p className="lab-description">Mã chạy trong trình duyệt của bạn. Lần đầu cần Internet để tải môi trường Python.</p>
      <label className="editor-label" htmlFor="python-editor">Mã Python</label>
      <div className="editor-shell"><div className="editor-gutter" aria-hidden="true">{source.split('\n').map((_, index) => <span key={index}>{index + 1}</span>)}</div><textarea id="python-editor" spellCheck="false" value={source} onChange={(event) => updateSource(event.target.value)} onKeyDown={handleEditorKeyDown} aria-label="Trình soạn thảo Python" /></div>
      <div className="lab-controls"><span className="limit-note">Giới hạn chạy: 25 giây · 20.000 ký tự</span><button className="button primary run-button" onClick={execute} disabled={running}>{running ? <><span className="spinner" /> Đang chạy…</> : <><span>▶</span> Chạy code và test</>}</button></div>
      <div className="output-grid"><OutputPanel title="stdout" value={output.stdout} empty="Kết quả in ra sẽ xuất hiện ở đây." tone="stdout" /><OutputPanel title="stderr" value={output.stderr} empty="Chưa có thông báo lỗi." tone="stderr" /></div>
      {result?.tests && <div className="test-results"><div className="test-results-heading"><strong>Kết quả từng test</strong><span>{result.tests.filter((test) => test.passed).length}/{result.tests.length} đạt</span></div>{result.tests.map((test, index) => <div className={test.passed ? 'test-row passed' : 'test-row failed'} key={`${test.name}-${index}`}><span className="test-check">{test.passed ? '✓' : '!'}</span><span>{test.name}</span>{test.error && <code>{test.error}</code>}</div>)}</div>}
      {result && !result.tests && <div className="runtime-error" role="alert">{result.error || 'Không thể chạy đoạn mã này.'}</div>}
      <div className="lab-footnote">Mã được chạy trong WebAssembly Worker, không gửi lên máy chủ. Giới hạn này không tương đương sandbox container có giới hạn CPU/RAM cứng.</div>
    </section>
  );
}

function OutputPanel({ title, value, empty, tone }) {
  return <div className={`output-panel ${tone}`}><div className="output-title"><i />{title}</div><pre>{value || <span className="output-empty">{empty}</span>}</pre></div>;
}
