import { useEffect, useState } from 'react';
import AppShell, { EmptyState, PageHeading, ProgressBar } from './components/AppShell.jsx';
import TrackCard from './components/TrackCard.jsx';
import PythonLab from './components/PythonLab.jsx';
import { getLesson, getTrack, lessons, tracks } from './data/index.js';
import { lessonEnhancements } from './data/lessonEnhancements.js';
import { downloadBackup, parseBackup, readProgress, writeProgress } from './lib/storage.js';

function readRoute() {
  const route = window.location.hash.slice(1) || 'home';
  if (route.startsWith('lesson:')) return { page: 'lesson', id: decodeURIComponent(route.slice(7)), key: route };
  if (route.startsWith('track:')) return { page: 'track', name: decodeURIComponent(route.slice(6)), key: route };
  return { page: ['home', 'tracks', 'progress'].includes(route) ? route : 'home', key: route };
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [progress, setProgress] = useState(readProgress);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const syncRoute = () => setRoute(readRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => { writeProgress(progress); }, [progress]);
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 2600);
    return () => clearTimeout(timer);
  }, [notice]);

  function go(target) {
    const hash = target.startsWith('track:') || target.startsWith('lesson:') ? `#${target}` : `#${target}`;
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    setRoute(readRoute());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function patchProgress(patch) {
    setProgress((previous) => ({ ...previous, ...patch }));
  }

  function openLesson(lesson) {
    patchProgress({ lastOpened: lesson.id });
    go(`lesson:${encodeURIComponent(lesson.id)}`);
  }

  function toggleBookmark(name) {
    const bookmarks = progress.bookmarks.includes(name)
      ? progress.bookmarks.filter((item) => item !== name)
      : [...progress.bookmarks, name];
    patchProgress({ bookmarks });
  }

  const completed = progress.completed.length;
  const total = lessons.length;
  const activeLesson = route.page === 'lesson' ? getLesson(route.id) : null;

  return (
    <AppShell route={route} go={go} completed={completed} total={total}>
      {route.page === 'home' && <HomePage progress={progress} go={go} openLesson={openLesson} toggleBookmark={toggleBookmark} />}
      {route.page === 'tracks' && <TracksPage progress={progress} go={go} toggleBookmark={toggleBookmark} />}
      {route.page === 'track' && <TrackPage name={route.name} progress={progress} openLesson={openLesson} go={go} />}
      {route.page === 'lesson' && activeLesson && <LessonPage key={activeLesson.id} lesson={activeLesson} progress={progress} patchProgress={patchProgress} go={go} openLesson={openLesson} />}
      {route.page === 'lesson' && !activeLesson && <EmptyState title="Không tìm thấy bài học" text="Bài này có thể đã được chuyển sang lộ trình khác." action="Xem các lộ trình" onClick={() => go('tracks')} />}
      {route.page === 'progress' && <ProgressPage progress={progress} patchProgress={patchProgress} go={go} setNotice={setNotice} />}
      {notice && <div className="toast" role="status">{notice}</div>}
    </AppShell>
  );
}

