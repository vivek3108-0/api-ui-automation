import { test, expect } from '@playwright/test';

test.describe('Todo App UI Tests @ui', () => {
  
  const todoAppUrl = 'https://todomvc.com/examples/react/dist/';
  
  async function loadTodoApp(page) {
    try {
      await page.goto(todoAppUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('.todoapp', { timeout: 10000 });
    } catch (error) {
      console.log('Retrying page load...');
      await page.goto(todoAppUrl, { waitUntil: 'load' });
      await page.waitForSelector('.todoapp');
    }
  }

  test('should load todo app homepage', async ({ page }) => {
    await loadTodoApp(page);
    
    await expect(page.locator('.todoapp')).toBeVisible();
    await expect(page.locator('.new-todo')).toBeVisible();
  });

  test('should add new todo item', async ({ page }) => {
    await loadTodoApp(page);
    
    const newTodo = page.locator('.new-todo');
    await newTodo.fill('Buy groceries');
    await newTodo.press('Enter');
    await page.waitForTimeout(1000);
    
    await expect(page.locator('.todo-list li')).toContainText('Buy groceries');
    await expect(page.locator('.todo-count')).toContainText('1 item left');
  });

  test('should mark todo as completed', async ({ page }) => {
    await loadTodoApp(page);
    
    await page.locator('.new-todo').fill('Complete this task');
    await page.locator('.new-todo').press('Enter');
    await page.waitForTimeout(1000);
    
    await page.locator('.toggle').click();
    await page.waitForTimeout(1000);
    
    await expect(page.locator('.todo-list li')).toHaveClass(/completed/);
    await expect(page.locator('.todo-count')).toContainText('0 items left');
  });

  test('should clear all completed todos', async ({ page }) => {
    await loadTodoApp(page);
    
    await page.locator('.new-todo').fill('Task 1');
    await page.locator('.new-todo').press('Enter');
    await page.waitForTimeout(1000);
    
    await page.locator('.new-todo').fill('Task 2');
    await page.locator('.new-todo').press('Enter');
    await page.waitForTimeout(1000);
    
    await page.locator('.todo-list li').first().locator('.toggle').click();
    await page.waitForTimeout(1000);
    
    await page.locator('.clear-completed').click();
    await page.waitForTimeout(1000);
    
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(page.locator('.todo-list li')).toContainText('Task 2');
  });

  test('should delete todo item', async ({ page }) => {
    await loadTodoApp(page);
    
    await page.locator('.new-todo').fill('Task to delete');
    await page.locator('.new-todo').press('Enter');
    await page.waitForTimeout(1000);
    
    await page.locator('.todo-list li').hover();
    await page.locator('.destroy').click();
    await page.waitForTimeout(1000);
    
    await expect(page.locator('.todo-list li')).toHaveCount(0);
    await expect(page.locator('.todo-count')).not.toBeVisible();
  });

  test('should filter todos by status', async ({ page }) => {
    await loadTodoApp(page);
    
    await page.locator('.new-todo').fill('Task 1');
    await page.locator('.new-todo').press('Enter');
    await page.waitForTimeout(1000);
    
    await page.locator('.new-todo').fill('Task 2');
    await page.locator('.new-todo').press('Enter');
    await page.waitForTimeout(1000);
    
    await page.locator('.todo-list li').first().locator('.toggle').click();
    await page.waitForTimeout(1000);
    
    await page.locator('.filters a[href="#/active"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(page.locator('.todo-list li')).toContainText('Task 2');
    
    await page.locator('.filters a[href="#/completed"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(page.locator('.todo-list li')).toContainText('Task 1');
  });

});
