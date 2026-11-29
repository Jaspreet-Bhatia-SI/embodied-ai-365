const COMPLETED_DAYS_KEY = 'embodied_ai_completed_days';
const NOTES_PREFIX = 'embodied_ai_notes_';

export const getBackendUrl = () => {
  return 'http://localhost:8000';
};

export const getCompletedDays = () => {
  try {
    const data = localStorage.getItem(COMPLETED_DAYS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading completed days from localStorage:', e);
    return [];
  }
};

export const toggleDayCompleted = (dayNumber) => {
  try {
    const current = getCompletedDays();
    let updated;
    if (current.includes(dayNumber)) {
      updated = current.filter(d => d !== dayNumber);
    } else {
      updated = [...current, dayNumber];
    }
    updated.sort((a, b) => a - b);
    localStorage.setItem(COMPLETED_DAYS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error toggling day in localStorage:', e);
    return getCompletedDays();
  }
};

export const calculateStreak = (completedDays = []) => {
  const safe = Array.isArray(completedDays) ? completedDays : [];
  if (safe.length === 0) return 0;
  
  const set = new Set(safe);
  let maxStreak = 0;
  let currentStreak = 0;

  const sorted = [...safe].sort((a, b) => a - b);
  
  for (let i = 0; i < sorted.length; i++) {
    const day = sorted[i];
    if (set.has(day - 1)) {
      currentStreak += 1;
    } else {
      currentStreak = 1;
    }
    if (currentStreak > maxStreak) {
      maxStreak = currentStreak;
    }
  }

  return maxStreak;
};

export const calculateMasterProjects = (completedDays = []) => {
  const safe = Array.isArray(completedDays) ? completedDays : [];
  if (safe.length === 0) return 0;
  return safe.filter(d => (d % 7 === 0 || d === 365)).length;
};

export const resetProgress = () => {
  try {
    localStorage.removeItem(COMPLETED_DAYS_KEY);
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith(NOTES_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
    return [];
  } catch (e) {
    console.error('Error clearing progress from localStorage:', e);
    return [];
  }
};

export const getTopicNotes = (dayNumber) => {
  try {
    const data = localStorage.getItem(`${NOTES_PREFIX}${dayNumber}`);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error(`Error reading notes for day ${dayNumber}:`, e);
    return null;
  }
};

export const saveTopicNotes = (dayNumber, notes, lastUpdated) => {
  try {
    const record = {
      notes,
      lastUpdated: lastUpdated || new Date().toLocaleString()
    };
    localStorage.setItem(`${NOTES_PREFIX}${dayNumber}`, JSON.stringify(record));
    return record;
  } catch (e) {
    console.error(`Error saving notes for day ${dayNumber}:`, e);
    return null;
  }
};
