export const COZY_THEME_STORAGE_KEY = 'kotoba_cozy_theme';
export const DEFAULT_COZY_THEME = 'cream';

export const COZY_THEMES = [
  {
    id: 'cream',
    name: 'Kem Mật Ong',
    description: 'Ấm áp, nhẹ nhàng như buổi sáng mùa thu.',
    swatches: ['#fffaf3', '#ffb347', '#b95111'],
  },
  {
    id: 'sakura',
    name: 'Hoa Anh Đào',
    description: 'Hồng phấn dịu mắt, ngọt ngào kiểu Nhật.',
    swatches: ['#fff6f8', '#f7b8c6', '#b5385c'],
  },
  {
    id: 'matcha',
    name: 'Trà Xanh Matcha',
    description: 'Xanh lá thanh mát, thư giãn khi tập trung.',
    swatches: ['#f6fbf6', '#b6e0b8', '#2d6f44'],
  },
  {
    id: 'sky',
    name: 'Mây Trời Phú Sĩ',
    description: 'Xanh trời trong trẻo, thoáng đãng.',
    swatches: ['#f5f9ff', '#a8d2fa', '#2260a8'],
  },
  {
    id: 'lavender',
    name: 'Oải Hương Sữa',
    description: 'Tím pastel êm dịu, hiện đại.',
    swatches: ['#faf7ff', '#d3befa', '#6141b8'],
  },
];

export function normalizeCozyTheme(themeId) {
  return COZY_THEMES.some((item) => item.id === themeId) ? themeId : DEFAULT_COZY_THEME;
}

export function readStoredCozyTheme() {
  try {
    return normalizeCozyTheme(localStorage.getItem(COZY_THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_COZY_THEME;
  }
}

export function applyCozyTheme(themeId) {
  const next = normalizeCozyTheme(themeId);
  if (typeof document !== 'undefined') {
    if (next === DEFAULT_COZY_THEME) {
      delete document.documentElement.dataset.cozyTheme;
    } else {
      document.documentElement.dataset.cozyTheme = next;
    }
  }
  try {
    localStorage.setItem(COZY_THEME_STORAGE_KEY, next);
  } catch {}
  return next;
}
