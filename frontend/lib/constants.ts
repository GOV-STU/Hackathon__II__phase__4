/**
 * Application-wide constants and configuration
 */

// Priority levels
export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const;

export type Priority = typeof PRIORITY_LEVELS[keyof typeof PRIORITY_LEVELS];

// Task status
export const TASK_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
} as const;

export type TaskStatus = typeof TASK_STATUS[keyof typeof TASK_STATUS];

// View modes for unified dashboard
export const VIEW_MODES = {
  TODOS: 'todos',
  CHAT: 'chat',
  SPLIT: 'split',
} as const;

export type ViewMode = typeof VIEW_MODES[keyof typeof VIEW_MODES];

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;

// Animation durations (in milliseconds)
export const ANIMATION_DURATION = {
  FASTEST: 75,
  FASTER: 100,
  FAST: 150,
  DEFAULT: 200,
  SLOW: 300,
  SLOWER: 500,
  SLOWEST: 700,
} as const;

// Z-index layers
export const Z_INDEX = {
  DROPDOWN: 50,
  STICKY: 60,
  MODAL_BACKDROP: 70,
  MODAL: 80,
  POPOVER: 90,
  TOAST: 100,
} as const;

// API endpoints
export const API_ENDPOINTS = {
  // Auth
  SIGNUP: '/api/auth/signup',
  SIGNIN: '/api/auth/signin',
  SIGNOUT: '/api/auth/signout',

  // Tasks
  TASKS: '/api/tasks',
  TASK_BY_ID: (id: string) => `/api/tasks/${id}`,
  TOGGLE_COMPLETE: (id: string) => `/api/tasks/${id}/complete`,

  // Chat
  CHAT: '/api/chat',
  CONVERSATIONS: '/api/chat/conversations',
  CONVERSATION_BY_ID: (id: string) => `/api/chat/conversations/${id}`,
} as const;

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  THEME: 'theme',
  VIEW_MODE: 'view_mode',
  TASK_FILTER: 'task_filter',
} as const;

// Toast notification durations
export const TOAST_DURATION = {
  SHORT: 2000,
  DEFAULT: 3000,
  LONG: 5000,
} as const;

// Maximum lengths for inputs
export const MAX_LENGTH = {
  TASK_TITLE: 200,
  TASK_DESCRIPTION: 1000,
  CHAT_MESSAGE: 2000,
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

// Date formats
export const DATE_FORMATS = {
  SHORT: 'MMM d',
  LONG: 'MMMM d, yyyy',
  WITH_TIME: 'MMM d, h:mm a',
  ISO: 'yyyy-MM-dd',
} as const;

// Priority colors (for badges and indicators)
export const PRIORITY_COLORS = {
  [PRIORITY_LEVELS.LOW]: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-700 dark:text-blue-300',
    border: 'border-blue-500 dark:border-blue-400',
  },
  [PRIORITY_LEVELS.MEDIUM]: {
    bg: 'bg-amber-100 dark:bg-amber-900/30',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-500 dark:border-amber-400',
  },
  [PRIORITY_LEVELS.HIGH]: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-700 dark:text-red-300',
    border: 'border-red-500 dark:border-red-400',
  },
} as const;

// Status colors
export const STATUS_COLORS = {
  SUCCESS: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-700 dark:text-green-300',
    border: 'border-green-500 dark:border-green-400',
  },
  ERROR: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-700 dark:text-red-300',
    border: 'border-red-500 dark:border-red-400',
  },
  WARNING: {
    bg: 'bg-amber-100 dark:bg-amber-900/30',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-500 dark:border-amber-400',
  },
  INFO: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-700 dark:text-blue-300',
    border: 'border-blue-500 dark:border-blue-400',
  },
} as const;

// Feature flags (for gradual rollout)
export const FEATURES = {
  ENABLE_DARK_MODE: true,
  ENABLE_CHAT: true,
  ENABLE_TASK_CATEGORIES: false,
  ENABLE_TASK_ATTACHMENTS: false,
  ENABLE_TASK_SHARING: false,
} as const;

// Chat suggestions (quick actions)
export const CHAT_SUGGESTIONS = [
  'Show my tasks',
  'Add a task to buy groceries',
  'Mark all tasks as complete',
  'Delete completed tasks',
  'Show high priority tasks',
] as const;

// Empty state messages
export const EMPTY_STATES = {
  NO_TASKS: {
    title: 'No tasks yet',
    description: 'Create your first task to get started!',
  },
  NO_COMPLETED_TASKS: {
    title: 'No completed tasks',
    description: 'Complete some tasks to see them here.',
  },
  NO_PENDING_TASKS: {
    title: 'All caught up!',
    description: 'You have no pending tasks. Great job!',
  },
  NO_CHAT_MESSAGES: {
    title: 'Start a conversation',
    description: 'Ask the AI assistant to help manage your tasks.',
  },
  NO_SEARCH_RESULTS: {
    title: 'No results found',
    description: 'Try adjusting your search terms.',
  },
} as const;

// Error messages
export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You need to sign in to continue.',
  FORBIDDEN: 'You don\'t have permission to do that.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION: 'Please check your input and try again.',
  SERVER: 'Server error. Please try again later.',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  TASK_CREATED: 'Task created successfully!',
  TASK_UPDATED: 'Task updated successfully!',
  TASK_DELETED: 'Task deleted successfully!',
  TASK_COMPLETED: 'Task marked as complete!',
  TASK_REOPENED: 'Task reopened!',
  CHAT_MESSAGE_SENT: 'Message sent!',
} as const;

// Keyboard shortcuts
export const KEYBOARD_SHORTCUTS = {
  NEW_TASK: { key: 'n', ctrl: true },
  SEARCH: { key: 'k', ctrl: true },
  TOGGLE_THEME: { key: 'd', ctrl: true },
  FOCUS_CHAT: { key: 'c', ctrl: true },
  FOCUS_TASKS: { key: 't', ctrl: true },
} as const;

// App metadata
export const APP_METADATA = {
  NAME: 'Todo Management',
  DESCRIPTION: 'A modern todo application with AI-powered chat assistant',
  VERSION: '1.0.0',
  AUTHOR: 'Your Name',
  REPOSITORY: 'https://github.com/yourusername/todo-app',
} as const;
