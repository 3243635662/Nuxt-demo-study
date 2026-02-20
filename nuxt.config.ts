// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: [
    "@nuxt/icon",
    "@nuxtjs/tailwindcss",
    "@nuxt/ui",
    "@vee-validate/nuxt",
  ],
  devtools: {
    enabled: true,

    timeline: {
      enabled: true,
    },
  },
  // css属性主要是添加一些全局样式
  // css: ["@/assets/css/main.css"],
  // app属性主要是添加一些全局配置 比如head标签设置title可以将标签页的title设置为Nuxt3_demo1
  // 同时添加一个link标签引入字体，第三方CSS
  app: {
    head: {
      // link: [
      //   { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200' }
      // ],
      title: "Nuxt3_demo1",
      charset: "utf-8",
      meta: [{ name: "description", content: "这是一个Nuxt3_demo1项目" }],
    },
  },
  // nitro: {
  //   storage: {
  //     redis: {
  //       driver: 'redis', // 驱动
  //       port: 6379,
  //       host: 'localhost',
  //       password: '',
  //       db: 0
  //     }
  //   }
  // },
  // nitro: {
  //   externals: {
  //     inline: ["@prisma/client", "@prisma/adapter-mariadb"],
  //   },
  // },
  // 配置一个环境变量 使得项目更安全 避免将敏感信息直接写在代码中
  runtimeConfig: {
    // 在后端是可以被读取的，前端不能直接访问（得到一个undefined）
    apiKey: "123456",
    // 如果想要在前后端也能访问到runtimeConfig的话，就使用public来存放
    public: {
      apiBase: "fanblog.top",
    },
    // 将redis的配置放到runtimeConfig中  使得可以更安全 而不是写成硬编码
    redis: {
      host: "",
      port: 0,
    },
    bcrypt: {
      saltRounds: 10,
    },
    jwt: {
      secret: "",
      expiresIn: 60 * 60, // 过期时间为1天
    },
  },
  tailwindcss: {
    exposeConfig: true,
  },
  vite: {
    optimizeDeps: {
      exclude: ["@prisma/client", "@prisma/client-runtime-utils"],
    },
  },
});

// 那么要在不同的页面设置好head，就可以在不同的的页面组件中使用一些组合式函数 比如useHead,useSeoMeta
// 比如在assets-guide.vue中设置好head，就可以在该组件中使用useHead函数来设置head
