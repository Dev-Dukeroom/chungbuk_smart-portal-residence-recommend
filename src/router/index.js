import { createWebHistory, createRouter } from 'vue-router'
import Main from '@/views/main'

const routes = [
	{
		path: '/',
		component: Main,
		name: 'Main',
	},
]

const router = createRouter({
	history: createWebHistory('/datahub/dataportal/residence-recommend'),
	routes,
	scrollBehavior() {
		return { top: 0 }
	},
})

export default router
