import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function to merge Tailwind CSS classes with clsx
 * This is the standard utility function used in shadcn/ui components
 * 
 * @param inputs - Class values to merge
 * @returns Merged class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Generate a unique ID for todos
 * Uses timestamp with random suffix for better uniqueness
 * 
 * @returns Unique string ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Validate todo text input
 * Checks if the input is not empty after trimming whitespace
 * 
 * @param text - The todo text to validate
 * @returns Boolean indicating if the text is valid
 */
export function validateTodoText(text: string): boolean {
  return text.trim().length > 0
}

/**
 * Format todo count for display
 * Returns a formatted string showing completed vs total todos
 * 
 * @param completed - Number of completed todos
 * @param total - Total number of todos
 * @returns Formatted count string
 */
export function formatTodoCount(completed: number, total: number): string {
  if (total === 0) return "No todos yet"
  if (completed === total) return `All ${total} todos completed!`
  return `${completed} of ${total} completed`
}

/**
 * Get completion percentage for progress display
 * 
 * @param completed - Number of completed todos
 * @param total - Total number of todos
 * @returns Percentage as a number between 0 and 100
 */
export function getCompletionPercentage(completed: number, total: number): number {
  if (total === 0) return 0
  return Math.round((completed / total) * 100)
}

/**
 * Debounce function for input handling
 * Delays execution of a function until after a specified delay
 * 
 * @param func - Function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}