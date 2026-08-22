/**
 * Error handling and logging utilities
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

interface LogEntry {
  timestamp: string
  level: LogLevel
  message: string
  data?: any
  stackTrace?: string
}

class Logger {
  private logs: LogEntry[] = []
  private maxLogs = 100
  private currentLevel = LogLevel.INFO

  setLogLevel(level: LogLevel) {
    this.currentLevel = level
  }

  private addLog(level: LogLevel, message: string, data?: any, stackTrace?: string) {
    if (level < this.currentLevel) return

    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      data,
      stackTrace,
    }

    this.logs.push(entry)
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs)
    }

    this.printToConsole(entry)
  }

  debug(message: string, data?: any) {
    this.addLog(LogLevel.DEBUG, message, data)
  }

  info(message: string, data?: any) {
    this.addLog(LogLevel.INFO, message, data)
  }

  warn(message: string, data?: any) {
    this.addLog(LogLevel.WARN, message, data)
  }

  error(message: string, error?: any) {
    const stackTrace = error instanceof Error ? error.stack : undefined
    this.addLog(LogLevel.ERROR, message, error, stackTrace)
  }

  private printToConsole(entry: LogEntry) {
    const prefix = `[${entry.timestamp}] [${LogLevel[entry.level]}]`
    const styleColor = {
      [LogLevel.DEBUG]: 'color: #888',
      [LogLevel.INFO]: 'color: #0066cc',
      [LogLevel.WARN]: 'color: #ff9900',
      [LogLevel.ERROR]: 'color: #cc0000',
    }[entry.level]

    if (entry.data) {
      console.log(`%c${prefix} ${entry.message}`, styleColor, entry.data)
    } else {
      console.log(`%c${prefix} ${entry.message}`, styleColor)
    }
  }

  getLogs(): LogEntry[] {
    return [...this.logs]
  }

  clearLogs() {
    this.logs = []
  }

  exportLogs(): string {
    return JSON.stringify(this.logs, null, 2)
  }
}

export const logger = new Logger()
