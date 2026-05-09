export function SmsDecorator(constructor: Function) {
  const originalSend = constructor.prototype.send;

  if (originalSend) {
    constructor.prototype.send = function (...args: any[]) {
      console.log(`📱 Sending SMS with message: ${args[0]}`);
      const result = originalSend.apply(this, args);
      return result;
    };
  }
}
