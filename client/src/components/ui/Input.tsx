import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

const Input: React.FC<InputProps> = ({ className, ...props }) => {
    return (
        <input
            className={cn(
                'w-full px-3 py-2 bg-white border border-gray-300 rounded-[4px] focus:outline-none focus:ring-2 focus:ring-trello-blue focus:border-transparent transition-shadow',
                className
            )}
            {...props}
        />
    );
};

export default Input;
