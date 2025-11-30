export function greet(name: string): string {
  return `Hello, ${name}!`;
}

if (process.env.NODE_ENV !== 'test') {
  console.log(greet('World'));
}
