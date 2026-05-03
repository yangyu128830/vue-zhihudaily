const stories = [
  {
    id: 9712634,
    title: '设计语言的演变：从拟物化到扁平化再到现在',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20design%20language%20evolution%20colorful%20ui%20elements&image_size=square'],
    type: 0,
    ga_prefix: '050115'
  },
  {
    id: 9712628,
    title: '深入理解 JavaScript 异步编程模型',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=javascript%20code%20asynchronous%20programming%20concept%20visualization&image_size=square'],
    type: 0,
    ga_prefix: '050114'
  },
  {
    id: 9712618,
    title: 'Vue 3 组合式 API 最佳实践指南',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vue%203%20composition%20api%20code%20screen%20programming%20blue%20theme&image_size=square'],
    type: 0,
    ga_prefix: '050113'
  },
  {
    id: 9712609,
    title: '前端性能优化：从理论到实践',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=web%20performance%20optimization%20speedometer%20fast%20loading&image_size=square'],
    type: 0,
    ga_prefix: '050112'
  },
  {
    id: 9712600,
    title: 'TypeScript 类型体操入门教程',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=typescript%20type%20system%20code%20editor%20syntax%20highlighting&image_size=square'],
    type: 0,
    ga_prefix: '050111'
  }
]

const topStories = [
  {
    id: 9712634,
    title: '设计语言的演变：从拟物化到扁平化再到现在',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20ui%20design%20showcase%20colorful%20interface%20top%20story%20banner&image_size=landscape_16_9',
    type: 0,
    ga_prefix: '050115'
  },
  {
    id: 9712628,
    title: '深入理解 JavaScript 异步编程模型',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=javascript%20async%20await%20concept%20visual%20code%20banner&image_size=landscape_16_9',
    type: 0,
    ga_prefix: '050114'
  },
  {
    id: 9712618,
    title: 'Vue 3 组合式 API 最佳实践指南',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vue%20framework%20development%20coding%20workstation%20banner&image_size=landscape_16_9',
    type: 0,
    ga_prefix: '050113'
  },
  {
    id: 9712609,
    title: '前端性能优化：从理论到实践',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=web%20speed%20performance%20dashboard%20analytics%20banner&image_size=landscape_16_9',
    type: 0,
    ga_prefix: '050112'
  }
]

const beforeStories = [
  {
    date: '20260430',
    stories: [
      {
        id: 9712590,
        title: 'React Hooks 深度解析与实战技巧',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=react%20hooks%20code%20snippet%20programming%20yellow%20theme&image_size=square'],
        type: 0,
        ga_prefix: '043015'
      },
      {
        id: 9712585,
        title: 'CSS Grid vs Flexbox：布局方案对比',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=css%20grid%20flexbox%20layout%20design%20comparison%20visual&image_size=square'],
        type: 0,
        ga_prefix: '043014'
      },
      {
        id: 9712578,
        title: 'Webpack 5 模块打包原理深度剖析',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=webpack%20bundle%20packaging%20modules%20diagram%20visualization&image_size=square'],
        type: 0,
        ga_prefix: '043013'
      },
      {
        id: 9712569,
        title: 'Node.js 事件循环机制完全解析',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=nodejs%20event%20loop%20mechanism%20diagram%20concept&image_size=square'],
        type: 0,
        ga_prefix: '043012'
      }
    ]
  },
  {
    date: '20260429',
    stories: [
      {
        id: 9712560,
        title: 'PWA 渐进式 Web 应用开发指南',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pwa%20progressive%20web%20app%20mobile%20devices%20icons&image_size=square'],
        type: 0,
        ga_prefix: '042915'
      },
      {
        id: 9712555,
        title: 'GraphQL vs REST API 架构对比',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=graphql%20rest%20api%20architecture%20comparison%20network&image_size=square'],
        type: 0,
        ga_prefix: '042914'
      },
      {
        id: 9712548,
        title: '前端安全防护：XSS 与 CSRF 攻击防御',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=web%20security%20shield%20protection%20lock%20cyber&image_size=square'],
        type: 0,
        ga_prefix: '042913'
      }
    ]
  }
]

