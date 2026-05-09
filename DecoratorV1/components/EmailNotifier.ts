import type { Notifier } from '../interfaces/Notifier';

export class EmailNotifier implements Notifier {
  send(message: string): void {
    console.log(`📩 Sending email with message: ${message}`);
  }
}
