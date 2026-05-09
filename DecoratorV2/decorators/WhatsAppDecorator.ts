export function WhatsAppDecorator(constructor: Function) {
  const originalSend = constructor.prototype.send;

  if (originalSend) {
    constructor.prototype.send = function (...args: any[]) {
      console.log(`💬 Sending WhatsApp message with message: ${args[0]}`);
      const result = originalSend.apply(this, args);
      return result;
    };
  }
}
