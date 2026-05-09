import { BaseDecorator } from './BaseDecorator';

export class WhatsAppDecorator extends BaseDecorator {
  override send(message: string): void {
    console.log(`💬 Sending WhatsApp message with message: ${message}`);
    super.send(message);
  }
}
