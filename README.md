# Kanban Board

A personal Kanban board built with React, TypeScript, and Vite. Create tasks, move them through your workflow, and find the work you want to focus on.

- Start with **To Do**, **In Progress**, and **Done**, or add your own columns.
- Create, edit, and delete cards with descriptions, priorities, and colored labels. Use each card’s **Move** menu to change its column.
- Search by title, filter by priority or label, and sort by newest or highest priority.
- Switch between light and dark mode. The board and theme are saved in the current browser using local storage.

## Run locally

Use Node.js 22.12 or newer on a supported release line.

```bash
git clone https://github.com/Hemenam/kanban-board.git
cd kanban-board
npm ci
npm run dev
```

Open the local address printed by Vite. Click **New Task** to create a card, then use **Move** to send it to another column.

```bash
npm run lint     # Check the source with ESLint
npm run build    # Type-check and build for production
npm run preview  # Serve the production build locally
```

This project was built for the Web Programming course at Sharif University of Technology.
