import { createMemoryHistory, createRouter, type RouteRecordRaw } from 'vue-router'

import BoardView from './views/BoardView.vue'

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        component: BoardView
    }
];

export const router = createRouter({
    history: createMemoryHistory(),
    routes: routes,
});