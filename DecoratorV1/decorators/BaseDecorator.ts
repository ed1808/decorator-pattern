import type { Notifier } from '../interfaces/Notifier';

export class BaseDecorator implements Notifier {
  protected notifier: Notifier;

  constructor(notifier: Notifier) {
    this.notifier = notifier;
  }

  send(message: string): void {
    this.notifier.send(message);
  }
}
