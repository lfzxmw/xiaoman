import { ro } from 'element-plus/es/locale/index.mjs'
import { defineStore } from 'pinia'
import { ref,watch } from 'vue'


//初始化state数据，这里我们使用一个函数来返回
function initState(){
  return {
     isCollapse:false,
     tags:[
  {
    path: '/home',
    name: 'home',
    label: '首页',
    icon: 'home',
  },
],
currentMenu:null,
menuList:[],
token:'',
routerList:[]
  }
}
//第一个参数要求是一个独一无二的名字
//第二个参数可接受两类值：Setup 函数或 Option 对象。
export const useAllDataStore = defineStore('allData', (a) => {
//监听state变化，将state存储到localStorage中

   	  //在 Setup Store 中：
      //ref() 就是   属性
	  //computed() 就是 getters
	  //function() 就是 actions	
      const state=ref(initState())
watch(state,(newObj)=>{
  if(!newObj.token) return;
  localStorage.setItem('store',JSON.stringify(newObj))
},{
  deep:true
})
      function selectMenu(val){
        if(val.name == 'home'){
          state.value.currentMenu = null
        }else{
          //
          state.value.currentMenu = val
          let index = state.value.tags.findIndex(item=>item.name === val.name)
          index === -1 ? state.value.tags.push(val) : ""
        }
      }
      function updateTags(tag){
        let index = state.value.tags.findIndex(item=>item.name === tag.name)
        state.value.tags.splice(index, 1)
      }

      function updateMenuList(val){
        state.value.menuList = val
      }

      //动态路由的
      function addMenu1(router){
        const menu = state.value.menuList
        let routeArr = []
        menu.forEach((item)=>{
          if(item.children){
            item.children.forEach((val)=>{
              val.component = () => import('../views/' + val.url + '.vue')
              routeArr.push(...val.children)
            })
          }else{
            item.component = () => import('../views/' + item.url + '.vue')
            routeArr.push(item)
          }
        })
        routeArr.forEach((item)=>{
          state.value.routerList.push(router.addRoute('main',item))
        })
      }
function addMenu(router,type){
            if(type === 'refresh'){
                if(JSON.parse(localStorage.getItem('store'))){
                  state.value = JSON.parse(localStorage.getItem('store'))
                  state.value.routerList = []
                }else{
                  return
                }
            }
            const menu=state.value.menuList
            //这个是菜单格式化后的路由数组
            const routeArr = []
            //格式化菜单路由
            menu.forEach(item => {
                   //如果菜单有children
                if(item.children){
                        		//把children遍历格式化
                    item.children.forEach(val => {
                        val.component = () => import('../views/' + val.url + '.vue')
                    })
               //需要注意的是我们只需要为item.children中的菜单添加路由，所以我们把它解构出来
                    routeArr.push(...item.children)
                }else{
                  item.component = () => import('../views/' + item.url + '.vue')
                  routeArr.push(item)
                }
            })
            state.value.routerList=[]
            console.log(router.getRoutes())
            let routes=router.getRoutes()
            routes.forEach(item=>{
                if(item.name == 'login' || item.name == 'main'){
                    return
                }else{
                  router.removeRoute(item.name)
                }
            })
            //遍历routeArr
            routeArr.forEach(item=>{
                //addRoute方法会返回一个函数，执行这个函数会把这个路由删除
                //这里我们把每一次router.addRoute添加路由的返回值收集起来，放到state中的routerList
                //addRoute第一个参数要添加子路由的路由name，第二个是一个路由记录
              state.value.routerList.push(router.addRoute("main",item))  
            })
            
          }
        function clean(){
          state.value.routerList.forEach((item)=>{
            if(item) item()
          })
        state.value = initState()
        //清除localStorage
        localStorage.removeItem('store')
        }

      //需要把所有定义的state，getters，actions返回出去
      return {
        state,
        selectMenu,
        updateTags,
        updateMenuList,
        addMenu,
        clean
      }
})
