import { ProgressBar } from './AppShell.jsx';

const iconFor = (title) => {
  if (title.includes('Foundations')) return ['CS', 'foundation'];
  if (title.includes('Python')) return ['Py', 'python'];
  if (title.includes('SQL')) return ['SQ', 'sql'];
  if (title.includes('Kotlin')) return ['Kt', 'mobile'];
  if (title.includes('Go')) return ['Go', 'go'];
  if (title.includes('TypeScript')) return ['TS', 'typescript'];
  return ['JS', 'javascript'];
};

const summaryFor = (track) => track.lessons.length > 1
  ? 'Tạo nền tảng vững chắc bằng từng khái niệm và bài tập có thể tự kiểm chứng.'
  : track.lessons[0]?.scenario || 'Thực hành một kỹ năng lập trình qua tình huống gần với công việc thực tế.';

export default function TrackCard({ track, completedIds, bookmarked, onOpen, onBookmark }) {
  const done = track.lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
  const percentage = track.count ? Math.round(done / track.count * 100) : 0;
  const [icon, tone] = iconFor(track.name);
  return (
    <article className="track-card">
      <div className="track-card-top"><span className={`track-icon ${tone}`}>{icon}</span><button className={bookmarked ? 'bookmark saved' : 'bookmark'} aria-label={bookmarked ? `Bỏ lưu ${track.name}` : `Lưu ${track.name}`} aria-pressed={bookmarked} onClick={() => onBookmark(track.name)}>{bookmarked ? '♥' : '♡'}</button></div>
      <div className="track-card-body"><div className="track-meta"><span>{track.count > 1 ? 'LỘ TRÌNH NỀN TẢNG' : 'THỰC HÀNH THEO CHỦ ĐỀ'}</span><span>{track.count} {track.count === 1 ? 'bài' : 'bài học'}</span></div><h3>{track.name}</h3><p>{summaryFor(track)}</p></div>
      <div className="track-card-footer"><div className="track-progress-copy"><span>{done ? `${done} bài đã hoàn thành` : 'Bắt đầu khi bạn sẵn sàng'}</span><b>{percentage}%</b></div><ProgressBar value={percentage} /><button className="text-button" onClick={onOpen}>{done ? 'Tiếp tục học' : 'Khám phá lộ trình'} <span>→</span></button></div>
    </article>
  );
}
