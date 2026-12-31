const STORAGE_KEY = 'ks_last_interest';
const AMBON_TZ = 'Asia/Jayapura'; // WIT (UTC+9)

const DAY_MAP = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6
};

const DAY_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const DAY_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function resolveLang(langOverride) {
  if (langOverride === 'en' || langOverride === 'id') return langOverride;
  try {
    return localStorage.getItem('ks_lang') === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
}

function getAmbonParts(now = new Date()) {
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: AMBON_TZ,
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
    const dayIdx = DAY_MAP[parts.weekday] ?? now.getDay();
    const hour = parts.hour === '24' ? 0 : Number(parts.hour);
    const minute = Number(parts.minute);
    return {
      dayIdx,
      dayName: DAY_ID[dayIdx],
      hour,
      minute,
      minutesOfDay: hour * 60 + minute,
      isoDate: `${parts.year}-${parts.month}-${parts.day}`
    };
  } catch {
    const dayIdx = now.getDay();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return {
      dayIdx,
      dayName: DAY_ID[dayIdx],
      hour,
      minute,
      minutesOfDay: hour * 60 + minute,
      isoDate: `${y}-${m}-${d}`
    };
  }
}

export function getAmbonShowroomStatus(now = new Date(), langOverride = null) {
  const { dayIdx, dayName, minutesOfDay } = getAmbonParts(now);
  const en = resolveLang(langOverride) === 'en';
  const localizedDay = en ? DAY_EN[dayIdx] : dayName;
  const openMin = 8 * 60;
  const closeWeekday = 16 * 60 + 30;
  const closeSat = 12 * 60;

  if (dayIdx >= 1 && dayIdx <= 5 && minutesOfDay >= openMin && minutesOfDay < closeWeekday) {
    return {
      isOpen: true,
      badge: en ? 'Showroom Open' : 'Showroom Buka',
      detail: en ? 'Closes at 16:30 WIT' : 'Tutup pukul 16.30 WIT',
      dayName: localizedDay
    };
  }

  if (dayIdx === 6 && minutesOfDay >= openMin && minutesOfDay < closeSat) {
    return {
      isOpen: true,
      badge: en ? 'Showroom Open' : 'Showroom Buka',
      detail: en ? 'Closes at 12:00 WIT' : 'Tutup pukul 12.00 WIT',
      dayName: localizedDay
    };
  }

  let detail = en ? 'Opens Monday 08:00 WIT' : 'Buka Senin 08.00 WIT';
  if (dayIdx >= 1 && dayIdx <= 6 && minutesOfDay < openMin) {
    detail = en ? 'Opens at 08:00 WIT' : 'Buka pukul 08.00 WIT';
  } else if (dayIdx >= 1 && dayIdx <= 5 && minutesOfDay >= closeWeekday) {
    detail = dayIdx === 5
      ? (en ? 'Opens Saturday 08:00 WIT' : 'Buka Sabtu 08.00 WIT')
      : (en ? 'Opens tomorrow 08:00 WIT' : 'Buka besok 08.00 WIT');
  }

  return {
    isOpen: false,
    badge: en ? 'Showroom Closed' : 'Showroom Tutup',
    detail,
    dayName: localizedDay
  };
}

export function getAmbonTodayISO() {
  return getAmbonParts().isoDate;
}

export function getDayOfWeekFromISO(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return -1;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function saveLastInterest(data) {
  if (!data || !data.name) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
      id: data.id || '',
      name: data.name,
      variant: data.variant || '',
      summary: data.summary || data.name,
      source: data.source || ''
    }));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function getLastInterest() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearLastInterest() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage restrictions
  }
}

export function isValidIndonesianPhone(raw) {
  const digits = String(raw || '').replace(/[\s\-().+]/g, '');
  if (!/^\d+$/.test(digits)) return false;
  if (digits.startsWith('62')) return digits.length >= 10 && digits.length <= 15;
  if (digits.startsWith('0')) return digits.length >= 9 && digits.length <= 14;
  return false;
}

export async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
