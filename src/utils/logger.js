
const LogLevel = {
    INFO: 'INFO',
    WARN: 'WARN',
    ERROR: 'ERROR',
    DEBUG: 'DEBUG'
};


const formatLog = (level, message, data) => {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level}]`;

    if (data) {
        return `${prefix} ${message}`, data;
    }
    return `${prefix} ${message}`;
};


const logger = {
    
    info: (message, data) => {
            if (data) {
                console.log(formatLog(LogLevel.INFO, message), data);
            } else {
                console.log(formatLog(LogLevel.INFO, message));
            }
    },

    
    warn: (message, data) => {
            if (data) {
                console.warn(formatLog(LogLevel.WARN, message), data);
            } else {
                console.warn(formatLog(LogLevel.WARN, message));
            }
    },

    
    error: (message, error) => {
        if (error) {
            console.error(formatLog(LogLevel.ERROR, message), error);
        } else {
            console.error(formatLog(LogLevel.ERROR, message));
        }
    },

    
    debug: (message, data) => {
            if (data) {
                console.log(formatLog(LogLevel.DEBUG, message), data);
            } else {
                console.log(formatLog(LogLevel.DEBUG, message));
            }
    }
};

export default logger;