function HomePage({ progress, go, openLesson, toggleBookmark }) {
  const completed = progress.completed.length;
  const percent = Math.round(completed / lessons.length * 100);
  const continueLesson = getLesson(progress.lastOpened) || lessons.find((lesson) => !progress.completed.includes(lesson.id)) || lessons[0];
  return (
    <>
      <section className="welcome-banner">
        <div className="welcome-copy"><div className="eyebrow"><span className="eyebrow-dot" /> CHÀO MỪNG BẠN QUAY LẠI</div><h1>Học một chút,<br /><span>tiến bộ mỗi ngày.</span></h1><p>Một lộ trình rõ ràng, những bài tập vừa sức và tiến độ do chính bạn làm chủ.</p><button className="button primary large" onClick={() => openLesson(continueLesson)}>{completed ? 'Tiếp tục bài đang học' : 'Bắt đầu bài học đầu tiên'} <span>→</span></button></div>
        <div className="welcome-art" aria-hidden="true"><div className="art-sun" /><div className="art-card art-card-main"><span className="art-code">&lt;/&gt;</span><strong>Mỗi bước<br />đều có ý nghĩa.</strong><div className="art-lines"><i /><i /><i /></div></div><div className="art-float art-float-one">✓ Bài học ngắn</div><div className="art-float art-float-two">✳ Tiến bộ thật</div><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /></div>
      </section>

      <section className="stats-grid" aria-label="Tổng quan tiến độ">
        <StatCard icon="▣" tone="violet" label="Bài học hoàn thành" value={`${completed} / ${lessons.length}`} detail={`${percent}% lộ trình đã đi qua`} />
        <StatCard icon="▦" tone="peach" label="Lộ trình có sẵn" value={tracks.length} detail="Từ nền tảng đến ứng dụng" />
        <StatCard icon="⌘" tone="mint" label="Bài có thể thực hành" value={lessons.filter((lesson) => lesson.runner === 'python').length} detail="Chạy Python ngay trong trình duyệt" />
      </section>

      <section className="section-block"><div className="section-title-row"><div><div className="eyebrow">HỌC TIẾP THEO</div><h2>Một bước nhỏ tiếp theo</h2></div><button className="subtle-link" onClick={() => go('progress')}>Xem tiến độ <span>→</span></button></div>
        <button className="continue-card" onClick={() => openLesson(continueLesson)}><span className="continue-icon">{continueLesson.runner ? 'Py' : '✳'}</span><span className="continue-info"><small>{continueLesson.course || continueLesson.title}</small><strong>{continueLesson.unit}</strong><span>{continueLesson.objective}</span></span><span className="continue-action">{progress.completed.includes(continueLesson.id) ? 'Ôn lại' : 'Tiếp tục'} <b>→</b></span></button>
      </section>

      <section className="section-block"><div className="section-title-row"><div><div className="eyebrow">LỘ TRÌNH CỦA BẠN</div><h2>Chọn điều bạn muốn học</h2><p>Đi theo thứ tự hoặc chọn chủ đề đang cần cho dự án của bạn.</p></div><button className="subtle-link" onClick={() => go('tracks')}>Tất cả lộ trình <span>→</span></button></div><div className="track-grid home-track-grid">{tracks.slice(0, 3).map((track) => <TrackCard key={track.name} track={track} completedIds={progress.completed} bookmarked={progress.bookmarks.includes(track.name)} onOpen={() => go(`track:${encodeURIComponent(track.name)}`)} onBookmark={toggleBookmark} />)}</div></section>
    </>
  );
}

function StatCard({ icon, tone, label, value, detail }) {
  return <article className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><div><span className="stat-label">{label}</span><strong>{value}</strong><small>{detail}</small></div></article>;
}

