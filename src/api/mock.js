import Mock from 'mockjs'
import home from './mockData/home.js'
import user from './mockData/user.js'
import permission from './mockData/permission.js'
//1.拦截的路径 2.方法 3.返回数据
Mock.mock(/api\/home\/getTableData/, "get", home.getTableData)
Mock.mock(/api\/home\/getCountData/, "get", home.getCountData)
Mock.mock(/api\/home\/getChartData/, "get", home.getChartData)
Mock.mock(/api\/user\/getUserData/, "get", user.getUserList)
Mock.mock(/api\/user\/deleteUser/, "get", user.deleteUser)
Mock.mock(/api\/user\/addUser/, "post", user.createUser)
Mock.mock(/api\/user\/editUser/, "post", user.updateUser)
Mock.mock(/api\/permission\/getMenu/, "post", permission.getMenu)

