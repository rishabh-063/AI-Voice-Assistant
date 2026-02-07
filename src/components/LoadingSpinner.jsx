import React from 'react';
import PropTypes from 'prop-types';

const LoadingSpinner = ({ size = 'md', message }) => {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12'
    };

    return (
        <div className="flex flex-col items-center justify-center p-4" role="status" aria-live="polite">
            <div className={`${sizeClasses[size]} border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin`}
                aria-hidden="true"></div>
            {message && (
                <p className="mt-2 text-sm text-gray-600">{message}</p>
            )}
            <span className="sr-only">Loading...</span>
        </div>
    );
};

LoadingSpinner.propTypes = {
    size: PropTypes.oneOf(['sm', 'md', 'lg']),
    message: PropTypes.string
};

export default LoadingSpinner;