const details = {
  9712634: {
    body: `
<div class="content">
  <h2>设计语言的演变</h2>
  <p>设计语言的演变是一个不断演进的过程。从早期的拟物化设计到后来的扁平化设计，再到如今的 Material Design 和各种现代设计系统，每个阶段都反映了当时的技术和用户需求。</p>
  
  <h3>拟物化时代</h3>
  <p>拟物化设计（Skeuomorphism）的特点是使用现实世界中的隐喻，通过阴影、纹理和高光来模拟真实物体的外观。这种设计风格在早期的 iOS 系统中尤为明显。</p>
  
  <h3>扁平化设计的兴起</h3>
  <p>随着 iOS 7 的发布，扁平化设计（Flat Design）开始流行。这种设计风格强调简洁、清晰和现代感，去除了多余的装饰元素，专注于内容本身。</p>
  
  <h3>现代设计语言</h3>
  <p>如今的设计语言如 Material Design、Fluent Design 等，融合了拟物化和扁平化的优点，强调动效、深度和层次感，为用户提供更加直观和愉悦的体验。</p>
  
  <blockquote>好的设计是无形的，它让用户专注于内容本身而不是界面。</blockquote>
</div>`,
    image_source: '视觉设计趋势研究',
    title: '设计语言的演变：从拟物化到扁平化再到现在',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20ui%20design%20showcase%20colorful%20interface%20top%20story%20banner&image_size=landscape_16_9',
    share_url: 'http://daily.zhihu.com/story/9712634',
    js: [],
    ga_prefix: '050115',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20design%20language%20evolution%20colorful%20ui%20elements&image_size=square'],
    type: 0,
    id: 9712634,
    css: []
  },
  9712628: {
    body: `
<div class="content">
  <h2>JavaScript 异步编程模型</h2>
  <p>JavaScript 的异步编程模型是理解这门语言的关键之一。从回调函数到 Promise，再到 async/await，异步编程的方式不断演进，代码也变得更加清晰和易于维护。</p>
  
  <h3>回调函数时代</h3>
  <p>早期的异步编程主要依赖回调函数。这种方式简单直接，但容易导致"回调地狱"（Callback Hell），代码嵌套层次过深，难以阅读和维护。</p>
  
  <h3>Promise 的出现</h3>
  <p>ES6 引入了 Promise，解决了回调地狱的问题。Promise 提供了链式调用的方式，让异步代码的流程更加清晰。</p>
  
  <pre>
fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));</pre>
  
  <h3>async/await 语法糖</h3>
  <p>ES2017 引入了 async/await，这是基于 Promise 的语法糖。它让异步代码看起来像同步代码一样，极大地提高了代码的可读性。</p>
  
  <blockquote>async/await 是目前最优雅的异步编程解决方案。</blockquote>
</div>`,
    image_source: 'JavaScript 深度解析',
    title: '深入理解 JavaScript 异步编程模型',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=javascript%20async%20await%20concept%20visual%20code%20banner&image_size=landscape_16_9',
    share_url: 'http://daily.zhihu.com/story/9712628',
    js: [],
    ga_prefix: '050114',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=javascript%20code%20asynchronous%20programming%20concept%20visualization&image_size=square'],
    type: 0,
    id: 9712628,
    css: []
  },
  9712618: {
    body: `
<div class="content">
  <h2>Vue 3 组合式 API 最佳实践</h2>
  <p>Vue 3 引入的组合式 API（Composition API）是一个革命性的特性。它提供了一种更灵活的方式来组织组件逻辑，让代码更加可复用和可维护。</p>
  
  <h3>为什么使用组合式 API</h3>
  <p>在大型项目中，使用选项式 API 可能会导致相关逻辑分散在不同的选项中（data、methods、computed、watch）。组合式 API 让我们能够将相关的逻辑组织在一起。</p>
  
  <h3>响应式基础</h3>
  <p>组合式 API 提供了 <code>ref</code> 和 <code>reactive</code> 来创建响应式数据：</p>
  
  <pre>
import { ref, reactive } from 'vue'

const count = ref(0)
const state = reactive({ name: 'Vue', version: 3 })

console.log(count.value)  // 0
console.log(state.name)   // Vue</pre>
  
  <h3>生命周期钩子</h3>
  <p>组合式 API 中的生命周期钩子函数需要显式导入：</p>
  
  <pre>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('组件已挂载')
})

onUnmounted(() => {
  console.log('组件已卸载')
})</pre>
  
  <blockquote>组合式 API 让逻辑复用变得简单而优雅。</blockquote>
</div>`,
    image_source: 'Vue.js 官方文档',
    title: 'Vue 3 组合式 API 最佳实践指南',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vue%20framework%20development%20coding%20workstation%20banner&image_size=landscape_16_9',
    share_url: 'http://daily.zhihu.com/story/9712618',
    js: [],
    ga_prefix: '050113',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vue%203%20composition%20api%20code%20screen%20programming%20blue%20theme&image_size=square'],
    type: 0,
    id: 9712618,
    css: []
  },
  9712609: {
    body: `
<div class="content">
  <h2>前端性能优化指南</h2>
  <p>前端性能是用户体验的关键因素。一个加载缓慢的页面会导致用户流失，而快速响应的页面则能提升用户满意度。本文将介绍一些常用的性能优化技巧。</p>
  
  <h3>资源加载优化</h3>
  <p><strong>代码分割（Code Splitting）</strong>：将代码按路由或功能模块分割，按需加载。</p>
  <p><strong>懒加载（Lazy Loading）</strong>：图片、组件等资源在需要时才加载。</p>
  <p><strong>资源压缩</strong>：使用 Gzip 或 Brotli 压缩文本资源。</p>
  
  <h3>渲染性能优化</h3>
  <p><strong>减少重排与重绘</strong>：批量修改 DOM，使用 CSS3 动画避免布局抖动。</p>
  <p><strong>虚拟列表</strong>：对于长列表，只渲染可见区域内的元素。</p>
  <p><strong>防抖与节流</strong>：优化高频事件的处理。</p>
  
  <h3>缓存策略</h3>
  <p>合理使用浏览器缓存可以显著提升重复访问的性能。</p>
  
  <blockquote>性能优化不是一次性的工作，而是持续改进的过程。</blockquote>
</div>`,
    image_source: 'Web 性能权威指南',
    title: '前端性能优化：从理论到实践',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=web%20speed%20performance%20dashboard%20analytics%20banner&image_size=landscape_16_9',
    share_url: 'http://daily.zhihu.com/story/9712609',
    js: [],
    ga_prefix: '050112',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=web%20performance%20optimization%20speedometer%20fast%20loading&image_size=square'],
    type: 0,
    id: 9712609,
    css: []
  },
  9712600: {
    body: `
<div class="content">
  <h2>TypeScript 类型体操入门</h2>
  <p>TypeScript 的类型系统非常强大，支持很多高级类型操作。掌握这些技巧可以让你写出更安全、更可维护的代码。</p>
  
  <h3>条件类型</h3>
  <p>条件类型类似于三元运算符：</p>
  
  <pre>
type IsString<T> = T extends string ? true : false

type A = IsString<string>   // true
type B = IsString<number>   // false</pre>
  
  <h3>映射类型</h3>
  <p>映射类型可以基于现有类型创建新类型：</p>
  
  <pre>
type Readonly<T> = {
  readonly [P in keyof T]: T[P]
}

interface User {
  name: string
  age: number
}

type ReadonlyUser = Readonly<User></pre>
  
  <h3>infer 关键字</h3>
  <p><code>infer</code> 用于在条件类型中推断类型变量：</p>
  
  <pre>
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any

type Func = () => string
type Result = ReturnType<Func>  // string</pre>
  
  <blockquote>类型体操让 TypeScript 不仅仅是类型检查，更是类型编程。</blockquote>
</div>`,
    image_source: 'TypeScript 官方文档',
    title: 'TypeScript 类型体操入门教程',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=typescript%20type%20system%20code%20editor%20syntax%20highlighting&image_size=square',
    share_url: 'http://daily.zhihu.com/story/9712600',
    js: [],
    ga_prefix: '050111',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=typescript%20type%20system%20code%20editor%20syntax%20highlighting&image_size=square'],
    type: 0,
    id: 9712600,
    css: []
  }
}

