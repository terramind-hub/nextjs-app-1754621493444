/**
 * Todo type definitions for the todo application
 */

export interface Todo {
  /** Unique identifier for the todo item */
  id: string;
  /** The text content of the todo */
  text: string;
  /** Whether the todo is completed or not */
  completed: boolean;
  /** Timestamp when the todo was created */
  createdAt: Date;
  /** Optional timestamp when the todo was completed */
  completedAt?: Date;
}

/**
 * Input type for creating a new todo
 */
export interface CreateTodoInput {
  /** The text content of the todo */
  text: string;
}

/**
 * Input type for updating an existing todo
 */
export interface UpdateTodoInput {
  /** Optional new text content */
  text?: string;
  /** Optional completion status */
  completed?: boolean;
}

/**
 * Filter options for displaying todos
 */
export type TodoFilter = 'all' | 'active' | 'completed';

/**
 * Sort options for todo list
 */
export type TodoSort = 'created' | 'alphabetical' | 'completed';

/**
 * Todo statistics interface
 */
export interface TodoStats {
  /** Total number of todos */
  total: number;
  /** Number of completed todos */
  completed: number;
  /** Number of active (incomplete) todos */
  active: number;
  /** Completion percentage (0-100) */
  completionPercentage: number;
}

/**
 * Todo action types for reducer pattern
 */
export type TodoAction =
  | { type: 'ADD_TODO'; payload: CreateTodoInput }
  | { type: 'UPDATE_TODO'; payload: { id: string; updates: UpdateTodoInput } }
  | { type: 'DELETE_TODO'; payload: { id: string } }
  | { type: 'TOGGLE_TODO'; payload: { id: string } }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'SET_TODOS'; payload: { todos: Todo[] } };

/**
 * Todo state interface for context/reducer
 */
export interface TodoState {
  /** Array of all todos */
  todos: Todo[];
  /** Current filter applied */
  filter: TodoFilter;
  /** Current sort order */
  sort: TodoSort;
  /** Loading state */
  isLoading: boolean;
  /** Error state */
  error: string | null;
}

/**
 * Todo context value interface
 */
export interface TodoContextValue extends TodoState {
  /** Add a new todo */
  addTodo: (input: CreateTodoInput) => void;
  /** Update an existing todo */
  updateTodo: (id: string, updates: UpdateTodoInput) => void;
  /** Delete a todo */
  deleteTodo: (id: string) => void;
  /** Toggle todo completion status */
  toggleTodo: (id: string) => void;
  /** Clear all completed todos */
  clearCompleted: () => void;
  /** Set the current filter */
  setFilter: (filter: TodoFilter) => void;
  /** Set the current sort order */
  setSort: (sort: TodoSort) => void;
  /** Get filtered and sorted todos */
  getFilteredTodos: () => Todo[];
  /** Get todo statistics */
  getStats: () => TodoStats;
}