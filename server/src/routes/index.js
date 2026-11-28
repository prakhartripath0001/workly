import { Router } from 'express';

const router = Router();

// Mount module routers here as they are built
// import authRouter from '../modules/auth/auth.routes.js';
// router.use('/auth', authRouter);

// import usersRouter from '../modules/users/users.routes.js';
// router.use('/users', usersRouter);

// import workspaceRouter from '../modules/workspace/workspace.routes.js';
// router.use('/workspaces', workspaceRouter);

// import teamsRouter from '../modules/teams/teams.routes.js';
// router.use('/teams', teamsRouter);

// import projectsRouter from '../modules/projects/projects.routes.js';
// router.use('/projects', projectsRouter);

// import tasksRouter from '../modules/tasks/tasks.routes.js';
// router.use('/tasks', tasksRouter);

router.get('/health', (req, res) => {
  res.json({ success: true, message: 'API is running 🚀' });
});

export default router;