function TracksPage({ progress, go, toggleBookmark }) {
  const [query, setQuery] = useState('');
  const visible = tracks.filter((track) => `${track.name} ${track.lessons.map((lesson) => lesson.unit).join(' ')}`.toLowerCase().includes(query.toLowerCase()));
  return <><PageHeading eyebrow="LỘ TRÌNH HỌC TẬP" title="Chọn hướng đi của bạn" description="Mỗi lộ trình được chia thành những bài học ngắn, có mục tiêu và đầu ra cụ thể." action={<label className="search-box"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm chủ đề…" aria-label="Tìm lộ trình" /></label>} />
    <div className="track-grid all-track-grid">{visible.map((track) => <TrackCard key={track.name} track={track} completedIds={progress.completed} bookmarked={progress.bookmarks.includes(track.name)} onOpen={() => go(`track:${encodeURIComponent(track.name)}`)} onBookmark={toggleBookmark} />)}</div>
    {!visible.length && <EmptyState title="Chưa thấy chủ đề này" text="Thử một từ khóa khác hoặc xem toàn bộ lộ trình." />}
    <div className="quiet-note"><span>✳</span><div><strong>Không có lịch học bắt buộc</strong><p>Bạn có thể học theo tốc độ riêng, quay lại bài cũ hoặc đổi lộ trình bất cứ lúc nào.</p></div></div>
  </>;
}

function TrackPage({ name, progress, openLesson, go }) {
  const track = getTrack(name);
  if (!track) return <EmptyState title="Không tìm thấy lộ trình" text="Hãy chọn một lộ trình đang có trong thư viện." action="Xem lộ trình" onClick={() => go('tracks')} />;
  const done = track.lessons.filter((lesson) => progress.completed.includes(lesson.id)).length;
  return <><button className="back-link" onClick={() => go('tracks')}>← Tất cả lộ trình</button><div className="track-hero"><span className="track-icon foundation">{track.name.includes('Foundations') ? 'CS' : track.name.slice(0, 2)}</span><div><div className="eyebrow">LỘ TRÌNH · {track.count} BÀI</div><h1>{track.name}</h1><p>{track.lessons[0]?.objective}</p></div><div className="track-hero-progress"><strong>{done}/{track.count}</strong><span>đã hoàn thành</span><ProgressBar value={done / track.count * 100} /></div></div>
    <section className="section-block lesson-list-section"><div className="section-title-row"><div><div className="eyebrow">NỘI DUNG LỘ TRÌNH</div><h2>Bắt đầu từ đây</h2><p>Mở một bài để xem kiến thức, ví dụ và bài thực hành.</p></div></div><div className="lesson-list">{track.lessons.map((lesson, index) => {const complete = progress.completed.includes(lesson.id);return <button className={complete ? 'lesson-list-item complete' : 'lesson-list-item'} key={lesson.id} onClick={() => openLesson(lesson)}><span className="lesson-index">{complete ? '✓' : String(index + 1).padStart(2, '0')}</span><span className="lesson-list-copy"><small>{lesson.runner === 'python' ? 'BÀI THỰC HÀNH · PYTHON' : 'BÀI HỌC'}</small><strong>{lesson.unit}</strong><span>{lesson.objective}</span></span><span className="lesson-list-arrow">→</span></button>;})}</div></section>
  </>;
}

function LessonPage({ lesson, progress, patchProgress, go, openLesson }) {
  const [hintCount, setHintCount] = useState(0);
  const enhancements = lessonEnhancements[lesson.id];
  const courseName = lesson.course || lesson.title;
  const track = getTrack(courseName);
  const lessonIndex = track?.lessons.findIndex((item) => item.id === lesson.id) ?? 0;
  const nextLesson = track?.lessons[lessonIndex + 1];
  const completed = progress.completed.includes(lesson.id);
  const hints = lesson.hints || [];
  function finishLesson() {
    patchProgress({ completed: completed ? progress.completed.filter((id) => id !== lesson.id) : [...progress.completed, lesson.id] });
  }

  return <>
    <button className="back-link" onClick={() => go(`track:${encodeURIComponent(courseName)}`)}>← {courseName}</button>
    <div className="lesson-layout">
      <article className="lesson-main">
        <div className="lesson-header"><div className="lesson-tags"><span>{lesson.runner === 'python' ? 'THỰC HÀNH PYTHON' : 'BÀI HỌC'}</span><span>{lessonIndex + 1} / {track?.count || 1}</span></div><h1>{lesson.unit}</h1><p>{lesson.objective}</p><div className="lesson-byline"><span className="lesson-author">✳</span><span>Học theo nhịp của bạn</span><span>·</span><span>Khoảng 10 phút</span></div></div>
        {lesson.prerequisites?.length > 0 && <InfoCard tone="blue" icon="↗" title="Trước khi bắt đầu"><ul>{lesson.prerequisites.map((item) => <li key={item}>{item}</li>)}</ul></InfoCard>}
        <section className="lesson-section"><SectionHeading number="01" title="Nắm bản chất" /><p className="lesson-prose">{lesson.concept || lesson.facts?.[0] || lesson.objective}</p>{lesson.facts?.length > 0 && <div className="fact-box"><strong>Điều cần nhớ</strong><ul>{lesson.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul></div>}</section>
        {enhancements?.sections.map((section, index) => <section className="lesson-section deep-dive-section" key={section.title}><SectionHeading number={`0${index + 2}`} title={section.title} /><p className="lesson-prose">{section.body}</p></section>)}
        {lesson.example && <section className="lesson-section"><SectionHeading number="02" title="Ví dụ gần gũi" /><div className="example-card"><span className="example-icon">✳</span><p>{lesson.example}</p></div></section>}
        {lesson.scenario && <section className="lesson-section"><SectionHeading number="03" title="Đặt vào thực tế" /><div className="scenario-card"><span className="scenario-label">TÌNH HUỐNG</span><p>{lesson.scenario}</p></div></section>}
        {lesson.references?.length > 0 && <section className="lesson-section"><SectionHeading number="↗" title="Tài liệu tham khảo" /><div className="checklist-card reference-list">{lesson.references.map((reference) => <a href={reference.url} target="_blank" rel="noreferrer" key={reference.url}>{reference.label}<span>↗</span></a>)}</div></section>}
        <section className="lesson-section practice-section"><SectionHeading number="04" title="Đến lượt bạn" /><div className="practice-card"><div className="practice-top"><span className="practice-icon">✎</span><div><strong>Bài thực hành</strong><p>{lesson.task}</p></div></div>
          {hints.length > 0 && <div className="hint-area"><div className="hint-heading"><strong>Gợi ý từng bước</strong><span>{Math.min(hintCount, hints.length)} / {hints.length}</span></div>{hintCount > 0 && <div className="hint-list">{hints.slice(0, hintCount).map((hint, index) => <div className="hint-item" key={`${index}-${hint}`}><span>{index + 1}</span><p>{hint}</p></div>)}</div>}<button className="hint-button" onClick={() => setHintCount((count) => Math.min(count + 1, hints.length))} disabled={hintCount >= hints.length}>{hintCount >= hints.length ? 'Đã xem hết gợi ý' : hintCount ? 'Xem gợi ý tiếp theo' : 'Mở gợi ý đầu tiên'} <span>→</span></button></div>}
        </div></section>
        {lesson.testCases?.length > 0 && lesson.runner !== 'python' && <section className="lesson-section"><SectionHeading number="05" title="Tự kiểm tra kết quả" /><div className="checklist-card">{lesson.testCases.map((test, index) => <div className="checklist-row" key={typeof test === 'string' ? test : test.name}><span>{String(index + 1).padStart(2, '0')}</span><p>{typeof test === 'string' ? test : test.name}</p></div>)}</div></section>}
        {lesson.runner === 'python' && <PythonLab key={lesson.id} lesson={lesson} draft={progress.drafts[lesson.id]?.code || ''} onDraft={(code) => patchProgress({ drafts: { ...progress.drafts, [lesson.id]: { ...progress.drafts[lesson.id], code } } })} onRunComplete={(result) => patchProgress({ attempts: { ...progress.attempts, [lesson.id]: { at: new Date().toISOString(), passed: Boolean(result.tests?.length) && result.tests.every((test) => test.passed) } } })} />}
        <section className="lesson-section quiz-section"><SectionHeading number={lesson.runner === 'python' ? '06' : '07'} title="Trắc nghiệm nhanh" /><p className="quiz-intro">Chọn đáp án phù hợp nhất cho từng câu để tự kiểm tra phần vừa học.</p><QuickQuiz key={lesson.id} questions={enhancements?.quiz || []} /><div className="assessment-footer"><span>Tiến độ học được lưu trên thiết bị.</span><button className={completed ? 'button complete-button' : 'button primary'} onClick={finishLesson}>{completed ? 'Bỏ đánh dấu hoàn thành' : 'Đánh dấu hoàn thành'}</button></div></section>
        <div className="lesson-bottom-nav"><button type="button" className="subtle-link" onClick={() => go(`track:${encodeURIComponent(courseName)}`)}>← Quay lại lộ trình</button>{nextLesson && <button type="button" className="button primary" onClick={() => openLesson(nextLesson)}>Bài tiếp theo <span aria-hidden="true">→</span></button>}</div>
      </article>
    </div>
  </>;
}

function QuickQuiz({ questions }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);
  if (!questions.length) return <p className="quiz-missing" role="status">Bài này chưa có bộ câu hỏi ôn tập.</p>;
  return <div className="quick-quiz">
    {questions.map((question, index) => <fieldset className={`quiz-question ${submitted ? (answers[index] === question.answer ? 'correct' : 'incorrect') : ''}`} key={question.prompt}>
      <legend><span>Câu {index + 1}</span>{question.prompt}</legend>
      <div className="quiz-options">{question.options.map((option, optionIndex) => <label className="quiz-option" key={option}><input type="radio" name={`quiz-${index}`} value={optionIndex} checked={answers[index] === optionIndex} disabled={submitted} onChange={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))} /><span>{option}</span></label>)}</div>
      {submitted && <p className={`quiz-feedback ${answers[index] === question.answer ? 'right' : 'wrong'}`}><strong>{answers[index] === question.answer ? 'Chính xác.' : `Chưa đúng. Đáp án: ${question.options[question.answer]}.`}</strong> {question.explanation}</p>}
    </fieldset>)}
    <div className="quiz-actions">{!submitted ? <button type="button" className="button primary" onClick={() => setSubmitted(true)} disabled={Object.keys(answers).length !== questions.length}>Kiểm tra đáp án</button> : <><strong className="quiz-score">Kết quả: {score}/{questions.length} câu đúng</strong><button type="button" className="button secondary" onClick={() => { setAnswers({}); setSubmitted(false); }}>Làm lại</button></>}</div>
  </div>;
}

