export type LogLevel = "info" | "warn" | "error";

export interface Logger {
  info(event: string, fields?: Record<string, unknown>): void;
  warn(event: string, fields?: Record<string, unknown>): void;
  error(event: string, fields?: Record<string, unknown>): void;
}

const SENSITIVE_KEY_PATTERN =
  /^(authorization|token|secret|password|passwordhash|cookie|apikey|api_key)$/i;

/**
 * Recursively redacts sensitive fields before writing structured JSON logs.
 */
export function redactLogValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => redactLogValue(item));
  }
  if (typeof value === "object" && value !== null) {
    const output: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) {
      if (SENSITIVE_KEY_PATTERN.test(key.replace(/[-_]/g, ""))) {
        output[key] = "[REDACTED]";
      } else {
        output[key] = redactLogValue(entry);
      }
    }
    return output;
  }
  return value;
}

export function createStructuredLogger(
  sink: (line: string) => void = (line) => {
    process.stdout.write(`${line}\n`);
  },
): Logger {
  const emit = (
    level: LogLevel,
    event: string,
    fields: Record<string, unknown> = {},
  ): void => {
    const sanitized = redactLogValue(fields) as Record<string, unknown>;
    const record = {
      timestamp: new Date().toISOString(),
      level,
      event,
      ...sanitized,
    };
    sink(JSON.stringify(record));
  };

  return {
    info: (event, fields) => emit("info", event, fields),
    warn: (event, fields) => emit("warn", event, fields),
    error: (event, fields) => emit("error", event, fields),
  };
}
