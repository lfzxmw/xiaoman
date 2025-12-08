import axios from 'axios'
import {ElMessage} from 'element-plus'
import config from '@/config/index.js'

const service = axios.create({
  baseURL: config.baseApi,
})
const NETWORK_ERROR = '网络错误，请稍后重试'

// 添加请求拦截器
service.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    return config;
  }, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
  });

// 添加响应拦截器
service.interceptors.response.use((res)=>{
  // console.log(res)
  const {code,msg,data} = res.data
  if(code === 200){
    return data
  }else{
    ElMessage.error(msg || NETWORK_ERROR)
    return Promise.reject(msg || NETWORK_ERROR)
  }
})

function request(options){
  options.method = options.method || 'get'
  //关于get请求参数调整
  //当请求方法为 GET 时，将 options.data 的数据赋值给 options.params，
  // 因为 GET 请求通常使用 params 传递查询参数，而 data 更常用于 POST
  if(options.method === 'get'){
    options.params = options.data
  }
  //对mock开关处理
  let isMock = config.mock
  if(typeof isMock !== "undefined"){
    isMock = options.mock
  }
  //针对环境做一个处理
  if(config.env === 'prod'){
    //在线上环境下，不能用mock
    service.defaults.baseURL = config.baseApi
  }else{
    //在非线上环境下，用mock
    service.defaults.baseURL = isMock ? config.mockApi : config.baseApi
  }
  return service(options)
}

export default request
