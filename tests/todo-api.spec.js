import { test, expect } from '@playwright/test';

test.describe('Todo API Tests @api', () => {
  const baseURL = 'https://jsonplaceholder.typicode.com';
  let todoId;

  test('should get all todos', async ({ request }) => {
    const response = await request.get(`${baseURL}/todos`);
    
    expect(response.status()).toBe(200);
    
    const todos = await response.json();
    expect(Array.isArray(todos)).toBe(true);
    expect(todos.length).toBeGreaterThan(0);
    expect(todos[0]).toHaveProperty('id');
    expect(todos[0]).toHaveProperty('title');
    expect(todos[0]).toHaveProperty('completed');
  });

  test('should get single todo by id', async ({ request }) => {
    const response = await request.get(`${baseURL}/todos/1`);
    
    expect(response.status()).toBe(200);
    
    const todo = await response.json();
    expect(todo.id).toBe(1);
    expect(todo).toHaveProperty('title');
    expect(todo).toHaveProperty('completed');
    expect(todo).toHaveProperty('userId');
  });

  test('should create new todo', async ({ request }) => {
    const newTodo = {
      title: 'Learn Playwright Testing',
      completed: false,
      userId: 1
    };
    
    const response = await request.post(`${baseURL}/todos`, {
      data: newTodo
    });
    
    expect(response.status()).toBe(201);
    
    const createdTodo = await response.json();
    todoId = createdTodo.id;
    
    expect(createdTodo.title).toBe(newTodo.title);
    expect(createdTodo.completed).toBe(newTodo.completed);
    expect(createdTodo.userId).toBe(newTodo.userId);
    expect(createdTodo.id).toBeDefined();
  });

  test('should update todo with PUT', async ({ request }) => {
    const updatedTodo = {
      id: 1,
      title: 'Updated Todo Title',
      completed: true,
      userId: 1
    };
    
    const response = await request.put(`${baseURL}/todos/1`, {
      data: updatedTodo
    });
    
    expect(response.status()).toBe(200);
    
    const todo = await response.json();
    expect(todo.title).toBe(updatedTodo.title);
    expect(todo.completed).toBe(updatedTodo.completed);
    expect(todo.id).toBe(1);
  });

  test('should partially update todo with PATCH', async ({ request }) => {
    const partialUpdate = {
      completed: true
    };
    
    const response = await request.patch(`${baseURL}/todos/1`, {
      data: partialUpdate
    });
    
    expect(response.status()).toBe(200);
    
    const todo = await response.json();
    expect(todo.completed).toBe(true);
    expect(todo.id).toBe(1);
  });

  test('should delete todo', async ({ request }) => {
    const response = await request.delete(`${baseURL}/todos/1`);
    
    expect(response.status()).toBe(200);
  });

  test('should handle invalid todo id', async ({ request }) => {
    const response = await request.get(`${baseURL}/todos/999999`);
    
    expect(response.status()).toBe(404);
  });

  test('should get todos for specific user', async ({ request }) => {
    const response = await request.get(`${baseURL}/todos?userId=1`);
    
    expect(response.status()).toBe(200);
    
    const todos = await response.json();
    expect(Array.isArray(todos)).toBe(true);
    
    todos.forEach(todo => {
      expect(todo.userId).toBe(1);
    });
  });

  test('should filter completed todos', async ({ request }) => {
    const response = await request.get(`${baseURL}/todos?completed=true`);
    
    expect(response.status()).toBe(200);
    
    const todos = await response.json();
    expect(Array.isArray(todos)).toBe(true);
    
    todos.forEach(todo => {
      expect(todo.completed).toBe(true);
    });
  });

});
