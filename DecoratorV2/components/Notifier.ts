import { EmailDecorator } from '../decorators/EmailDecorator';
import { SmsDecorator } from '../decorators/SmsDecorator';
import { WhatsAppDecorator } from '../decorators/WhatsAppDecorator';
import type { INotifier } from '../interfaces/INotifier';

@EmailDecorator
@SmsDecorator
@WhatsAppDecorator
export class Notifier implements INotifier {
  send(message: string): void {
    console.log(`Sending message: ${message}`);
  }
}
