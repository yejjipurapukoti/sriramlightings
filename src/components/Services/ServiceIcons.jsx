export function ServiceIcons({ id, size = 24 }) {
  const s = size
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }

  const icons = {
    planning: <svg {...props}><rect x="3" y="4" width="18" height="18" rx="1"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>,
    concept:  <svg {...props}><path d="M12 2L9 9H2l5.5 4L5 20l7-5 7 5-2.5-7L22 9h-7z"/></svg>,
    decor:    <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M12 4Q14 2 16 4Q18 6 16 8"/><path d="M12 4Q10 2 8 4Q6 6 8 8"/><path d="M8 12Q6 14 8 16Q10 18 12 16Q14 18 16 16Q18 14 16 12"/><line x1="12" y1="16" x2="12" y2="20"/></svg>,
    floral:   <svg {...props}><circle cx="12" cy="12" r="3"/><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-4 0V4a2 2 0 0 1 2-2z"/><path d="M12 16a2 2 0 0 1 2 2v2a2 2 0 0 1-4 0v-2a2 2 0 0 1 2-2z"/><path d="M2 12a2 2 0 0 1 2-2h2a2 2 0 0 1 0 4H4a2 2 0 0 1-2-2z"/><path d="M16 12a2 2 0 0 1 2-2h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-2-2z"/><path d="M4.93 4.93a2 2 0 0 1 2.83 0l1.41 1.41a2 2 0 0 1-2.83 2.83L4.93 7.76a2 2 0 0 1 0-2.83z"/><path d="M14.83 14.83a2 2 0 0 1 2.83 0l1.41 1.41a2 2 0 0 1-2.83 2.83l-1.41-1.41a2 2 0 0 1 0-2.83z"/></svg>,
    stage:    <svg {...props}><rect x="2" y="14" width="20" height="6" rx="1"/><path d="M5 14V8M19 14V8"/><path d="M5 8Q12 4 19 8"/><circle cx="12" cy="9" r="1.5"/></svg>,
    photo:    <svg {...props}><rect x="2" y="7" width="20" height="14" rx="2"/><circle cx="12" cy="14" r="3.5"/><path d="M9 7l1.5-3h3L15 7"/><circle cx="18" cy="11" r="1" fill="currentColor"/></svg>,
    entertainment: <svg {...props}><path d="M9 18V6l13 6z"/><path d="M6 5Q3 8 3 12Q3 16 6 19"/></svg>,
    lighting: <svg {...props}><path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5Z"/></svg>,
  }

  return icons[id] || icons.planning
}