const users = {
  1001: {
    id: 1001,
    name: '前端小达人',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20portrait%20avatar%20modern%20tech%20style&image_size=square',
    bio: '热爱前端技术，专注于 Vue 和 React 生态，致力于分享优质技术内容',
    followers: 12580,
    following: 56,
    posts: 234
  },
  1002: {
    id: 1002,
    name: 'JavaScript 大师',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=senior%20software%20engineer%20portrait%20avatar%20coding%20expert&image_size=square',
    bio: '10年 JavaScript 开发经验，专注于性能优化和架构设计',
    followers: 28900,
    following: 120,
    posts: 567
  },
  1003: {
    id: 1003,
    name: 'Vue 核心开发者',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20talented%20developer%20portrait%20avatar%20vue%20framework&image_size=square',
    bio: 'Vue.js 核心贡献者，热爱开源社区',
    followers: 56700,
    following: 89,
    posts: 892
  },
  1004: {
    id: 1004,
    name: '性能优化专家',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=expert%20engineer%20portrait%20avatar%20performance%20optimization&image_size=square',
    bio: '专注于 Web 性能优化，让你的网站飞起来',
    followers: 15600,
    following: 45,
    posts: 345
  },
  1005: {
    id: 1005,
    name: 'TypeScript 布道者',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tech%20evangelist%20portrait%20avatar%20typescript%20programming&image_size=square',
    bio: 'TypeScript 爱好者，坚信类型系统能让代码更安全',
    followers: 9870,
    following: 67,
    posts: 189
  }
}

const currentUser = {
  id: 9999,
  name: '我的账号',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20portrait%20personal%20profile%20modern%20style&image_size=square',
  bio: '这是我的个人简介，喜欢阅读和分享技术文章',
  followers: 1024,
  following: 256,
  posts: 50
}

const storyAuthorMap = {
  9712634: 1001,
  9712628: 1002,
  9712618: 1003,
  9712609: 1004,
  9712600: 1005,
  9712590: 1001,
  9712585: 1002,
  9712578: 1003,
  9712569: 1004,
  9712560: 1005,
  9712555: 1001,
  9712548: 1002
}

const likes = {
  9712634: { count: 1256, users: [1002, 1003] },
  9712628: { count: 3420, users: [1001, 1004, 9999] },
  9712618: { count: 8900, users: [1002, 1005, 9999] },
  9712609: { count: 2100, users: [1003, 9999] },
  9712600: { count: 980, users: [1001, 1002] },
  9712590: { count: 560, users: [1003, 1004] },
  9712585: { count: 780, users: [1001, 1005] },
  9712578: { count: 1100, users: [1002, 9999] },
  9712569: { count: 450, users: [1003, 1001] },
  9712560: { count: 670, users: [1004, 1002] },
  9712555: { count: 890, users: [1005, 9999] },
  9712548: { count: 340, users: [1001, 1003] }
}

const favorites = {
  9712634: { count: 890, users: [1002, 1004, 9999] },
  9712628: { count: 2560, users: [1001, 1003] },
  9712618: { count: 6700, users: [1002, 1004, 9999] },
  9712609: { count: 1200, users: [1001, 9999] },
  9712600: { count: 520, users: [1003, 1004] },
  9712590: { count: 340, users: [1002, 1005] },
  9712585: { count: 450, users: [1001, 1003] },
  9712578: { count: 680, users: [1004, 9999] },
  9712569: { count: 230, users: [1002, 1003] },
  9712560: { count: 380, users: [1001, 1005] },
  9712555: { count: 520, users: [1003, 9999] },
  9712548: { count: 180, users: [1002, 1004] }
}

const comments = {
  9712634: [
    {
      id: 1,
      userId: 1002,
      userName: 'JavaScript 大师',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=senior%20software%20engineer%20portrait%20avatar%20coding%20expert&image_size=square',
      content: '写得很棒！设计语言的演变确实反映了技术的进步。',
      time: '2026-05-01 14:30',
      likes: 56
    },
    {
      id: 2,
      userId: 1003,
      userName: 'Vue 核心开发者',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20talented%20developer%20portrait%20avatar%20vue%20framework&image_size=square',
      content: 'Material Design 的设计理念确实很先进，兼顾了美观和实用性。',
      time: '2026-05-01 15:20',
      likes: 34
    },
    {
      id: 3,
      userId: 9999,
      userName: '我的账号',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20portrait%20personal%20profile%20modern%20style&image_size=square',
      content: '学习了，感谢分享！',
      time: '2026-05-01 16:00',
      likes: 12
    }
  ],
  9712628: [
    {
      id: 1,
      userId: 1001,
      userName: '前端小达人',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20portrait%20avatar%20modern%20tech%20style&image_size=square',
      content: 'async/await 确实让代码清晰很多，配合 Promise 使用体验很好。',
      time: '2026-05-01 13:45',
      likes: 89
    },
    {
      id: 2,
      userId: 1005,
      userName: 'TypeScript 布道者',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tech%20evangelist%20portrait%20avatar%20typescript%20programming&image_size=square',
      content: '如果配合 TypeScript 类型定义，异步代码会更加安全。',
      time: '2026-05-01 14:20',
      likes: 67
    }
  ],
  9712618: [
    {
      id: 1,
      userId: 1002,
      userName: 'JavaScript 大师',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=senior%20software%20engineer%20portrait%20avatar%20coding%20expert&image_size=square',
      content: '组合式 API 确实让代码组织更加灵活，逻辑复用也更容易了。',
      time: '2026-05-01 12:30',
      likes: 120
    }
  ],
  9712609: [
    {
      id: 1,
      userId: 1003,
      userName: 'Vue 核心开发者',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20talented%20developer%20portrait%20avatar%20vue%20framework&image_size=square',
      content: '性能优化是持续的过程，好文收藏了！',
      time: '2026-05-01 11:20',
      likes: 45
    }
  ],
  9712600: [
    {
      id: 1,
      userId: 1001,
      userName: '前端小达人',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20portrait%20avatar%20modern%20tech%20style&image_size=square',
      content: '类型体操确实很有趣，虽然有时候也让人头疼。',
      time: '2026-05-01 10:15',
      likes: 38
    }
  ]
}

