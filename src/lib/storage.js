const STORAGE_KEY = 'code-thuc-chien-react-v1';

const emptyProgress = { completed: [], bookmarks: [], drafts: {}, attempts: {} };

export function readProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!parsed || typeof parsed !== 'object') return emptyProgress;
    return {
      ...emptyProgress,
      ...parsed,
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
      attempts: parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {},
    };
  } catch {
    return emptyProgress;
  }
}

export function writeProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function downloadBackup(progress) {
  const blob = new Blob([JSON.stringify({ format: 'code-thuc-chien-backup', version: 1, data: progress }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'code-thuc-chien-backup.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function parseBackup(file) {
  if (file.size > 2_000_000) throw new Error('File sao lưu lớn hơn giới hạn 2 MB.');
  const backup = JSON.parse(await file.text());
  if (backup?.format !== 'code-thuc-chien-backup' || backup.version !== 1 || !backup.data || typeof backup.data !== 'object') {
    throw new Error('File không đúng định dạng sao lưu.');
  }
  const data = backup.data;
  for (const key of ['completed', 'bookmarks']) {
    if (data[key] !== undefined && (!Array.isArray(data[key]) || data[key].some((item) => typeof item !== 'string'))) {
      throw new Error(`Dữ liệu ${key} trong file sao lưu không hợp lệ.`);
    }
  }
  for (const key of ['drafts', 'attempts']) {
    if (data[key] !== undefined && (!data[key] || typeof data[key] !== 'object' || Array.isArray(data[key]))) {
      throw new Error(`Dữ liệu ${key} trong file sao lưu không hợp lệ.`);
    }
  }
  return {
    ...emptyProgress,
    ...data,
    completed: data.completed || [],
    bookmarks: data.bookmarks || [],
    drafts: data.drafts || {},
    attempts: data.attempts || {},
  };
}
