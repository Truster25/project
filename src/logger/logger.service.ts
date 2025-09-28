import { Injectable, ConsoleLogger } from '@nestjs/common';
import * as winston from 'winston';

@Injectable()
export class LoggerService extends ConsoleLogger {
  private logger: winston.Logger;

  constructor() {
    super();
    this.logger = winston.createLogger({
      level: 'info',
      format: winston.format.json(),
      transports: [
        new winston.transports.File({ filename: 'error.log', level: 'error' }),
        new winston.transports.File({ filename: 'combined.log' }),
      ],
    });
  }

  log(message: string) {
    super.log(message); // still log to console
    this.logger.info(message);
  }

  error(message: string, trace?: string) {
    super.error(message, trace);
    this.logger.error(message);
  }

  warn(message: string) {
    super.warn(message);
    this.logger.warn(message);
  }

  debug(message: string) {
    super.debug(message);
    this.logger.debug(message);
  }

  verbose(message: string) {
    super.verbose(message);
    this.logger.verbose(message);
  }
}
