const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
];

const format = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

export function timeAgo(date) {
    const seconds = (new Date(date) - new Date()) / 1000;
    for (const [unit, size] of units) {
        if (Math.abs(seconds) >= size) return format.format(Math.round(seconds / size), unit);
    }
    return 'just now';
}

export function fullDate(date) {
    return new Date(date).toLocaleString('en', { dateStyle: 'long', timeStyle: 'short' });
}
