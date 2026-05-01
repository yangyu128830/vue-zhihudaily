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