function SectionHeading({ number, title }) {
  return <div className="lesson-section-heading"><span>{number}</span><h2>{title}</h2></div>;
}

function InfoCard({ tone, icon, title, children }) {
  return <div className={`info-card ${tone}`}><span className="info-icon">{icon}</span><div><strong>{title}</strong>{children}</div></div>;
}

function ProgressPage({ progress, patchProgress, go, setNotice }) {
  const [importing, setImporting] = useState(false);
  const overall = Math.round(progress.completed.length / lessons.length * 100);
  async function importFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      patchProgress(await parseBackup(file));
      setNotice('Đã khôi phục dữ liệu học.');
    } catch (error) {
      setNotice(error.message || 'Không đọc được file sao lưu.');
    } finally {
      setImporting(false);
      event.target.value = '';
    }
  }
  return <><PageHeading eyebrow="NHỊP HỌC CỦA BẠN" title="Tiến độ đang đi lên" description="Tiến trình của bạn được lưu trên trình duyệt này, để bạn có thể học theo nhịp riêng." />
    <section className="progress-overview"><div className="progress-ring" style={{ '--progress': `${overall * 3.6}deg` }}><div><strong>{overall}%</strong><span>hoàn thành</span></div></div><div className="progress-overview-copy"><div className="eyebrow">MỖI BÀI LÀ MỘT BƯỚC TIẾN</div><h2>{progress.completed.length} trong {lessons.length} bài học đã xong</h2><p>{progress.completed.length ? 'Bạn đã xây được nhịp học của riêng mình. Hãy tiếp tục từ bài gần nhất.' : 'Chọn một lộ trình và đánh dấu hoàn thành sau khi tự kiểm tra kiến thức.'}</p><button className="button primary" onClick={() => go('tracks')}>Chọn bài học <span>→</span></button></div></section>
    <section className="section-block"><div className="section-title-row"><div><div className="eyebrow">THEO LỘ TRÌNH</div><h2>Nhìn lại chặng đường</h2></div></div><div className="progress-track-list">{tracks.map((track) => {const done = track.lessons.filter((lesson) => progress.completed.includes(lesson.id)).length;const percentage = Math.round(done / track.count * 100);return <button className="progress-track-row" key={track.name} onClick={() => go(`track:${encodeURIComponent(track.name)}`)}><span className="progress-track-name"><strong>{track.name}</strong><small>{done}/{track.count} bài</small></span><ProgressBar value={percentage} /><b>{percentage}%</b><span>→</span></button>;})}</div></section>
    <section className="backup-card"><div className="backup-icon">⌂</div><div><h3>Dữ liệu học nằm trên thiết bị này</h3><p>Xuất một bản JSON để sao lưu hoặc nhập bản đã lưu từ thiết bị khác. File có thể bao gồm code nháp và ghi chú của bạn.</p><div className="backup-actions"><button className="button secondary" onClick={() => downloadBackup(progress)}>↓ Xuất dữ liệu</button><label className="button secondary upload-button">{importing ? 'Đang khôi phục…' : '↑ Nhập bản sao lưu'}<input type="file" accept="application/json,.json" onChange={importFile} disabled={importing} /></label></div></div></section>
  </>;
}