const userPosts = {
  1001: [9712634, 9712590, 9712555],
  1002: [9712628, 9712585, 9712548],
  1003: [9712618, 9712578],
  1004: [9712609, 9712569],
  1005: [9712600, 9712560],
  9999: [9712634, 9712628]
}

const userLikedStories = {
  9999: [9712628, 9712618, 9712609, 9712578, 9712555]
}

const userFavoritedStories = {
  9999: [9712634, 9712618, 9712609, 9712578, 9712555]
}

export const mockLatest = {
  date: '20260501',
  stories: stories,
  top_stories: topStories
}

export const mockBeforeList = beforeStories

export const mockDetails = details

export const mockUsers = users

export const mockCurrentUser = currentUser

export const mockStoryAuthorMap = storyAuthorMap

export const mockLikes = likes

export const mockFavorites = favorites

export const mockComments = comments

export const mockUserPosts = userPosts

export const mockUserLikedStories = userLikedStories

export const mockUserFavoritedStories = userFavoritedStories

const hotNewsOverall = [
  {
    id: 9800001,
    title: '2026年最值得关注的十大前端技术趋势',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=frontend%20technology%20trends%202026%20modern%20web%20development&image_size=square'],
    type: 0,
    hotScore: 98560,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800002,
    title: 'AI大模型爆发式增长，程序员该如何应对？',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ai%20large%20model%20programmer%20future%20technology&image_size=square'],
    type: 0,
    hotScore: 87430,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800003,
    title: '某知名歌手突然宣布结婚，粉丝们炸锅了',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=celebrity%20wedding%20announcement%20entertainment%20news&image_size=square'],
    type: 0,
    hotScore: 156780,
    category: '娱乐',
    trend: 'hot'
  },
  {
    id: 9800004,
    title: '国内首个元宇宙城市正式开放体验',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=metaverse%20city%20virtual%20world%20futuristic&image_size=square'],
    type: 0,
    hotScore: 76540,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800005,
    title: '年度热门综艺节目收视率破纪录',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tv%20variety%20show%20entertainment%20popular&image_size=square'],
    type: 0,
    hotScore: 98760,
    category: '娱乐',
    trend: 'hot'
  },
  {
    id: 9800006,
    title: '新能源汽车销量创历史新高',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electric%20vehicle%20sales%20record%20new%20energy&image_size=square'],
    type: 0,
    hotScore: 65430,
    category: '社会',
    trend: 'up'
  },
  {
    id: 9800007,
    title: '教育部发布新政策，影响千万学生',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=education%20policy%20students%20school%20news&image_size=square'],
    type: 0,
    hotScore: 134560,
    category: '社会',
    trend: 'hot'
  },
  {
    id: 9800008,
    title: 'Vue 4.0 正式发布，带来革命性更新',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vue%204%20framework%20release%20programming%20code&image_size=square'],
    type: 0,
    hotScore: 112340,
    category: '技术',
    trend: 'hot'
  },
  {
    id: 9800009,
    title: '某顶流明星涉嫌违法被调查',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=celebrity%20controversy%20entertainment%20scandal%20news&image_size=square'],
    type: 0,
    hotScore: 234560,
    category: '娱乐',
    trend: 'hot'
  },
  {
    id: 9800010,
    title: '全球首个6G试验网成功测试',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=6g%20technology%20network%20test%20future%20communication&image_size=square'],
    type: 0,
    hotScore: 89650,
    category: '技术',
    trend: 'up'
  }
]

const hotNewsTech = [
  {
    id: 9800001,
    title: '2026年最值得关注的十大前端技术趋势',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=frontend%20technology%20trends%202026%20modern%20web%20development&image_size=square'],
    type: 0,
    hotScore: 98560,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800002,
    title: 'AI大模型爆发式增长，程序员该如何应对？',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ai%20large%20model%20programmer%20future%20technology&image_size=square'],
    type: 0,
    hotScore: 87430,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800004,
    title: '国内首个元宇宙城市正式开放体验',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=metaverse%20city%20virtual%20world%20futuristic&image_size=square'],
    type: 0,
    hotScore: 76540,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800008,
    title: 'Vue 4.0 正式发布，带来革命性更新',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vue%204%20framework%20release%20programming%20code&image_size=square'],
    type: 0,
    hotScore: 112340,
    category: '技术',
    trend: 'hot'
  },
  {
    id: 9800010,
    title: '全球首个6G试验网成功测试',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=6g%20technology%20network%20test%20future%20communication&image_size=square'],
    type: 0,
    hotScore: 89650,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800011,
    title: 'WebAssembly 性能突破，接近原生代码',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=webassembly%20code%20performance%20optimization&image_size=square'],
    type: 0,
    hotScore: 54320,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800012,
    title: '新一代浏览器支持AI原生功能',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=browser%20ai%20feature%20modern%20web%20chrome&image_size=square'],
    type: 0,
    hotScore: 67890,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800013,
    title: '量子计算机取得重大突破',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=quantum%20computer%20technology%20breakthrough%20science&image_size=square'],
    type: 0,
    hotScore: 78900,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800014,
    title: 'React Server Components 成为默认选项',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=react%20server%20components%20frontend%20framework&image_size=square'],
    type: 0,
    hotScore: 45670,
    category: '技术',
    trend: 'up'
  },
  {
    id: 9800015,
    title: '低代码平台市场规模突破万亿',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=low%20code%20platform%20development%20market&image_size=square'],
    type: 0,
    hotScore: 34560,
    category: '技术',
    trend: 'up'
  }
]

