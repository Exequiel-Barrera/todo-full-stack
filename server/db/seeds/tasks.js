/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed (knex) {
  // Deletes ALL existing entries
  await knex('tasks').del()
  
  await knex('tasks').insert([
    { id: 1, title: 'Learn Database', priority: 1, completed: false },
    { id: 2, title: 'Build Todo App', priority: 2, completed: false },
    { id: 3, title: 'Get a JuniorDev job', priority: 3, completed: false },
  ]);
};
