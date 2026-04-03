import { createInterface } from 'readline';

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> ',
});

rl.on('line', (line) => {
  const command = line.trim();
  if (command.toLowerCase() === 'exit' || command.toLowerCase() === 'quit') {
    rl.close();
    return;
  }

  console.log('TODO: Respond');
  console.log();

  rl.prompt();
});

rl.on('close', () => {
  process.exit(0);
});

console.log('Welcome to the Data Query CLI! Please issue your command below to get started.');
console.log();
rl.prompt();
