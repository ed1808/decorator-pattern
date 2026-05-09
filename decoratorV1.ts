import { EmailNotifier } from "./DecoratorV1/components/EmailNotifier";
import { SMSDecorator } from "./DecoratorV1/decorators/SMSDecorator";
import { WhatsAppDecorator } from "./DecoratorV1/decorators/WhatsAppDecorator";
import type { Notifier } from "./DecoratorV1/interfaces/Notifier";

let notifier: Notifier = new EmailNotifier();
notifier.send("Hello, World!");

console.log("\nAdding SMS Decorator...\n");

notifier = new SMSDecorator(notifier);
notifier.send("Hello, World!");

console.log("\nAdding WhatsApp Decorator...\n");

notifier = new WhatsAppDecorator(notifier);
notifier.send("Hello, World!");