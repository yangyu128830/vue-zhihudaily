import { 
  mockLatest, 
  mockBeforeList, 
  mockDetails, 
  mockUsers, 
  mockCurrentUser, 
  mockStoryAuthorMap, 
  mockLikes, 
  mockFavorites, 
  mockComments,
  mockUserPosts,
  mockUserLikedStories,
  mockUserFavoritedStories
} from './mockData'

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

let beforeIndex = 0

export const fetchLatest = () => {
  return delay().then(() => {
    beforeIndex = 0
    return {
      data: mockLatest
    }
  })
}

export const fetchBefore = (date) => {
  return delay().then(() => {
    if (beforeIndex < mockBeforeList.length) {
      const data = mockBeforeList[beforeIndex]
      beforeIndex++
      return { data }
    }
    return { data: { date, stories: [] } }
  })
}

export const fetchDetail = (id) => {
  return delay().then(() => {
    const detail = mockDetails[id]
    if (detail) {
      return { data: detail }
    }
    return {
      data: {
        body: '<div class="content"><h2>文章详情</h2><p>这是 ID 为 ' + id + ' 的文章内容。</p></div>',
        image_source: 'Mock Data',
        title: '文章标题 ' + id,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=abstract%20article%20banner%20gradient%20blue&image_size=landscape_16_9',
        share_url: 'http://daily.zhihu.com/story/' + id,
        js: [],
        ga_prefix: '000000',
        images: [],
        type: 0,
        id: id,
        css: []
      }
    }
  })
}

export const fetchUser = (userId) => {
  return delay().then(() => {
    const user = mockUsers[userId]
    if (user) {
      return { data: user }
    }
    return {
      data: {
        id: userId,
        name: '未知用户',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20placeholder&image_size=square',
        bio: '暂无简介',
        followers: 0,
        following: 0,
        posts: 0
      }
    }
  })
}

export const fetchCurrentUser = () => {
  return delay().then(() => {
    return { data: mockCurrentUser }
  })
}

export const fetchStoryAuthor = (storyId) => {
  return delay().then(() => {
    const userId = mockStoryAuthorMap[storyId]
    if (userId) {
      const user = mockUsers[userId]
      if (user) {
        return { data: user }
      }
    }
    return {
      data: {
        id: 0,
        name: '匿名作者',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anonymous%20author%20avatar&image_size=square',
        bio: '神秘作者'
      }
    }
  })
}

export const fetchLikes = (storyId) => {
  return delay().then(() => {
    const likes = mockLikes[storyId] || { count: 0, users: [] }
    return { data: likes }
  })
}

export const fetchFavorites = (storyId) => {
  return delay().then(() => {
    const favorites = mockFavorites[storyId] || { count: 0, users: [] }
    return { data: favorites }
  })
}

export const fetchComments = (storyId) => {
  return delay().then(() => {
    const comments = mockComments[storyId] || []
    return { data: comments }
  })
}

export const toggleLike = (storyId, userId) => {
  return delay().then(() => {
    if (!mockLikes[storyId]) {
      mockLikes[storyId] = { count: 0, users: [] }
    }
    const index = mockLikes[storyId].users.indexOf(userId)
    if (index > -1) {
      mockLikes[storyId].users.splice(index, 1)
      mockLikes[storyId].count--
      return { data: { liked: false, count: mockLikes[storyId].count } }
    } else {
      mockLikes[storyId].users.push(userId)
      mockLikes[storyId].count++
      return { data: { liked: true, count: mockLikes[storyId].count } }
    }
  })
}

export const toggleFavorite = (storyId, userId) => {
  return delay().then(() => {
    if (!mockFavorites[storyId]) {
      mockFavorites[storyId] = { count: 0, users: [] }
    }
    const index = mockFavorites[storyId].users.indexOf(userId)
    if (index > -1) {
      mockFavorites[storyId].users.splice(index, 1)
      mockFavorites[storyId].count--
      return { data: { favorited: false, count: mockFavorites[storyId].count } }
    } else {
      mockFavorites[storyId].users.push(userId)
      mockFavorites[storyId].count++
      return { data: { favorited: true, count: mockFavorites[storyId].count } }
    }
  })
}

export const addComment = (storyId, comment) => {
  return delay().then(() => {
    if (!mockComments[storyId]) {
      mockComments[storyId] = []
    }
    const newComment = {
      id: mockComments[storyId].length + 1,
      userId: comment.userId,
      userName: comment.userName,
      userAvatar: comment.userAvatar,
      content: comment.content,
      time: comment.time || new Date().toLocaleString(),
      likes: 0
    }
    mockComments[storyId].push(newComment)
    return { data: newComment }
  })
}

export const fetchUserPosts = (userId) => {
  return delay().then(() => {
    const postIds = mockUserPosts[userId] || []
    const posts = postIds.map(id => {
      const detail = mockDetails[id]
      if (detail) {
        return detail
      }
      return null
    }).filter(Boolean)
    return { data: posts }
  })
}

export const fetchUserLikedStories = (userId) => {
  return delay().then(() => {
    const storyIds = mockUserLikedStories[userId] || []
    const stories = storyIds.map(id => {
      const detail = mockDetails[id]
      if (detail) {
        return detail
      }
      return null
    }).filter(Boolean)
    return { data: stories }
  })
}

export const fetchUserFavoritedStories = (userId) => {
  return delay().then(() => {
    const storyIds = mockUserFavoritedStories[userId] || []
    const stories = storyIds.map(id => {
      const detail = mockDetails[id]
      if (detail) {
        return detail
      }
      return null
    }).filter(Boolean)
    return { data: stories }
  })
}
