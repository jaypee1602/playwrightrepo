/* eslint-disable @typescript-eslint/no-explicit-any */
type Class<T = any> = new (...args: any[]) => T;

export function applyMixins(targetClass: Class, baseClasses: any[]) {
  baseClasses.forEach((baseClass) => {
    Object.getOwnPropertyNames(baseClass.prototype).forEach((name) => {
      if (name !== 'constructor') {
        Object.defineProperty(
          targetClass.prototype,
          name,
          Object.getOwnPropertyDescriptor(baseClass.prototype, name) || Object.create(null),
        );
      }
    });
  });
}

/* eslint-enable @typescript-eslint/no-explicit-any */
