import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

import List from '../views/List.vue'
import Detail from '../views/Detail.vue'
import UserProfile from '../views/UserProfile.vue'
import PersonalCenter from '../views/PersonalCenter.vue'
import HotNews from '../views/HotNews.vue'
import TopicSquare from '../views/TopicSquare.vue'
import Notifications from '../views/Notifications.vue'
import config from '../../config'

// const basePath = '/'   // 部署在根目录下直接使用/
const basePath = config.basePath   // '/daily/'

export default new Router({
	mode: 'history',
	scrollBehavior: (to, from, savedPosition) => {
		if (savedPosition) {
			return savedPosition
		}

		let position = {
			x: 0,
			y: 0
		}
		if (to.path === basePath) {
			position.y = +sessionStorage.getItem('scrollTop') || 0
		}
		return position
	},
	routes: [
		{
			path: basePath,
			component: List
		},
		{
			path: basePath + 'hot',
			component: HotNews
		},
		{
			path: basePath + 'detail/:id',
			component: Detail
		},
		{
			path: basePath + 'user/:id',
			component: UserProfile
		},
		{
			path: basePath + 'personal',
			component: PersonalCenter
		},
		{
			path: basePath + 'square',
			component: TopicSquare
		},
		{
			path: basePath + 'notifications',
			component: Notifications
		}
	]
})
