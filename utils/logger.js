const fs = require('fs');
const path = require('path');

class Logger {
    constructor() {
        this.logsDir = path.join(__dirname, '..', 'logs');
        this.ensureLogsDirectory();
    }

    ensureLogsDirectory() {
        if (!fs.existsSync(this.logsDir)) {
            fs.mkdirSync(this.logsDir, { recursive: true });
        }
    }

    formatTimestamp() {
        return new Date().toISOString();
    }

    formatMessage(level, message, ...args) {
        const timestamp = this.formatTimestamp();
        const formattedArgs = args.length > 0 ? ' ' + args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ') : '';
        
        return `[${timestamp}] [${level.toUpperCase()}] ${message}${formattedArgs}`;
    }

    writeToFile(level, formattedMessage) {
        const today = new Date().toISOString().split('T')[0];
        const logFile = path.join(this.logsDir, `${today}.log`);
        
        try {
            fs.appendFileSync(logFile, formattedMessage + '\n');
        } catch (error) {
            console.error('Failed to write to log file:', error);
        }
    }

    log(level, message, ...args) {
        const formattedMessage = this.formatMessage(level, message, ...args);
        
        // Console output with colors
        switch (level) {
            case 'error':
                console.error('\x1b[31m%s\x1b[0m', formattedMessage);
                break;
            case 'warn':
                console.warn('\x1b[33m%s\x1b[0m', formattedMessage);
                break;
            case 'info':
                console.info('\x1b[36m%s\x1b[0m', formattedMessage);
                break;
            case 'debug':
                console.debug('\x1b[37m%s\x1b[0m', formattedMessage);
                break;
            default:
                console.log(formattedMessage);
        }

        // Write to file
        this.writeToFile(level, formattedMessage);
    }

    info(message, ...args) {
        this.log('info', message, ...args);
    }

    warn(message, ...args) {
        this.log('warn', message, ...args);
    }

    error(message, ...args) {
        this.log('error', message, ...args);
    }

    debug(message, ...args) {
        this.log('debug', message, ...args);
    }
}

module.exports = new Logger();
