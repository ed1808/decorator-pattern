import { BaseDecorator } from './BaseDecorator';

export class SMSDecorator extends BaseDecorator {
  override send(message: string): void {
    console.log(`📱 Sending SMS with message: ${message}`);
    super.send(message);
  }
}
