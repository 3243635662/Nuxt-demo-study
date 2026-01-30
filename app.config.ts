// 这个主要用来存放一个不需要在运行时决定的变量，例如：主题标语，网站描述等  使用useAppConfig()来获取
export default defineAppConfig({
    public: {
        siteName: 'FanBlog',
        siteDescription: '这是一个基于Nuxt3的博客网站',
    },
    theme: {
        primaryColor: '#007bff',
    }
})