const hotNewsEntertainment = [
  {
    id: 9800003,
    title: '某知名歌手突然宣布结婚，粉丝们炸锅了',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=celebrity%20wedding%20announcement%20entertainment%20news&image_size=square'],
    type: 0,
    hotScore: 156780,
    category: '娱乐',
    trend: 'hot'
  },
  {
    id: 9800005,
    title: '年度热门综艺节目收视率破纪录',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tv%20variety%20show%20entertainment%20popular&image_size=square'],
    type: 0,
    hotScore: 98760,
    category: '娱乐',
    trend: 'hot'
  },
  {
    id: 9800009,
    title: '某顶流明星涉嫌违法被调查',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=celebrity%20controversy%20entertainment%20scandal%20news&image_size=square'],
    type: 0,
    hotScore: 234560,
    category: '娱乐',
    trend: 'hot'
  },
  {
    id: 9800016,
    title: '年度大片票房突破50亿',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20box%20office%20record%20cinema%20entertainment&image_size=square'],
    type: 0,
    hotScore: 178900,
    category: '娱乐',
    trend: 'hot'
  },
  {
    id: 9800017,
    title: '选秀节目总决赛收视率创新高',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=talent%20show%20final%20entertainment%20tv%20program&image_size=square'],
    type: 0,
    hotScore: 134500,
    category: '娱乐',
    trend: 'up'
  },
  {
    id: 9800018,
    title: '知名导演新片定档暑期档',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=film%20director%20new%20movie%20summer%20release&image_size=square'],
    type: 0,
    hotScore: 87650,
    category: '娱乐',
    trend: 'up'
  },
  {
    id: 9800019,
    title: '某女团成员单飞发展引关注',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=girl%20group%20solo%20career%20entertainment%20idol&image_size=square'],
    type: 0,
    hotScore: 76540,
    category: '娱乐',
    trend: 'up'
  },
  {
    id: 9800020,
    title: '音乐节门票秒售罄',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20festival%20concert%20tickets%20sold%20out&image_size=square'],
    type: 0,
    hotScore: 65430,
    category: '娱乐',
    trend: 'up'
  },
  {
    id: 9800021,
    title: '某男演员恋情曝光',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=actor%20romance%20exposed%20entertainment%20news&image_size=square'],
    type: 0,
    hotScore: 54320,
    category: '娱乐',
    trend: 'up'
  },
  {
    id: 9800022,
    title: '年度音乐盛典获奖名单公布',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20awards%20ceremony%20entertainment%20event&image_size=square'],
    type: 0,
    hotScore: 43210,
    category: '娱乐',
    trend: 'up'
  }
]

const hotNewsSociety = [
  {
    id: 9800006,
    title: '新能源汽车销量创历史新高',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electric%20vehicle%20sales%20record%20new%20energy&image_size=square'],
    type: 0,
    hotScore: 65430,
    category: '社会',
    trend: 'up'
  },
  {
    id: 9800007,
    title: '教育部发布新政策，影响千万学生',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=education%20policy%20students%20school%20news&image_size=square'],
    type: 0,
    hotScore: 134560,
    category: '社会',
    trend: 'hot'
  },
  {
    id: 9800023,
    title: '全国多地迎来高温天气',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hot%20weather%20temperature%20summer%20heat&image_size=square'],
    type: 0,
    hotScore: 87650,
    category: '社会',
    trend: 'up'
  },
  {
    id: 9800024,
    title: '医保政策迎来重大调整',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=health%20insurance%20policy%20medical%20reform&image_size=square'],
    type: 0,
    hotScore: 123450,
    category: '社会',
    trend: 'hot'
  },
  {
    id: 9800025,
    title: '春运火车票开售，购票指南来了',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=train%20tickets%20spring%20festival%20travel%20rush&image_size=square'],
    type: 0,
    hotScore: 98760,
    category: '社会',
    trend: 'up'
  },
  {
    id: 9800026,
    title: '养老保障体系进一步完善',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pension%20security%20retirement%20elderly%20care&image_size=square'],
    type: 0,
    hotScore: 76540,
    category: '社会',
    trend: 'up'
  },
  {
    id: 9800027,
    title: '城市垃圾分类全面推行',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=garbage%20sorting%20recycling%20environment%20protection&image_size=square'],
    type: 0,
    hotScore: 65430,
    category: '社会',
    trend: 'up'
  },
  {
    id: 9800028,
    title: '房价调控政策持续发力',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=housing%20market%20regulation%20real%20estate%20policy&image_size=square'],
    type: 0,
    hotScore: 54320,
    category: '社会',
    trend: 'up'
  },
  {
    id: 9800029,
    title: '就业市场持续回暖',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=job%20market%20employment%20career%20opportunities&image_size=square'],
    type: 0,
    hotScore: 43210,
    category: '社会',
    trend: 'up'
  },
  {
    id: 9800030,
    title: '交通安全整治行动展开',
    images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traffic%20safety%20regulation%20law%20enforcement&image_size=square'],
    type: 0,
    hotScore: 32100,
    category: '社会',
    trend: 'up'
  }
]

const hotNewsAll = hotNewsOverall
  .concat(hotNewsTech.slice(3))
  .concat(hotNewsEntertainment.slice(3))
  .concat(hotNewsSociety.slice(2))
  .filter((news, index, self) => 
    index === self.findIndex(n => n.id === news.id)
  )
  .sort((a, b) => b.hotScore - a.hotScore)

const hotNewsDetails = {}
hotNewsAll.forEach(news => {
  hotNewsDetails[news.id] = {
    body: `
<div class="content">
  <h2>${news.title}</h2>
  <p>这是一篇关于${news.category}领域的热门新闻。随着社会的发展和科技的进步，各种热点话题不断涌现，吸引着人们的关注。</p>
  
  <h3>新闻背景</h3>
  <p>在当今信息爆炸的时代，新闻传播速度越来越快。一条热点新闻可能在短短几小时内就传遍全国甚至全球。社交媒体的普及使得信息传播更加迅速，也让热点话题的发酵更加迅猛。</p>
  
  <h3>社会影响</h3>
  <p>热点新闻往往会引发广泛的社会讨论。无论是技术突破、娱乐八卦还是社会事件，都会吸引大量网民的关注和参与。这些讨论有时会形成舆论压力，推动事件的发展和解决。</p>
  
  <blockquote>新闻是时代的记录者，热点是社会的晴雨表。</blockquote>
</div>`,
    image_source: `${news.category}新闻报道`,
    title: news.title,
    image: news.images[0],
    share_url: `http://daily.zhihu.com/story/${news.id}`,
    js: [],
    ga_prefix: '0502',
    images: news.images,
    type: 0,
    id: news.id,
    css: []
  }
})

