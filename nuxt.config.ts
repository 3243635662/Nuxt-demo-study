// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: {
    enabled: true,

    timeline: {
      enabled: true
    }
  },
  // css属性主要是添加一些全局样式
  css: [
    '@/assets/style.css'
  ],
  // app属性主要是添加一些全局配置 比如head标签设置title可以将标签页的title设置为Nuxt3_demo1
  // 同时添加一个link标签引入字体，第三方CSS
  app: {
    head: {
      // link: [
      //   { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200' }
      // ],
      title: 'Nuxt3_demo1',
      charset: 'utf-8',
      meta: [
        { name: 'description', content: '这是一个Nuxt3_demo1项目' }
      ]


    }
  }
})


// 那么要在不同的页面设置好head，就可以在不同的的页面组件中使用一些组合式函数 比如useHead,useSeoMeta
// 比如在assets-guide.vue中设置好head，就可以在该组件中使用useHead函数来设置head
