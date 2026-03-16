/* eslint-disable @typescript-eslint/no-explicit-any */
import "dotenv/config";
import chalk from "chalk";
import winston from "winston";
import "winston-daily-rotate-file";

const { combine, timestamp, printf, splat } = winston.format;

const SPLAT = Symbol.for("splat");

function isPlainObject(value: unknown): value is Record<string, any> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    !(value instanceof Error)
  );
}

/**
 * Extract trailing metadata object from splat arguments
 */
const extractMetaFromSplat = winston.format((info) => {
  const splatArgs = info[SPLAT];

  if (!Array.isArray(splatArgs) || splatArgs.length === 0) {
    return info;
  }

  const last = splatArgs[splatArgs.length - 1];

  if (isPlainObject(last)) {
    // Remove meta object from splat
    info[SPLAT] = splatArgs.slice(0, -1);

    // Promote meta fields to info
    Object.assign(info, last);
  }

  return info;
});

function safeStringify(obj: unknown) {
  try {
    return JSON.stringify(obj);
  } catch {
    return "[Unserializable Object]";
  }
}

const humanFormat = printf((info) => {
  const { level, timestamp, message, context, [SPLAT]: _splat, ...meta } = info;

  const contextStr = context ? `[${context}]` : "";
  const metaStr = Object.keys(meta).length > 0 ? ` ${safeStringify(meta)}` : "";

  return `[${level}] ${timestamp} ${contextStr} : ${message}${metaStr}`;
});

const errorFilter = winston.format((info) => {
  return info.level === "error" ? info : false;
});

const debugFilter = winston.format((info) => {
  return info.level === "debug" ? info : false;
});

const generalFilter = winston.format((info) => {
  return info.level !== "error" && info.level !== "debug" ? info : false;
});

const errorFileTransport = new winston.transports.DailyRotateFile({
  filename: "logs/%DATE%.error.log",
  datePattern: "YYMMDD",
  maxFiles: "14d",
  format: combine(
    errorFilter(),
    timestamp(),
    extractMetaFromSplat(),
    splat(),
    humanFormat,
  ),
});

const debugFileTransport = new winston.transports.DailyRotateFile({
  filename: "logs/%DATE%.debug.log",
  datePattern: "YYMMDD",
  maxFiles: "14d",
  format: combine(
    debugFilter(),
    timestamp(),
    extractMetaFromSplat(),
    splat(),
    humanFormat,
  ),
});

const generalFileTransport = new winston.transports.DailyRotateFile({
  filename: "logs/%DATE%.log",
  datePattern: "YYMMDD",
  maxFiles: "14d",
  format: combine(
    generalFilter(),
    timestamp(),
    extractMetaFromSplat(),
    splat(),
    humanFormat,
  ),
});

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "info",
  transports: [errorFileTransport, debugFileTransport, generalFileTransport],
});

if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: combine(
        timestamp(),
        extractMetaFromSplat(),
        splat(),
        printf((info) => {
          const {
            level,
            timestamp,
            message,
            context,
            [SPLAT]: _splat,
            ...meta
          } = info;

          const levelColors = {
            error: chalk.red.bold,
            warn: chalk.yellow.bold,
            info: chalk.blue.bold,
            http: chalk.magenta.bold,
            verbose: chalk.cyan.bold,
            debug: chalk.gray.bold,
            silly: chalk.white.bold,
          };

          const colorize =
            levelColors[level as keyof typeof levelColors] || chalk.white;

          const metaStr =
            Object.keys(meta).length > 0
              ? `\n${chalk.gray(JSON.stringify(meta, null, 2))}`
              : "";

          return `${colorize(`[${level}]`)} ${chalk.dim(timestamp)} ${
            context ? chalk.green(`[${context}]`) : ""
          }: ${message}${metaStr}`;
        }),
      ),
    }),
  );
}

export default logger;
