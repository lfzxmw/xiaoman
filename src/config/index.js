const env = (typeof process !== 'undefined' && process.env && process.env.NODE_ENV) ? process.env.NODE_ENV : "prod"
const EnvConfig = {
  //开发环境
  //mock为true时，请求mock数据开发环境api
  development: {
    baseApi: "/api",
    mockApi: "https://mock.apifox.cn/m1/4068509-0-default/api",
  },
  //测试环境s
  test: {
    baseApi: "//test.future.com/api",
    mockApi: "https://mock.apifox.cn/m1/4068509-0-default/api",
  },
  //线上环境
  prod: {
    baseApi: "//future.com/api",
    mockApi: "https://mock.apifox.cn/m1/4068509-0-default/api",
  },
}
export default {
  ...EnvConfig[env],
  env,
  //mock
  mock:true
}
