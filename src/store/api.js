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
  mockUserFavoritedStories,
  mockHotNewsOverall,
  mockHotNewsTech,
  mockHotNewsEntertainment,
  mockHotNewsSociety,
  mockHotNewsDetails,
  mockBlackList,
  mockNotInterested,
  mockPremiumAuthors,
  mockUserFollowing,
  mockPrivateMessages,
  mockHotTopics,
  mockTopicSubscriptions,
  mockTopicArticles,
  mockArticleLikes,
  mockArticleComments,
  mockReadingHistory,
  mockRecentReading,
  mockReadingStatistics,
  mockNotifications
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
    const detail = mockDetails[id] || mockHotNewsDetails[id]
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

export const fetchHotNews = (category = 'all') => {
  return delay().then(() => {
    let data
    switch (category) {
      case 'tech':
        data = mockHotNewsTech
        break
      case 'entertainment':
        data = mockHotNewsEntertainment
        break
      case 'society':
        data = mockHotNewsSociety
        break
      default:
        data = mockHotNewsOverall
    }
    const filteredData = data.filter(item => 
      !mockBlackList.includes(item.id) && 
      !mockNotInterested.includes(item.id)
    )
    return { data: filteredData }
  })
}

export const fetchHotNewsDetail = (id) => {
  return delay().then(() => {
    const detail = mockHotNewsDetails[id] || mockDetails[id]
    if (detail) {
      return { data: detail }
    }
    return {
      data: {
        body: '<div class="content"><h2>新闻详情</h2><p>这是 ID 为 ' + id + ' 的新闻内容。</p></div>',
        image_source: 'Mock Data',
        title: '新闻标题 ' + id,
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

export const searchNews = (keyword) => {
  return delay().then(() => {
    const hotNewsList = []
      .concat(mockHotNewsOverall)
      .concat(mockHotNewsTech)
      .concat(mockHotNewsEntertainment)
      .concat(mockHotNewsSociety)
      .filter((news, index, self) => 
        index === self.findIndex(n => n.id === news.id)
      )
    
    const homeStories = []
      .concat(mockLatest.stories || [])
      .concat(mockLatest.top_stories || [])
    
    mockBeforeList.forEach(day => {
      if (day.stories) {
        homeStories.push(...day.stories)
      }
    })
    
    const homeNews = homeStories.map(story => ({
      ...story,
      category: '推荐',
      hotScore: Math.floor(Math.random() * 50000) + 10000,
      trend: 'up'
    })).filter((news, index, self) => 
      index === self.findIndex(n => n.id === news.id)
    )
    
    const allNews = []
      .concat(hotNewsList)
      .concat(homeNews)
      .filter((news, index, self) => 
        index === self.findIndex(n => n.id === news.id)
      )
    
    const results = allNews.filter(news => 
      news.title.toLowerCase().includes(keyword.toLowerCase()) ||
      (news.category && news.category.toLowerCase().includes(keyword.toLowerCase()))
    ).filter(item => 
      !mockBlackList.includes(item.id) && 
      !mockNotInterested.includes(item.id)
    ).sort((a, b) => b.hotScore - a.hotScore)
    
    return { data: results }
  })
}

export const addToBlackList = (newsId) => {
  return delay().then(() => {
    if (!mockBlackList.includes(newsId)) {
      mockBlackList.push(newsId)
    }
    return { data: { success: true, blackList: [...mockBlackList] } }
  })
}

export const addToNotInterested = (newsId) => {
  return delay().then(() => {
    if (!mockNotInterested.includes(newsId)) {
      mockNotInterested.push(newsId)
    }
    return { data: { success: true, notInterested: [...mockNotInterested] } }
  })
}

export const reportNews = (newsId, reason) => {
  return delay().then(() => {
    console.log(`新闻 ${newsId} 已被举报，原因：${reason}`)
    return { data: { success: true, message: '举报已提交，感谢您的反馈' } }
  })
}

export const fetchPremiumAuthors = () => {
  return delay().then(() => {
    const userFollowing = mockUserFollowing[mockCurrentUser.id] || []
    const authors = mockPremiumAuthors.map(author => ({
      ...author,
      isFollowing: userFollowing.indexOf(author.id) > -1
    }))
    return { data: authors }
  })
}

export const toggleFollow = (authorId, userId) => {
  return delay().then(() => {
    if (!mockUserFollowing[userId]) {
      mockUserFollowing[userId] = []
    }
    const index = mockUserFollowing[userId].indexOf(authorId)
    if (index > -1) {
      mockUserFollowing[userId].splice(index, 1)
      return { data: { following: false, message: '已取消关注' } }
    } else {
      mockUserFollowing[userId].push(authorId)
      return { data: { following: true, message: '关注成功' } }
    }
  })
}

export const sendPrivateMessage = (toUserId, fromUserId, content) => {
  return delay().then(() => {
    const followingList = mockUserFollowing[toUserId] || []
    const isFollowingBack = followingList.indexOf(fromUserId) > -1
    const messageKey = [fromUserId, toUserId].sort().join('_')
    
    if (!mockPrivateMessages[messageKey]) {
      mockPrivateMessages[messageKey] = []
    }
    
    const userMessages = mockPrivateMessages[messageKey].filter(
      msg => msg.from === fromUserId
    )
    
    if (!isFollowingBack && userMessages.length >= 1) {
      return Promise.reject(new Error('对方未关注你，只能发送一条私信'))
    }
    
    const message = {
      id: Date.now(),
      from: fromUserId,
      to: toUserId,
      content,
      time: new Date().toLocaleString(),
      read: false
    }
    
    mockPrivateMessages[messageKey].push(message)
    return { data: { success: true, message: '发送成功' } }
  })
}

export const fetchHotTopics = () => {
  return delay().then(() => {
    const subscriptions = mockTopicSubscriptions[mockCurrentUser.id] || []
    const topics = mockHotTopics.map(topic => ({
      ...topic,
      isSubscribed: subscriptions.indexOf(topic.id) > -1
    }))
    return { data: topics }
  })
}

export const toggleTopicSubscription = (topicId, userId) => {
  return delay().then(() => {
    if (!mockTopicSubscriptions[userId]) {
      mockTopicSubscriptions[userId] = []
    }
    const index = mockTopicSubscriptions[userId].indexOf(topicId)
    if (index > -1) {
      mockTopicSubscriptions[userId].splice(index, 1)
      return { data: { subscribed: false, message: '已取消订阅' } }
    } else {
      mockTopicSubscriptions[userId].push(topicId)
      return { data: { subscribed: true, message: '订阅成功' } }
    }
  })
}

export const fetchTopicArticles = (topicId) => {
  return delay().then(() => {
    const articles = mockTopicArticles[topicId] || []
    const articlesWithLikeStatus = articles.map(article => {
      var likeData = mockArticleLikes[article.id] || { count: article.likes, users: [] }
      var isLiked = likeData.users && likeData.users.indexOf(mockCurrentUser.id) > -1
      return {
        ...article,
        isLiked: isLiked,
        currentLikes: likeData.count,
        comments: mockArticleComments[article.id] || []
      }
    })
    return { data: articlesWithLikeStatus }
  })
}

export const toggleArticleLike = (articleId, userId) => {
  return delay().then(() => {
    if (!mockArticleLikes[articleId]) {
      var allArticles = Object.values(mockTopicArticles).reduce(function (acc, arr) {
        return acc.concat(arr)
      }, [])
      var article = allArticles.find(function (a) { return a.id === articleId })
      mockArticleLikes[articleId] = {
        count: article && article.likes ? article.likes : 0,
        users: []
      }
    }
    const index = mockArticleLikes[articleId].users.indexOf(userId)
    if (index > -1) {
      mockArticleLikes[articleId].users.splice(index, 1)
      mockArticleLikes[articleId].count--
      return { data: { liked: false, count: mockArticleLikes[articleId].count } }
    } else {
      mockArticleLikes[articleId].users.push(userId)
      mockArticleLikes[articleId].count++
      return { data: { liked: true, count: mockArticleLikes[articleId].count } }
    }
  })
}

export const addArticleComment = (articleId, comment) => {
  return delay().then(() => {
    if (!mockArticleComments[articleId]) {
      mockArticleComments[articleId] = []
    }
    const newComment = {
      id: Date.now(),
      userId: comment.userId,
      userName: comment.userName,
      userAvatar: comment.userAvatar,
      content: comment.content,
      time: comment.time || new Date().toLocaleString(),
      likes: 0
    }
    mockArticleComments[articleId].push(newComment)
    return { data: newComment }
  })
}

export const fetchReadingHistory = (userId) => {
  return delay().then(() => {
    const history = mockReadingHistory[userId] || []
    const sortedHistory = [...history].sort((a, b) => {
      return new Date(b.readAt) - new Date(a.readAt)
    })
    return { data: sortedHistory }
  })
}

export const fetchRecentReading = (userId) => {
  return delay().then(() => {
    const recent = mockRecentReading[userId] || []
    const sortedRecent = [...recent].sort((a, b) => {
      return new Date(b.readAt) - new Date(a.readAt)
    })
    return { data: sortedRecent }
  })
}

export const fetchReadingStatistics = (userId) => {
  return delay().then(() => {
    const stats = mockReadingStatistics[userId] || {
      weeklyReadCount: 0,
      weeklyReadDuration: 0,
      totalReadCount: 0,
      totalReadDuration: 0,
      dailyStats: {},
      categoryStats: {},
      avgReadDurationPerArticle: 0,
      mostActiveTimeSlot: '-'
    }
    return { data: stats }
  })
}

export const recordReadingProgress = ({ userId, storyId, scrollPosition, readingDuration }) => {
  return delay().then(() => {
    if (!mockReadingHistory[userId]) {
      mockReadingHistory[userId] = []
    }
    if (!mockRecentReading[userId]) {
      mockRecentReading[userId] = []
    }
    
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19)
    
    let detail = mockDetails[storyId] || mockHotNewsDetails[storyId]
    if (!detail) {
      detail = {
        id: storyId,
        title: '文章 ' + storyId,
        images: [],
        ga_prefix: ''
      }
    }
    
    const existingHistoryIndex = mockReadingHistory[userId].findIndex(item => item.id === storyId)
    const historyItem = {
      id: storyId,
      title: detail.title,
      images: detail.images || [],
      type: detail.type || 0,
      ga_prefix: detail.ga_prefix || '',
      readAt: now,
      scrollPosition: scrollPosition || 0,
      readingDuration: readingDuration || 0
    }
    
    if (existingHistoryIndex > -1) {
      const existingItem = mockReadingHistory[userId][existingHistoryIndex]
      historyItem.readingDuration = existingItem.readingDuration + readingDuration
      mockReadingHistory[userId][existingHistoryIndex] = historyItem
    } else {
      mockReadingHistory[userId].unshift(historyItem)
    }
    
    const existingRecentIndex = mockRecentReading[userId].findIndex(item => item.id === storyId)
    const recentItem = {
      ...historyItem,
      readProgress: Math.min(100, Math.floor(scrollPosition / 10))
    }
    
    if (existingRecentIndex > -1) {
      mockRecentReading[userId][existingRecentIndex] = recentItem
    } else {
      mockRecentReading[userId].unshift(recentItem)
      if (mockRecentReading[userId].length > 10) {
        mockRecentReading[userId] = mockRecentReading[userId].slice(0, 10)
      }
    }
    
    const updateStatistics = (userId, duration) => {
      if (!mockReadingStatistics[userId]) {
        mockReadingStatistics[userId] = {
          weeklyReadCount: 0,
          weeklyReadDuration: 0,
          totalReadCount: 0,
          totalReadDuration: 0,
          dailyStats: {},
          categoryStats: {},
          avgReadDurationPerArticle: 0,
          mostActiveTimeSlot: '-'
        }
      }
      
      const today = new Date().toISOString().slice(0, 10)
      const stats = mockReadingStatistics[userId]
      
      if (!stats.dailyStats[today]) {
        stats.dailyStats[today] = { count: 0, duration: 0 }
      }
      stats.dailyStats[today].count++
      stats.dailyStats[today].duration += duration
      
      stats.totalReadCount++
      stats.totalReadDuration += duration
      
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      const weekAgoStr = weekAgo.toISOString().slice(0, 10)
      
      let weeklyCount = 0
      let weeklyDuration = 0
      Object.entries(stats.dailyStats).forEach(([date, data]) => {
        if (date >= weekAgoStr) {
          weeklyCount += data.count
          weeklyDuration += data.duration
        }
      })
      stats.weeklyReadCount = weeklyCount
      stats.weeklyReadDuration = weeklyDuration
      
      if (stats.totalReadCount > 0) {
        stats.avgReadDurationPerArticle = Math.floor(stats.totalReadDuration / stats.totalReadCount)
      }
    }
    
    updateStatistics(userId, readingDuration)
    
    return { data: { success: true, message: '阅读进度已记录' } }
  })
}

export const batchDeleteReadingHistory = (userId, storyIds) => {
  return delay().then(() => {
    if (mockReadingHistory[userId]) {
      mockReadingHistory[userId] = mockReadingHistory[userId].filter(
        item => !storyIds.includes(item.id)
      )
    }
    if (mockRecentReading[userId]) {
      mockRecentReading[userId] = mockRecentReading[userId].filter(
        item => !storyIds.includes(item.id)
      )
    }
    return { data: { success: true, deletedCount: storyIds.length } }
  })
}

export const batchDeleteLikes = (userId, storyIds) => {
  return delay().then(() => {
    if (mockUserLikedStories[userId]) {
      mockUserLikedStories[userId] = mockUserLikedStories[userId].filter(
        id => !storyIds.includes(id)
      )
    }
    
    storyIds.forEach(storyId => {
      if (mockLikes[storyId]) {
        const index = mockLikes[storyId].users.indexOf(userId)
        if (index > -1) {
          mockLikes[storyId].users.splice(index, 1)
          mockLikes[storyId].count--
        }
      }
    })
    
    return { data: { success: true, deletedCount: storyIds.length } }
  })
}

export const batchDeleteFavorites = (userId, storyIds) => {
  return delay().then(() => {
    if (mockUserFavoritedStories[userId]) {
      mockUserFavoritedStories[userId] = mockUserFavoritedStories[userId].filter(
        id => !storyIds.includes(id)
      )
    }
    
    storyIds.forEach(storyId => {
      if (mockFavorites[storyId]) {
        const index = mockFavorites[storyId].users.indexOf(userId)
        if (index > -1) {
          mockFavorites[storyId].users.splice(index, 1)
          mockFavorites[storyId].count--
        }
      }
    })
    
    return { data: { success: true, deletedCount: storyIds.length } }
  })
}

export const fetchNotifications = (userId) => {
  return delay().then(() => {
    const notifications = mockNotifications[userId] || []
    const sortedNotifications = [...notifications].sort((a, b) => {
      return new Date(b.time) - new Date(a.time)
    })
    return { data: sortedNotifications }
  })
}

export const fetchNotificationsByType = (userId, type) => {
  return delay().then(() => {
    const allNotifications = mockNotifications[userId] || []
    const filteredNotifications = allNotifications.filter(n => n.type === type)
    const sortedNotifications = [...filteredNotifications].sort((a, b) => {
      return new Date(b.time) - new Date(a.time)
    })
    return { data: sortedNotifications }
  })
}

export const markNotificationAsRead = (userId, notificationId) => {
  return delay().then(() => {
    const notifications = mockNotifications[userId] || []
    const notification = notifications.find(n => n.id === notificationId)
    if (notification) {
      notification.isRead = true
    }
    return { data: { success: true, message: '已标记为已读' } }
  })
}

export const markAllNotificationsAsRead = (userId) => {
  return delay().then(() => {
    const notifications = mockNotifications[userId] || []
    notifications.forEach(n => {
      n.isRead = true
    })
    return { data: { success: true, message: '所有通知已标记为已读' } }
  })
}

export const markNotificationsAsReadByType = (userId, type) => {
  return delay().then(() => {
    const notifications = mockNotifications[userId] || []
    notifications.forEach(n => {
      if (n.type === type) {
        n.isRead = true
      }
    })
    return { data: { success: true, message: `${type}类通知已标记为已读` } }
  })
}

export const deleteNotification = (userId, notificationId) => {
  return delay().then(() => {
    if (mockNotifications[userId]) {
      mockNotifications[userId] = mockNotifications[userId].filter(n => n.id !== notificationId)
    }
    return { data: { success: true, message: '通知已删除' } }
  })
}
