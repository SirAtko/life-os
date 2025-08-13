import { prisma } from './client';
import { TaskRepository } from './repositories/task-repository';

const taskRepo = new TaskRepository();

async function seed() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.$transaction([
    prisma.note.deleteMany(),
    prisma.bill.deleteMany(),
    prisma.transaction.deleteMany(),
    prisma.category.deleteMany(),
    prisma.financialAccount.deleteMany(),
    prisma.workoutLog.deleteMany(),
    prisma.workoutTemplate.deleteMany(),
    prisma.mealPlan.deleteMany(),
    prisma.recipe.deleteMany(),
    prisma.pantryItem.deleteMany(),
    prisma.calendarEvent.deleteMany(),
    prisma.habit.deleteMany(),
    prisma.task.deleteMany(),
    prisma.userSettings.deleteMany(),
  ]);

  // Create user settings
  const settings = await prisma.userSettings.create({
    data: {
      timezone: 'America/New_York',
      currency: 'USD',
      units: 'metric',
      dietaryPrefs: JSON.stringify({
        vegetarian: false,
        vegan: false,
        glutenFree: false,
        dislikedIngredients: ['cilantro', 'blue cheese'],
        budgetPerMeal: 15,
        maxTimeMinutes: 45,
      }),
    },
  });

  // Create sample tasks
  const tasks = await Promise.all([
    taskRepo.create({
      title: 'Review weekly budget',
      notes: 'Check spending vs budget for the week',
      dueAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      tags: ['finance', 'weekly'],
    }),
    taskRepo.create({
      title: 'Plan meals for next week',
      notes: 'Create meal plan and grocery list',
      dueAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Day after tomorrow
      tags: ['food', 'planning'],
    }),
    taskRepo.create({
      title: 'Schedule dentist appointment',
      notes: 'Call Dr. Smith for annual checkup',
      dueAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Next week
      tags: ['health', 'appointment'],
    }),
  ]);

  // Create sample habits
  const habits = await Promise.all([
    prisma.habit.create({
      data: {
        name: 'Drink 8 glasses of water',
        cadence: 'daily',
        targetPerPeriod: 1,
        streak: 5,
        history: JSON.stringify([
          new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        ]),
      },
    }),
    prisma.habit.create({
      data: {
        name: 'Read 30 minutes',
        cadence: 'daily',
        targetPerPeriod: 1,
        streak: 3,
        history: JSON.stringify([
          new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        ]),
      },
    }),
    prisma.habit.create({
      data: {
        name: 'Exercise',
        cadence: 'weekly',
        targetPerPeriod: 3,
        streak: 2,
        history: JSON.stringify([
          new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          new Date(Date.now() - 0 * 24 * 60 * 60 * 1000).toISOString(),
        ]),
      },
    }),
  ]);

  // Create sample calendar events
  const events = await Promise.all([
    prisma.calendarEvent.create({
      data: {
        title: 'Team Standup',
        description: 'Daily team sync meeting',
        startAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
        endAt: new Date(Date.now() + 2 * 60 * 60 * 1000 + 30 * 60 * 1000), // 30 min duration
        location: 'Zoom',
        reminders: JSON.stringify([{ type: 'notification', minutes: 15 }]),
      },
    }),
    prisma.calendarEvent.create({
      data: {
        title: 'Grocery Shopping',
        description: 'Weekly grocery run',
        startAt: new Date(Date.now() + 24 * 60 * 60 * 1000 + 18 * 60 * 60 * 1000), // Tomorrow 6 PM
        endAt: new Date(Date.now() + 24 * 60 * 60 * 1000 + 19 * 60 * 60 * 1000), // Tomorrow 7 PM
        location: 'Whole Foods',
        reminders: JSON.stringify([{ type: 'notification', minutes: 30 }]),
      },
    }),
  ]);

  // Create sample pantry items
  const pantryItems = await Promise.all([
    prisma.pantryItem.create({
      data: {
        name: 'Chicken Breast',
        quantity: 2,
        unit: 'lbs',
        expiresOn: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        tags: JSON.stringify(['protein', 'meat']),
      },
    }),
    prisma.pantryItem.create({
      data: {
        name: 'Brown Rice',
        quantity: 1,
        unit: 'kg',
        tags: JSON.stringify(['grain', 'carbohydrate']),
      },
    }),
    prisma.pantryItem.create({
      data: {
        name: 'Broccoli',
        quantity: 1,
        unit: 'head',
        expiresOn: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        tags: JSON.stringify(['vegetable', 'green']),
      },
    }),
  ]);

  // Create sample recipes
  const recipes = await Promise.all([
    prisma.recipe.create({
      data: {
        name: 'Chicken Stir Fry',
        description: 'Quick and healthy chicken stir fry with vegetables',
        ingredients: JSON.stringify([
          { name: 'Chicken Breast', amount: 1, unit: 'lb' },
          { name: 'Broccoli', amount: 1, unit: 'head' },
          { name: 'Brown Rice', amount: 1, unit: 'cup' },
          { name: 'Soy Sauce', amount: 2, unit: 'tbsp' },
          { name: 'Garlic', amount: 3, unit: 'cloves' },
        ]),
        instructions: `1. Cook rice according to package instructions
2. Cut chicken into bite-sized pieces
3. Heat oil in a large pan over medium-high heat
4. Add chicken and cook until golden brown
5. Add vegetables and stir fry for 3-4 minutes
6. Add soy sauce and garlic, cook for 1 minute
7. Serve over rice`,
        tags: JSON.stringify(['quick', 'healthy', 'dinner']),
        calories: 450,
        protein: 35,
        carbs: 45,
        fat: 12,
        timeMinutes: 25,
      },
    }),
    prisma.recipe.create({
      data: {
        name: 'Overnight Oats',
        description: 'Simple overnight oats with berries',
        ingredients: JSON.stringify([
          { name: 'Oats', amount: 1, unit: 'cup' },
          { name: 'Milk', amount: 1, unit: 'cup' },
          { name: 'Honey', amount: 1, unit: 'tbsp' },
          { name: 'Berries', amount: 0.5, unit: 'cup' },
        ]),
        instructions: `1. Mix oats and milk in a jar
2. Add honey and stir well
3. Refrigerate overnight
4. Top with berries before serving`,
        tags: JSON.stringify(['breakfast', 'quick', 'vegetarian']),
        calories: 300,
        protein: 12,
        carbs: 55,
        fat: 8,
        timeMinutes: 5,
      },
    }),
  ]);

  // Create workout templates
  const workoutTemplates = await Promise.all([
    prisma.workoutTemplate.create({
      data: {
        name: 'Full Body A',
        blocks: JSON.stringify([
          {
            name: 'Warm Up',
            exercises: [
              { name: 'Jumping Jacks', duration: 60, type: 'cardio' },
              { name: 'Arm Circles', duration: 30, type: 'mobility' },
            ],
          },
          {
            name: 'Strength',
            exercises: [
              { name: 'Squats', sets: 3, reps: 12, type: 'strength' },
              { name: 'Push-ups', sets: 3, reps: 10, type: 'strength' },
              { name: 'Rows', sets: 3, reps: 12, type: 'strength' },
            ],
          },
        ]),
      },
    }),
    prisma.workoutTemplate.create({
      data: {
        name: 'Full Body B',
        blocks: JSON.stringify([
          {
            name: 'Warm Up',
            exercises: [
              { name: 'High Knees', duration: 60, type: 'cardio' },
              { name: 'Hip Circles', duration: 30, type: 'mobility' },
            ],
          },
          {
            name: 'Strength',
            exercises: [
              { name: 'Deadlifts', sets: 3, reps: 8, type: 'strength' },
              { name: 'Dips', sets: 3, reps: 8, type: 'strength' },
              { name: 'Planks', sets: 3, duration: 45, type: 'strength' },
            ],
          },
        ]),
      },
    }),
  ]);

  // Create financial accounts
  const accounts = await Promise.all([
    prisma.financialAccount.create({
      data: {
        name: 'Main Checking',
        type: 'checking',
        institution: 'Chase Bank',
        balanceSnapshots: JSON.stringify([
          { date: new Date().toISOString(), balance: 2500.00 },
        ]),
      },
    }),
    prisma.financialAccount.create({
      data: {
        name: 'Credit Card',
        type: 'credit',
        institution: 'Chase Bank',
        balanceSnapshots: JSON.stringify([
          { date: new Date().toISOString(), balance: -450.00 },
        ]),
      },
    }),
  ]);

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Food & Dining',
        type: 'expense',
        color: '#FF6B6B',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Transportation',
        type: 'expense',
        color: '#4ECDC4',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Entertainment',
        type: 'expense',
        color: '#45B7D1',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Salary',
        type: 'income',
        color: '#96CEB4',
      },
    }),
  ]);

  // Create sample transactions
  const transactions = await Promise.all([
    prisma.transaction.create({
      data: {
        accountId: accounts[0].id,
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        amount: -85.50,
        payee: 'Whole Foods',
        memo: 'Weekly groceries',
        categoryId: categories[0].id,
      },
    }),
    prisma.transaction.create({
      data: {
        accountId: accounts[0].id,
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        amount: -25.00,
        payee: 'Uber',
        memo: 'Ride to work',
        categoryId: categories[1].id,
      },
    }),
    prisma.transaction.create({
      data: {
        accountId: accounts[0].id,
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        amount: 3000.00,
        payee: 'Employer',
        memo: 'Salary deposit',
        categoryId: categories[3].id,
      },
    }),
  ]);

  // Create bills
  const bills = await Promise.all([
    prisma.bill.create({
      data: {
        name: 'Rent',
        amount: 1200.00,
        cadence: 'FREQ=MONTHLY',
        nextDueOn: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
        autopay: true,
      },
    }),
    prisma.bill.create({
      data: {
        name: 'Phone Bill',
        amount: 85.00,
        cadence: 'FREQ=MONTHLY',
        nextDueOn: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        autopay: true,
      },
    }),
    prisma.bill.create({
      data: {
        name: 'Gym Membership',
        amount: 45.00,
        cadence: 'FREQ=MONTHLY',
        nextDueOn: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        autopay: false,
      },
    }),
  ]);

  // Create sample notes
  const notes = await Promise.all([
    prisma.note.create({
      data: {
        title: 'Workout Progress',
        body: `## Current Goals
- Increase squat weight to 200lbs
- Run 5k under 25 minutes
- Complete 10 pull-ups

## Progress Notes
- Squat: Currently at 180lbs (up from 160lbs)
- Running: 5k time is 26:30 (down from 28:00)
- Pull-ups: Can do 6 now (up from 3)

## Next Steps
1. Focus on form for squats
2. Add interval training for running
3. Practice pull-ups 3x per week`,
        tags: JSON.stringify(['fitness', 'goals', 'progress']),
        pinned: true,
      },
    }),
    prisma.note.create({
      data: {
        title: 'Recipe Ideas',
        body: `## Quick Weeknight Dinners
1. **Chicken Stir Fry** - 25 minutes
2. **Pasta with Pesto** - 15 minutes
3. **Sheet Pan Salmon** - 20 minutes

## Meal Prep Ideas
- Cook rice/quinoa in bulk
- Roast vegetables for the week
- Make protein bowls

## Shopping List Template
- Protein: chicken, fish, tofu
- Vegetables: broccoli, spinach, bell peppers
- Grains: rice, quinoa, pasta
- Pantry: olive oil, soy sauce, spices`,
        tags: JSON.stringify(['food', 'recipes', 'meal-prep']),
        pinned: false,
      },
    }),
  ]);

  console.log('✅ Database seeded successfully!');
  console.log(`Created:
  - ${tasks.length} tasks
  - ${habits.length} habits
  - ${events.length} calendar events
  - ${pantryItems.length} pantry items
  - ${recipes.length} recipes
  - ${workoutTemplates.length} workout templates
  - ${accounts.length} financial accounts
  - ${categories.length} categories
  - ${transactions.length} transactions
  - ${bills.length} bills
  - ${notes.length} notes
  - 1 user settings`);
}

seed()
  .catch((error) => {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
