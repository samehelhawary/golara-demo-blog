import { useEffect, useRef } from 'react';

export default function TextInput({ type = 'text', className = '', isFocused = false, ref, ...props }) {
    const local = useRef(null);
    const input = ref ?? local;

    useEffect(() => {
        if (isFocused) input.current?.focus();
    }, [isFocused, input]);

    return (
        <input
            {...props}
            type={type}
            ref={input}
            className={'rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ' + className}
        />
    );
}
