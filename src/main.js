import { createApp } from 'vue'
import App from './App.vue'
import '@/assets/less/index.less'
import router from './router/index.js' // 引入路由
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import api from '@/api/api.js'

// 引入mockjs
import '@/api/mock.js'

// 引入element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

//引入pinia
import { useAllDataStore } from '@/stores/index.js'

// function isRoute(to){
//    return router.getRoutes().filter(item=>item.path===to.path).length>0
// }

// router.beforeEach((to, from) => {
//      //如果要跳转的不是login,且token不存在(可以通过不存在token判断出用户未登录)
//     if(to.path !== '/login'&&!store.state.token){
//         //跳转到login
//         return { name: 'login' }
//     }
//     //如果路由记录不存在
//     if(!isRoute(to)){
//         //跳转到404界面
//         return {name: "404"}
//     }
// })

import { createPinia } from 'pinia' //pinia
const pinia = createPinia() // pinia



// createApp(App).mount('#app')
const app = createApp(App)


// 引入api
app.config.globalProperties.$api = api
app.use(ElementPlus)
app.use(pinia)
const store = useAllDataStore()
store.addMenu(router,'refresh')
app.use(router)
app.mount('#app')

// 引入element-plus图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
