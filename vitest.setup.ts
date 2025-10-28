import { vi } from 'vitest';

// Mock CSS imports
vi.mock('*.css', () => ({}));
vi.mock('*.less', () => ({}));
vi.mock('*.scss', () => ({}));
vi.mock('*.sass', () => ({}));

console.log('==============================');

console.log('vitest.setup.ts is running');
