export const TERMINAL_FILES = ['about.txt', 'skills.txt', 'experience.txt', 'education.txt', 'life.txt', 'now.txt', 'archive.txt', 'resume.pdf'] as const;

export function parseTerminalCommand(input: string) {
  const [command = '', ...args] = input.trim().toLowerCase().split(/\s+/);
  const file = args[0] as (typeof TERMINAL_FILES)[number] | undefined;
  if (!command) return { kind: 'empty' } as const;
  if (command === 'cat') {
    if (args.length !== 1) return { kind: 'error', message: 'Usage: cat <file>. Type ls to list files.' } as const;
    if (!file || !TERMINAL_FILES.includes(file)) return { kind: 'error', message: `cat: ${args[0]}: No such file` } as const;
    return { kind: 'file', file } as const;
  }
  if (command === 'help' || command === 'whoami' || command === 'ls' || command === 'projects' || command === 'resume' || command === 'contact' || command === 'clear') {
    if (args.length) return { kind: 'error', message: `Usage: ${command}` } as const;
    return { kind: command } as const;
  }
  return { kind: 'error', message: `${command}: command not found. Type help for available commands.` } as const;
}
