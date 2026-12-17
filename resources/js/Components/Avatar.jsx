const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-violet-500', 'bg-rose-500', 'bg-sky-500', 'bg-amber-500'];

export default function Avatar({ name, size = 'h-9 w-9 text-sm' }) {
    const initials = name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
    const color = colors[name.length % colors.length];

    return (
        <span aria-hidden="true" className={`${size} ${color} inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white`}>
            {initials}
        </span>
    );
}
