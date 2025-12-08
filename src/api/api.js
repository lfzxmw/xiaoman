/*
  整个项目的统一管理
*/
import request from './request.js'

//请求首页左侧的数据
export default {
  getTableData(){
    return request({
      url:'/home/getTableData',
      method:'get',
      // mock:false
    })
  },
  getCountData(){
    return request({
      url:'/home/getCountData',
      method:'get',
    })
  },
  getChartData(){
    return request({
      url:'/home/getChartData',
      method:'get',
    })
  },
  getUserData(data){
    return request({
      url:'/user/getUserData',
      method:'get',
      data
    })
  },
  deleteUser(data){
    return request({
      url:'/user/deleteUser',
      method:'get',
      data
    })
  },
  addUser(params) {
    return request({
      url: '/user/addUser',
      method: 'post',
      data: params
    })
  },
   getMenu(params) {
    return request({
      url: '/permission/getMenu',
      method: 'post',
      data: params
    })
}
}
