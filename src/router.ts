import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import TaskView from './views/TaskView.vue'
import BoardView from './views/BoardView.vue'

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'board',
        component: BoardView,
        children: [
            {
                path: 'task/:id',
                name: 'task',
                component: TaskView
            }
        ]
    }
];

export const router = createRouter({
    history: createWebHistory(),
    routes: routes,
});