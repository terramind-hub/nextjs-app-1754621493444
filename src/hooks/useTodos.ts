'use client';

import { useState, useCallback, useMemo } from 'react';
import { Todo, CreateTodoInput, UpdateTodoInput, TodoFilter, TodoSort, TodoStats } from '@/types/todo';
import { generateId, validateTodoText } from '@/lib/utils';

/**
 * Custom hook for managing todo state and operations
 * Provides CRUD operations, filtering, sorting, and statistics
 */
export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [sort, setSort] = useState<TodoSort>('newest');

  /**
   * Add a new todo item
   */
  const addTodo = useCallback((input: CreateTodoInput) => {
    const validation = validateTodoText(input.text);
    if (!validation.isValid) {
      throw new Error(validation.error || 'Invalid todo text');
    }

    const newTodo: Todo = {
      id: generateId(),
      text: input.text.trim(),
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setTodos(prev => [newTodo, ...prev]);
    return newTodo;
  }, []);

  /**
   * Update an existing todo item
   */
  const updateTodo = useCallback((id: string, updates: UpdateTodoInput) => {
    setTodos(prev => prev.map(todo => {
      if (todo.id === id) {
        const updatedTodo = {
          ...todo,
          ...updates,
          updatedAt: new Date(),
        };

        // Validate text if it's being updated
        if (updates.text !== undefined) {
          const validation = validateTodoText(updates.text);
          if (!validation.isValid) {
            throw new Error(validation.error || 'Invalid todo text');
          }
          updatedTodo.text = updates.text.trim();
        }

        return updatedTodo;
      }
      return todo;
    }));
  }, []);

  /**
   * Toggle the completed status of a todo
   */
  const toggleTodo = useCallback((id: string) => {
    updateTodo(id, { 
      completed: todos.find(todo => todo.id === id)?.completed ? false : true 
    });
  }, [todos, updateTodo]);

  /**
   * Delete a todo item
   */
  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  /**
   * Delete all completed todos
   */
  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  }, []);

  /**
   * Mark all todos as completed or incomplete
   */
  const toggleAllTodos = useCallback(() => {
    const allCompleted = todos.every(todo => todo.completed);
    setTodos(prev => prev.map(todo => ({
      ...todo,
      completed: !allCompleted,
      updatedAt: new Date(),
    })));
  }, [todos]);

  /**
   * Get filtered todos based on current filter
   */
  const filteredTodos = useMemo(() => {
    let filtered = [...todos];

    // Apply filter
    switch (filter) {
      case 'active':
        filtered = filtered.filter(todo => !todo.completed);
        break;
      case 'completed':
        filtered = filtered.filter(todo => todo.completed);
        break;
      case 'all':
      default:
        // No filtering needed
        break;
    }

    // Apply sort
    switch (sort) {
      case 'oldest':
        filtered.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
        break;
      case 'alphabetical':
        filtered.sort((a, b) => a.text.localeCompare(b.text));
        break;
      case 'completed-first':
        filtered.sort((a, b) => {
          if (a.completed === b.completed) {
            return b.createdAt.getTime() - a.createdAt.getTime();
          }
          return a.completed ? -1 : 1;
        });
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        break;
    }

    return filtered;
  }, [todos, filter, sort]);

  /**
   * Get todo statistics
   */
  const stats: TodoStats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      completed,
      active,
      completionRate,
    };
  }, [todos]);

  /**
   * Check if there are any todos
   */
  const hasTodos = useMemo(() => todos.length > 0, [todos]);

  /**
   * Check if all todos are completed
   */
  const allCompleted = useMemo(() => 
    todos.length > 0 && todos.every(todo => todo.completed), 
    [todos]
  );

  /**
   * Check if there are any completed todos
   */
  const hasCompleted = useMemo(() => 
    todos.some(todo => todo.completed), 
    [todos]
  );

  /**
   * Get a specific todo by ID
   */
  const getTodoById = useCallback((id: string) => {
    return todos.find(todo => todo.id === id);
  }, [todos]);

  /**
   * Search todos by text
   */
  const searchTodos = useCallback((query: string) => {
    if (!query.trim()) return filteredTodos;
    
    const searchTerm = query.toLowerCase().trim();
    return filteredTodos.filter(todo => 
      todo.text.toLowerCase().includes(searchTerm)
    );
  }, [filteredTodos]);

  return {
    // State
    todos: filteredTodos,
    allTodos: todos,
    filter,
    sort,
    stats,
    
    // Computed values
    hasTodos,
    allCompleted,
    hasCompleted,
    
    // Actions
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    toggleAllTodos,
    
    // Filters and search
    setFilter,
    setSort,
    getTodoById,
    searchTodos,
  };
}