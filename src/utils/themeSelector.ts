import { themes } from '../data/themes';

export function getRandomTheme(excludeIds: string[] = []) {
  const available = themes.filter(theme => !excludeIds.includes(theme.id));

  if (available.length === 0) {
    return themes[Math.floor(Math.random() * themes.length)];
  }

  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
}