const blackListData = []
const notInterestedData = []

export const mockHotNewsOverall = hotNewsOverall
export const mockHotNewsTech = hotNewsTech
export const mockHotNewsEntertainment = hotNewsEntertainment
export const mockHotNewsSociety = hotNewsSociety
export const mockHotNewsDetails = hotNewsDetails
export const mockBlackList = blackListData
export const mockNotInterested = notInterestedData

const premiumAuthors = [
  {
    id: 2001,
    name: '前端架构师',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=senior%20frontend%20architect%20portrait%20avatar%20professional%20tech%20expert&image_size=square',
    bio: '15年前端经验，曾就职于多家大厂，专注于性能优化和架构设计，分享最实用的前端技术',
    followers: 125600,
    following: 89,
    posts: 567,
    verified: '资深前端专家',
    tags: ['JavaScript', 'Vue', 'React', '性能优化']
  },
  {
    id: 2002,
    name: '产品思维',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20manager%20thinker%20portrait%20avatar%20creative%20designer&image_size=square',
    bio: '前大厂产品总监，专注于产品思维培养和用户体验设计，助你打造用户喜爱的产品',
    followers: 89500,
    following: 156,
    posts: 423,
    verified: '产品专家',
    tags: ['产品设计', '用户体验', '产品思维', '交互设计']
  },
  {
    id: 2003,
    name: '数据科学家',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20scientist%20portrait%20avatar%20analytics%20machine%20learning%20expert&image_size=square',
    bio: '算法工程师出身，专注于机器学习和数据分析，用数据驱动决策，让数据说话',
    followers: 67800,
    following: 67,
    posts: 345,
    verified: '数据专家',
    tags: ['机器学习', 'Python', '数据分析', '人工智能']
  },
  {
    id: 2004,
    name: '全栈开发者',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20stack%20developer%20portrait%20avatar%20coding%20programmer%20expert&image_size=square',
    bio: '从前端到后端，从客户端到服务端，全栈开发实战经验分享，帮你成为全能程序员',
    followers: 156700,
    following: 234,
    posts: 892,
    verified: '全栈专家',
    tags: ['Node.js', 'Vue', 'React', 'MongoDB']
  },
  {
    id: 2005,
    name: '设计美学',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=design%20aesthetic%20portrait%20avatar%20creative%20artist%20ui%20designer&image_size=square',
    bio: '视觉设计师，专注于UI/UX设计和视觉美学，分享设计理念和实用技巧',
    followers: 78900,
    following: 123,
    posts: 256,
    verified: '设计专家',
    tags: ['UI设计', '视觉设计', 'Figma', '设计系统']
  },
  {
    id: 2006,
    name: '安全攻防',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cyber%20security%20expert%20portrait%20avatar%20hacker%20protection%20specialist&image_size=square',
    bio: '网络安全专家，专注于Web安全和渗透测试，教你如何保护你的应用和数据',
    followers: 45600,
    following: 45,
    posts: 178,
    verified: '安全专家',
    tags: ['网络安全', 'Web安全', '渗透测试', '安全防护']
  }
]

const userFollowing = {
  9999: []
}

const privateMessages = {}

const hotTopics = [
  {
    id: 3001,
    name: '前端技术',
    icon: '💻',
    description: '探讨前端开发的最新技术趋势、框架选型、性能优化等话题',
    heat: 156780,
    articleCount: 2345,
    tags: ['JavaScript', 'Vue', 'React', 'CSS', 'HTML'],
    color: '#009dd7',
    trending: true
  },
  {
    id: 3002,
    name: '人工智能',
    icon: '🤖',
    description: 'AI技术前沿动态、机器学习实战、大模型应用与发展趋势',
    heat: 234560,
    articleCount: 3456,
    tags: ['AI', '机器学习', '深度学习', '大模型', 'ChatGPT'],
    color: '#ff6b6b',
    trending: true
  },
  {
    id: 3003,
    name: '产品设计',
    icon: '🎨',
    description: '产品思维、用户体验设计、交互设计方法论与最佳实践',
    heat: 98760,
    articleCount: 1890,
    tags: ['产品经理', 'UX', 'UI', '交互设计', '用户研究'],
    color: '#52c41a',
    trending: false
  },
  {
    id: 3004,
    name: '编程语言',
    icon: '📝',
    description: '各种编程语言的特性对比、最佳实践、性能优化技巧',
    heat: 87650,
    articleCount: 1567,
    tags: ['TypeScript', 'Python', 'Go', 'Rust', 'Java'],
    color: '#faad14',
    trending: false
  },
  {
    id: 3005,
    name: '架构设计',
    icon: '🏗️',
    description: '系统架构设计、微服务、分布式系统、高可用架构实践',
    heat: 76540,
    articleCount: 1234,
    tags: ['微服务', '分布式', '高可用', '系统设计', 'DDD'],
    color: '#722ed1',
    trending: false
  },
  {
    id: 3006,
    name: '数据科学',
    icon: '📊',
    description: '数据分析、数据可视化、统计学、数据驱动决策',
    heat: 65430,
    articleCount: 987,
    tags: ['数据分析', 'Python', 'SQL', '可视化', '统计学'],
    color: '#13c2c2',
    trending: false
  },
  {
    id: 3007,
    name: 'DevOps',
    icon: '🔧',
    description: '持续集成、持续部署、容器化、云原生技术实践',
    heat: 54320,
    articleCount: 756,
    tags: ['Docker', 'Kubernetes', 'CI/CD', '云原生', '自动化'],
    color: '#eb2f96',
    trending: false
  },
  {
    id: 3008,
    name: '移动开发',
    icon: '📱',
    description: 'iOS、Android、Flutter、React Native跨平台开发',
    heat: 43210,
    articleCount: 543,
    tags: ['iOS', 'Android', 'Flutter', 'React Native', '小程序'],
    color: '#fa8c16',
    trending: false
  }
]

