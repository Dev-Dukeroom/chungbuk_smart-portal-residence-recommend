import { createWebHistory, createRouter } from 'vue-router'
import Main from '@/views/main'

const routes = [
	{
		path: '/',
		component: Main,
		name: 'Main',
	},
]

if (process.env.NODE_ENV === 'development') {
	routes.push({
		path: '/components',
		name: 'ComponentShowcase',
		component: () => import('@/views/dev/components/index.vue'),
	})
}

const router = createRouter({
	history: createWebHistory('/datahub/dataportal/residence-recommend'),
	routes,
	scrollBehavior() {
		return { top: 0 }
	},
})

export default router