const topicSubscriptions = {
  9999: []
}

const topicArticles = {
  3001: [
    {
      id: 4001,
      title: 'Vue 3 组合式 API 深度解析',
      author: { id: 2001, name: '前端架构师', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=senior%20frontend%20architect%20portrait%20avatar%20professional%20tech%20expert&image_size=square' },
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vue%203%20composition%20api%20code%20tutorial%20banner&image_size=landscape_16_9',
      excerpt: '深入理解 Vue 3 组合式 API 的设计理念和最佳实践...',
      likes: 2345,
      comments: 156,
      publishTime: '2小时前',
      hot: true
    },
    {
      id: 4002,
      title: 'React 性能优化完全指南',
      author: { id: 2004, name: '全栈开发者', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20stack%20developer%20portrait%20avatar%20coding%20programmer%20expert&image_size=square' },
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=react%20performance%20optimization%20code%20analysis&image_size=landscape_16_9',
      excerpt: '从渲染原理到实践技巧，全面提升 React 应用性能...',
      likes: 1876,
      comments: 98,
      publishTime: '5小时前',
      hot: false
    }
  ],
  3002: [
    {
      id: 4003,
      title: '大模型时代的程序员生存指南',
      author: { id: 2003, name: '数据科学家', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20scientist%20portrait%20avatar%20analytics%20machine%20learning%20expert&image_size=square' },
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ai%20large%20model%20programmer%20future%20technology&image_size=landscape_16_9',
      excerpt: 'AI 崛起，程序员该如何转型和提升自己...',
      likes: 5678,
      comments: 456,
      publishTime: '1天前',
      hot: true
    }
  ],
  3003: [
    {
      id: 4004,
      title: '优秀产品经理的思维模型',
      author: { id: 2002, name: '产品思维', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20manager%20thinker%20portrait%20avatar%20creative%20designer&image_size=square' },
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20thinking%20mindset%20framework%20methodology&image_size=landscape_16_9',
      excerpt: '从用户思维到数据思维，构建产品经理的核心能力...',
      likes: 3456,
      comments: 234,
      publishTime: '2天前',
      hot: true
    }
  ]
}

const articleLikes = {}
const articleComments = {}

export const mockPremiumAuthors = premiumAuthors
export const mockUserFollowing = userFollowing
export const mockPrivateMessages = privateMessages
export const mockHotTopics = hotTopics
export const mockTopicSubscriptions = topicSubscriptions
export const mockTopicArticles = topicArticles
export const mockArticleLikes = articleLikes
export const mockArticleComments = articleComments

const readingHistory = {
  9999: [
    {
      id: 9712634,
      title: '设计语言的演变：从拟物化到扁平化再到现在',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20design%20language%20evolution%20colorful%20ui%20elements&image_size=square'],
      type: 0,
      ga_prefix: '050115',
      readAt: '2026-05-01 15:30:00',
      scrollPosition: 200,
      readingDuration: 125
    },
    {
      id: 9712628,
      title: '深入理解 JavaScript 异步编程模型',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=javascript%20code%20asynchronous%20programming%20concept%20visualization&image_size=square'],
      type: 0,
      ga_prefix: '050114',
      readAt: '2026-05-01 14:20:00',
      scrollPosition: 350,
      readingDuration: 180
    },
    {
      id: 9712618,
      title: 'Vue 3 组合式 API 最佳实践指南',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vue%203%20composition%20api%20code%20screen%20programming%20blue%20theme&image_size=square'],
      type: 0,
      ga_prefix: '050113',
      readAt: '2026-04-30 18:45:00',
      scrollPosition: 150,
      readingDuration: 210
    },
    {
      id: 9712609,
      title: '前端性能优化：从理论到实践',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=web%20performance%20optimization%20speedometer%20fast%20loading&image_size=square'],
      type: 0,
      ga_prefix: '050112',
      readAt: '2026-04-30 16:30:00',
      scrollPosition: 400,
      readingDuration: 150
    },
    {
      id: 9712600,
      title: 'TypeScript 类型体操入门教程',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=typescript%20type%20system%20code%20editor%20syntax%20highlighting&image_size=square'],
      type: 0,
      ga_prefix: '050111',
      readAt: '2026-04-29 10:15:00',
      scrollPosition: 80,
      readingDuration: 90
    },
    {
      id: 9712590,
      title: 'React Hooks 深度解析与实战技巧',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=react%20hooks%20code%20snippet%20programming%20yellow%20theme&image_size=square'],
      type: 0,
      ga_prefix: '043015',
      readAt: '2026-04-28 14:00:00',
      scrollPosition: 250,
      readingDuration: 195
    },
    {
      id: 9712585,
      title: 'CSS Grid vs Flexbox：布局方案对比',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=css%20grid%20flexbox%20layout%20design%20comparison%20visual&image_size=square'],
      type: 0,
      ga_prefix: '043014',
      readAt: '2026-04-27 11:30:00',
      scrollPosition: 100,
      readingDuration: 160
    }
  ]
}

const recentReading = {
  9999: [
    {
      id: 9712634,
      title: '设计语言的演变：从拟物化到扁平化再到现在',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20design%20language%20evolution%20colorful%20ui%20elements&image_size=square'],
      type: 0,
      ga_prefix: '050115',
      readAt: '2026-05-01 15:30:00',
      scrollPosition: 200,
      readingDuration: 125,
      readProgress: 35
    },
    {
      id: 9712628,
      title: '深入理解 JavaScript 异步编程模型',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=javascript%20code%20asynchronous%20programming%20concept%20visualization&image_size=square'],
      type: 0,
      ga_prefix: '050114',
      readAt: '2026-05-01 14:20:00',
      scrollPosition: 350,
      readingDuration: 180,
      readProgress: 60
    },
    {
      id: 9712618,
      title: 'Vue 3 组合式 API 最佳实践指南',
      images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vue%203%20composition%20api%20code%20screen%20programming%20blue%20theme&image_size=square'],
      type: 0,
      ga_prefix: '050113',
      readAt: '2026-04-30 18:45:00',
      scrollPosition: 150,
      readingDuration: 210,
      readProgress: 25
    }
  ]
}

const readingStatistics = {
  9999: {
    weeklyReadCount: 12,
    weeklyReadDuration: 2400,
    totalReadCount: 156,
    totalReadDuration: 42300,
    dailyStats: {
      '2026-04-26': { count: 1, duration: 120 },
      '2026-04-27': { count: 2, duration: 340 },
      '2026-04-28': { count: 1, duration: 195 },
      '2026-04-29': { count: 1, duration: 90 },
      '2026-04-30': { count: 2, duration: 360 },
      '2026-05-01': { count: 2, duration: 305 },
      '2026-05-02': { count: 3, duration: 990 }
    },
    categoryStats: {
      '技术': 85,
      '设计': 45,
      '产品': 26
    },
    avgReadDurationPerArticle: 270,
    mostActiveTimeSlot: '晚上 8-10 点'
  }
}

export const mockReadingHistory = readingHistory
export const mockRecentReading = recentReading
export const mockReadingStatistics = readingStatistics

const notifications = {
  9999: [
    {
      id: 1001,
      type: 'interaction',
      subtype: 'comment',
      title: '新评论',
      content: '用户 "JavaScript 大师" 评论了你的文章',
      source: {
        id: 9712634,
        type: 'story',
        title: '设计语言的演变：从拟物化到扁平化再到现在',
        author: '前端小达人'
      },
      fromUser: {
        id: 1002,
        name: 'JavaScript 大师',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=senior%20software%20engineer%20portrait%20avatar%20coding%20expert&image_size=square'
      },
      time: '2026-05-03 14:30:00',
      isRead: false
    },
    {
      id: 1002,
      type: 'interaction',
      subtype: 'like',
      title: '获得点赞',
      content: '用户 "Vue 核心开发者" 点赞了你的文章',
      source: {
        id: 9712628,
        type: 'story',
        title: '深入理解 JavaScript 异步编程模型',
        author: '我的账号'
      },
      fromUser: {
        id: 1003,
        name: 'Vue 核心开发者',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20talented%20developer%20portrait%20avatar%20vue%20framework&image_size=square'
      },
      time: '2026-05-03 12:15:00',
      isRead: false
    },
    {
      id: 1003,
      type: 'interaction',
      subtype: 'follow',
      title: '新关注',
      content: '用户 "性能优化专家" 关注了你',
      source: null,
      fromUser: {
        id: 1004,
        name: '性能优化专家',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=expert%20engineer%20portrait%20avatar%20performance%20optimization&image_size=square'
      },
      time: '2026-05-02 18:45:00',
      isRead: false
    },
    {
      id: 1004,
      type: 'interaction',
      subtype: 'comment_reply',
      title: '收到回复',
      content: '用户 "TypeScript 布道者" 回复了你的评论',
      source: {
        id: 9712618,
        type: 'story',
        title: 'Vue 3 组合式 API 最佳实践指南',
        author: 'Vue 核心开发者'
      },
      fromUser: {
        id: 1005,
        name: 'TypeScript 布道者',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tech%20evangelist%20portrait%20avatar%20typescript%20programming&image_size=square'
      },
      time: '2026-05-02 15:20:00',
      isRead: true
    },
    {
      id: 1005,
      type: 'platform',
      subtype: 'version',
      title: '版本更新',
      content: '知乎日报 v2.5.0 版本已发布，新增了消息通知功能和性能优化',
      source: null,
      fromUser: null,
      time: '2026-05-01 10:00:00',
      isRead: false
    },
    {
      id: 1006,
      type: 'platform',
      subtype: 'activity',
      title: '活动上线',
      content: '「技术创作者计划」活动已上线，参与投稿赢取丰厚奖励',
      source: {
        id: 'activity_1',
        type: 'activity',
        title: '技术创作者计划'
      },
      fromUser: null,
      time: '2026-04-28 09:30:00',
      isRead: true
    },
    {
      id: 1007,
      type: 'platform',
      subtype: 'content',
      title: '内容调整',
      content: '你之前浏览的文章 "React Hooks 深度解析" 已被作者更新',
      source: {
        id: 9712590,
        type: 'story',
        title: 'React Hooks 深度解析与实战技巧',
        author: '前端小达人'
      },
      fromUser: null,
      time: '2026-04-27 16:00:00',
      isRead: true
    },
    {
      id: 1008,
      type: 'subscription',
      subtype: 'author',
      title: '关注作者更新',
      content: '你关注的作者 "前端架构师" 发布了新文章',
      source: {
        id: 9800001,
        type: 'story',
        title: '2026年最值得关注的十大前端技术趋势',
        author: '前端架构师'
      },
      fromUser: {
        id: 2001,
        name: '前端架构师',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=senior%20frontend%20architect%20portrait%20avatar%20professional%20tech%20expert&image_size=square'
      },
      time: '2026-05-03 09:00:00',
      isRead: false
    },
    {
      id: 1009,
      type: 'subscription',
      subtype: 'topic',
      title: '话题更新',
      content: '你订阅的话题 "前端技术" 有了新的热门文章',
      source: {
        id: 3001,
        type: 'topic',
        title: '前端技术'
      },
      fromUser: null,
      time: '2026-05-02 20:30:00',
      isRead: true
    },
    {
      id: 1010,
      type: 'subscription',
      subtype: 'author',
      title: '关注作者更新',
      content: '你关注的作者 "全栈开发者" 发布了新文章',
      source: {
        id: 9800002,
        type: 'story',
        title: 'AI大模型爆发式增长，程序员该如何应对？',
        author: '全栈开发者'
      },
      fromUser: {
        id: 2004,
        name: '全栈开发者',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20stack%20developer%20portrait%20avatar%20coding%20programmer%20expert&image_size=square'
      },
      time: '2026-05-01 14:20:00',
      isRead: true
    }
  ]
}

export const mockNotifications = notifications
