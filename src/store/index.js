import Vue from 'vue'
import Vuex from 'vuex'
import * as api from './api'

Vue.use(Vuex)

const store = new Vuex.Store({
  state: {
    list: [],
    detail: {},
    currentUser: null,
    userProfile: null,
    storyAuthor: null,
    likes: { count: 0, users: [] },
    favorites: { count: 0, users: [] },
    comments: [],
    userPosts: [],
    userLikedStories: [],
    userFavoritedStories: [],
    isLiked: false,
    isFavorited: false,
    hotNews: [],
    hotNewsCategory: 'all',
    searchKeyword: '',
    searchResults: [],
    blackList: [],
    notInterestedList: [],
    rightClickMenu: {
      visible: false,
      x: 0,
      y: 0,
      news: null
    },
    readingTheme: 'light',
    fontSizeLevel: 2,
    readingSettingsPanelVisible: false,
    premiumAuthors: [],
    hotTopics: [],
    topicArticles: [],
    activeTopic: null,
    showMessageModal: false,
    messageTargetUser: null,
    readingHistory: [],
    readingStatistics: null,
    recentReading: [],
    batchSelectionMode: false,
    selectedItems: [],
    notifications: [],
    activeNotificationType: 'all'
  },
  getters: {
    unreadNotificationCount: function (state) {
      return state.notifications.filter(n => !n.isRead).length
    },
    interactionNotifications: function (state) {
      return state.notifications.filter(n => n.type === 'interaction')
    },
    platformNotifications: function (state) {
      return state.notifications.filter(n => n.type === 'platform')
    },
    subscriptionNotifications: function (state) {
      return state.notifications.filter(n => n.type === 'subscription')
    },
    unreadInteractionCount: function (state) {
      return state.notifications.filter(n => n.type === 'interaction' && !n.isRead).length
    },
    unreadPlatformCount: function (state) {
      return state.notifications.filter(n => n.type === 'platform' && !n.isRead).length
    },
    unreadSubscriptionCount: function (state) {
      return state.notifications.filter(n => n.type === 'subscription' && !n.isRead).length
    }
  },
  actions: {

    FETCH_LATEST ({ commit, state }) {
      return api.fetchLatest()
        .then(({data}) => {
          commit('SET_LIST', [ data ])
        })
    },

    FETCH_BEFORE ({ commit, state }) {
      const latest = state.list[state.list.length - 1]
      if (!latest) {
        return Promise.reject()
      }
      return api.fetchBefore(latest.date)
        .then(({data}) => {
          commit('SET_LIST', [ ...state.list, data ])
        })
    },

    FETCH_DETAIL ({ commit, state }, id) {
      return api.fetchDetail(id)
        .then(({data}) => {
          commit('SET_DETAIL', data)
        })
    },

    FETCH_CURRENT_USER ({ commit, state }) {
      return api.fetchCurrentUser()
        .then(({data}) => {
          commit('SET_CURRENT_USER', data)
        })
    },

    FETCH_USER ({ commit, state }, userId) {
      return api.fetchUser(userId)
        .then(({data}) => {
          commit('SET_USER_PROFILE', data)
        })
    },

    FETCH_STORY_AUTHOR ({ commit, state }, storyId) {
      return api.fetchStoryAuthor(storyId)
        .then(({data}) => {
          commit('SET_STORY_AUTHOR', data)
        })
    },

    FETCH_LIKES ({ commit, state }, storyId) {
      return api.fetchLikes(storyId)
        .then(({data}) => {
          commit('SET_LIKES', data)
          if (state.currentUser) {
            commit('SET_IS_LIKED', data.users.includes(state.currentUser.id))
          }
        })
    },

    FETCH_FAVORITES ({ commit, state }, storyId) {
      return api.fetchFavorites(storyId)
        .then(({data}) => {
          commit('SET_FAVORITES', data)
          if (state.currentUser) {
            commit('SET_IS_FAVORITED', data.users.includes(state.currentUser.id))
          }
        })
    },

    FETCH_COMMENTS ({ commit, state }, storyId) {
      return api.fetchComments(storyId)
        .then(({data}) => {
          commit('SET_COMMENTS', data)
        })
    },

    TOGGLE_LIKE ({ commit, state }, storyId) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.toggleLike(storyId, state.currentUser.id)
        .then(({data}) => {
          commit('SET_IS_LIKED', data.liked)
          commit('UPDATE_LIKES_COUNT', data.count)
        })
    },

    TOGGLE_FAVORITE ({ commit, state }, storyId) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.toggleFavorite(storyId, state.currentUser.id)
        .then(({data}) => {
          commit('SET_IS_FAVORITED', data.favorited)
          commit('UPDATE_FAVORITES_COUNT', data.count)
        })
    },

    ADD_COMMENT ({ commit, state }, { storyId, content }) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      const comment = {
        userId: state.currentUser.id,
        userName: state.currentUser.name,
        userAvatar: state.currentUser.avatar,
        content: content,
        time: new Date().toLocaleString()
      }
      return api.addComment(storyId, comment)
        .then(({data}) => {
          commit('ADD_COMMENT', data)
        })
    },

    FETCH_USER_POSTS ({ commit, state }, userId) {
      return api.fetchUserPosts(userId)
        .then(({data}) => {
          commit('SET_USER_POSTS', data)
        })
    },

    FETCH_USER_LIKED_STORIES ({ commit, state }, userId) {
      return api.fetchUserLikedStories(userId)
        .then(({data}) => {
          commit('SET_USER_LIKED_STORIES', data)
        })
    },

    FETCH_USER_FAVORITED_STORIES ({ commit, state }, userId) {
      return api.fetchUserFavoritedStories(userId)
        .then(({data}) => {
          commit('SET_USER_FAVORITED_STORIES', data)
        })
    },

    FETCH_HOT_NEWS ({ commit, state }, category) {
      const cat = category || state.hotNewsCategory
      return api.fetchHotNews(cat)
        .then(({data}) => {
          commit('SET_HOT_NEWS', data)
          commit('SET_HOT_NEWS_CATEGORY', cat)
        })
    },

    FETCH_HOT_NEWS_DETAIL ({ commit, state }, id) {
      return api.fetchHotNewsDetail(id)
        .then(({data}) => {
          commit('SET_DETAIL', data)
        })
    },

    SET_SEARCH_KEYWORD ({ commit, state }, keyword) {
      commit('SET_SEARCH_KEYWORD', keyword)
      if (keyword.trim()) {
        return api.searchNews(keyword)
          .then(({data}) => {
            commit('SET_SEARCH_RESULTS', data)
          })
      }
    },

    SEARCH_NEWS ({ commit, state }, keyword) {
      return api.searchNews(keyword)
        .then(({data}) => {
          commit('SET_SEARCH_RESULTS', data)
          commit('SET_SEARCH_KEYWORD', keyword)
        })
    },

    ADD_TO_BLACK_LIST ({ commit, state }, newsId) {
      return api.addToBlackList(newsId)
        .then(({data}) => {
          commit('SET_BLACK_LIST', data.blackList)
          commit('REMOVE_NEWS_FROM_LIST', newsId)
        })
    },

    ADD_TO_NOT_INTERESTED ({ commit, state }, newsId) {
      return api.addToNotInterested(newsId)
        .then(({data}) => {
          commit('SET_NOT_INTERESTED_LIST', data.notInterested)
          commit('REMOVE_NEWS_FROM_LIST', newsId)
        })
    },

    REPORT_NEWS ({ commit, state }, { newsId, reason }) {
      return api.reportNews(newsId, reason)
    },

    SHOW_RIGHT_CLICK_MENU ({ commit, state }, { x, y, news }) {
      commit('SET_RIGHT_CLICK_MENU', { visible: true, x, y, news })
    },

    HIDE_RIGHT_CLICK_MENU ({ commit, state }) {
      commit('SET_RIGHT_CLICK_MENU', { visible: false, x: 0, y: 0, news: null })
    },

    TOGGLE_READING_SETTINGS_PANEL ({ commit, state }) {
      commit('SET_READING_SETTINGS_PANEL_VISIBLE', !state.readingSettingsPanelVisible)
    },

    SET_READING_THEME ({ commit, state }, theme) {
      commit('SET_READING_THEME', theme)
    },

    SET_FONT_SIZE_LEVEL ({ commit, state }, level) {
      commit('SET_FONT_SIZE_LEVEL', level)
    },

    INIT_READING_SETTINGS ({ commit, state }) {
      const savedTheme = localStorage.getItem('readingTheme')
      const savedFontSize = localStorage.getItem('fontSizeLevel')
      if (savedTheme) {
        commit('SET_READING_THEME', savedTheme)
      }
      if (savedFontSize) {
        commit('SET_FONT_SIZE_LEVEL', parseInt(savedFontSize))
      }
    },

    FETCH_PREMIUM_AUTHORS ({ commit, state }) {
      return api.fetchPremiumAuthors()
        .then(({data}) => {
          commit('SET_PREMIUM_AUTHORS', data)
        })
    },

    TOGGLE_FOLLOW ({ commit, state }, authorId) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.toggleFollow(authorId, state.currentUser.id)
        .then(({data}) => {
          commit('UPDATE_AUTHOR_FOLLOW_STATUS', { authorId, following: data.following })
        })
    },

    SEND_PRIVATE_MESSAGE ({ commit, state }, { toUserId, content }) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.sendPrivateMessage(toUserId, state.currentUser.id, content)
    },

    FETCH_HOT_TOPICS ({ commit, state }) {
      return api.fetchHotTopics()
        .then(({data}) => {
          commit('SET_HOT_TOPICS', data)
        })
    },

    TOGGLE_TOPIC_SUBSCRIPTION ({ commit, state }, topicId) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.toggleTopicSubscription(topicId, state.currentUser.id)
        .then(({data}) => {
          commit('UPDATE_TOPIC_SUBSCRIPTION_STATUS', { topicId, subscribed: data.subscribed })
        })
    },

    FETCH_TOPIC_ARTICLES ({ commit, state }, topicId) {
      return api.fetchTopicArticles(topicId)
        .then(({data}) => {
          commit('SET_TOPIC_ARTICLES', { topicId, articles: data })
        })
    },

    TOGGLE_ARTICLE_LIKE ({ commit, state }, articleId) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.toggleArticleLike(articleId, state.currentUser.id)
        .then(({data}) => {
          commit('UPDATE_ARTICLE_LIKE_STATUS', { articleId, liked: data.liked, count: data.count })
        })
    },

    ADD_ARTICLE_COMMENT ({ commit, state }, { articleId, content }) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      const comment = {
        userId: state.currentUser.id,
        userName: state.currentUser.name,
        userAvatar: state.currentUser.avatar,
        content: content,
        time: new Date().toLocaleString()
      }
      return api.addArticleComment(articleId, comment)
        .then(({data}) => {
          commit('ADD_ARTICLE_COMMENT', { articleId, comment: data })
        })
    },

    SET_ACTIVE_TOPIC ({ commit, state }, topicId) {
      commit('SET_ACTIVE_TOPIC', topicId)
    },

    SHOW_MESSAGE_MODAL ({ commit, state }, user) {
      commit('SET_MESSAGE_MODAL', { show: true, targetUser: user })
    },

    HIDE_MESSAGE_MODAL ({ commit, state }) {
      commit('SET_MESSAGE_MODAL', { show: false, targetUser: null })
    },

    FETCH_READING_HISTORY ({ commit, state }) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.fetchReadingHistory(state.currentUser.id)
        .then(({ data }) => {
          commit('SET_READING_HISTORY', data)
        })
    },

    FETCH_RECENT_READING ({ commit, state }) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.fetchRecentReading(state.currentUser.id)
        .then(({ data }) => {
          commit('SET_RECENT_READING', data)
        })
    },

    FETCH_READING_STATISTICS ({ commit, state }) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.fetchReadingStatistics(state.currentUser.id)
        .then(({ data }) => {
          commit('SET_READING_STATISTICS', data)
        })
    },

    RECORD_READING_PROGRESS ({ commit, state }, { storyId, scrollPosition, readingDuration }) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.recordReadingProgress({
        userId: state.currentUser.id,
        storyId: storyId,
        scrollPosition: scrollPosition || 0,
        readingDuration: readingDuration || 0
      })
    },

    BATCH_DELETE_READING_HISTORY ({ commit, state }, storyIds) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.batchDeleteReadingHistory(state.currentUser.id, storyIds)
        .then(({ data }) => {
          commit('REMOVE_READING_HISTORY_ITEMS', storyIds)
          return data
        })
    },

    BATCH_DELETE_LIKES ({ commit, state }, storyIds) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.batchDeleteLikes(state.currentUser.id, storyIds)
        .then(({ data }) => {
          commit('REMOVE_LIKED_ITEMS', storyIds)
          return data
        })
    },

    BATCH_DELETE_FAVORITES ({ commit, state }, storyIds) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.batchDeleteFavorites(state.currentUser.id, storyIds)
        .then(({ data }) => {
          commit('REMOVE_FAVORITED_ITEMS', storyIds)
          return data
        })
    },

    SET_BATCH_SELECTION_MODE ({ commit }, enabled) {
      commit('SET_BATCH_SELECTION_MODE', enabled)
    },

    TOGGLE_ITEM_SELECTION ({ commit, state }, itemId) {
      const index = state.selectedItems.indexOf(itemId)
      if (index > -1) {
        commit('REMOVE_SELECTED_ITEM', itemId)
      } else {
        commit('ADD_SELECTED_ITEM', itemId)
      }
    },

    TOGGLE_SELECT_ALL_ITEMS ({ commit, state }, allItemIds) {
      if (state.selectedItems.length === allItemIds.length) {
        commit('CLEAR_SELECTED_ITEMS')
      } else {
        commit('SET_SELECTED_ITEMS', allItemIds)
      }
    },

    CLEAR_SELECTED_ITEMS ({ commit }) {
      commit('CLEAR_SELECTED_ITEMS')
    },

    FETCH_NOTIFICATIONS ({ commit, state }) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.fetchNotifications(state.currentUser.id)
        .then(({data}) => {
          commit('SET_NOTIFICATIONS', data)
        })
    },

    FETCH_NOTIFICATIONS_BY_TYPE ({ commit, state }, type) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.fetchNotificationsByType(state.currentUser.id, type)
        .then(({data}) => {
          commit('SET_NOTIFICATIONS', data)
          commit('SET_ACTIVE_NOTIFICATION_TYPE', type)
        })
    },

    MARK_NOTIFICATION_AS_READ ({ commit, state }, notificationId) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.markNotificationAsRead(state.currentUser.id, notificationId)
        .then(({data}) => {
          commit('MARK_NOTIFICATION_READ', notificationId)
          return data
        })
    },

    MARK_ALL_NOTIFICATIONS_AS_READ ({ commit, state }) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.markAllNotificationsAsRead(state.currentUser.id)
        .then(({data}) => {
          commit('MARK_ALL_NOTIFICATIONS_READ')
          return data
        })
    },

    MARK_NOTIFICATIONS_AS_READ_BY_TYPE ({ commit, state }, type) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.markNotificationsAsReadByType(state.currentUser.id, type)
        .then(({data}) => {
          commit('MARK_NOTIFICATIONS_READ_BY_TYPE', type)
          return data
        })
    },

    DELETE_NOTIFICATION ({ commit, state }, notificationId) {
      if (!state.currentUser) {
        return Promise.reject('请先登录')
      }
      return api.deleteNotification(state.currentUser.id, notificationId)
        .then(({data}) => {
          commit('REMOVE_NOTIFICATION', notificationId)
          return data
        })
    },

    SET_ACTIVE_NOTIFICATION_TYPE ({ commit }, type) {
      commit('SET_ACTIVE_NOTIFICATION_TYPE', type)
    }
  },
  mutations: {
    SET_LIST (state, data) {
      state.list = data
    },

    SET_DETAIL (state, data) {
      state.detail = data
    },

    SET_CURRENT_USER (state, data) {
      state.currentUser = data
    },

    SET_USER_PROFILE (state, data) {
      state.userProfile = data
    },

    SET_STORY_AUTHOR (state, data) {
      state.storyAuthor = data
    },

    SET_LIKES (state, data) {
      state.likes = data
    },

    SET_FAVORITES (state, data) {
      state.favorites = data
    },

    SET_COMMENTS (state, data) {
      state.comments = data
    },

    SET_IS_LIKED (state, isLiked) {
      state.isLiked = isLiked
    },

    SET_IS_FAVORITED (state, isFavorited) {
      state.isFavorited = isFavorited
    },

    UPDATE_LIKES_COUNT (state, count) {
      state.likes.count = count
    },

    UPDATE_FAVORITES_COUNT (state, count) {
      state.favorites.count = count
    },

    ADD_COMMENT (state, comment) {
      state.comments.push(comment)
    },

    SET_USER_POSTS (state, data) {
      state.userPosts = data
    },

    SET_USER_LIKED_STORIES (state, data) {
      state.userLikedStories = data
    },

    SET_USER_FAVORITED_STORIES (state, data) {
      state.userFavoritedStories = data
    },

    RESET_STORY_STATE (state) {
      state.storyAuthor = null
      state.likes = { count: 0, users: [] }
      state.favorites = { count: 0, users: [] }
      state.comments = []
      state.isLiked = false
      state.isFavorited = false
    },

    SET_HOT_NEWS (state, data) {
      state.hotNews = data
    },

    SET_HOT_NEWS_CATEGORY (state, category) {
      state.hotNewsCategory = category
    },

    SET_SEARCH_KEYWORD (state, keyword) {
      state.searchKeyword = keyword
    },

    SET_SEARCH_RESULTS (state, results) {
      state.searchResults = results
    },

    SET_BLACK_LIST (state, list) {
      state.blackList = list
    },

    SET_NOT_INTERESTED_LIST (state, list) {
      state.notInterestedList = list
    },

    SET_RIGHT_CLICK_MENU (state, menu) {
      state.rightClickMenu = menu
    },

    REMOVE_NEWS_FROM_LIST (state, newsId) {
      state.hotNews = state.hotNews.filter(item => item.id !== newsId)
      state.searchResults = state.searchResults.filter(item => item.id !== newsId)
    },

    SET_READING_SETTINGS_PANEL_VISIBLE (state, visible) {
      state.readingSettingsPanelVisible = visible
    },

    SET_READING_THEME (state, theme) {
      state.readingTheme = theme
      localStorage.setItem('readingTheme', theme)
    },

    SET_FONT_SIZE_LEVEL (state, level) {
      state.fontSizeLevel = level
      localStorage.setItem('fontSizeLevel', level.toString())
    },

    SET_PREMIUM_AUTHORS (state, data) {
      state.premiumAuthors = data
    },

    UPDATE_AUTHOR_FOLLOW_STATUS (state, { authorId, following }) {
      const author = state.premiumAuthors.find(a => a.id === authorId)
      if (author) {
        author.isFollowing = following
      }
    },

    SET_HOT_TOPICS (state, data) {
      state.hotTopics = data
    },

    UPDATE_TOPIC_SUBSCRIPTION_STATUS (state, { topicId, subscribed }) {
      const topic = state.hotTopics.find(t => t.id === topicId)
      if (topic) {
        topic.isSubscribed = subscribed
      }
    },

    SET_TOPIC_ARTICLES (state, { topicId, articles }) {
      state.topicArticles = articles
    },

    UPDATE_ARTICLE_LIKE_STATUS (state, { articleId, liked, count }) {
      const article = state.topicArticles.find(a => a.id === articleId)
      if (article) {
        article.isLiked = liked
        article.currentLikes = count
      }
    },

    ADD_ARTICLE_COMMENT (state, { articleId, comment }) {
      const article = state.topicArticles.find(a => a.id === articleId)
      if (article) {
        if (!article.comments) {
          article.comments = []
        }
        article.comments.push(comment)
      }
    },

    SET_ACTIVE_TOPIC (state, topicId) {
      state.activeTopic = topicId
    },

    SET_MESSAGE_MODAL (state, { show, targetUser }) {
      state.showMessageModal = show
      state.messageTargetUser = targetUser
    },

    SET_READING_HISTORY (state, data) {
      state.readingHistory = data
    },

    SET_RECENT_READING (state, data) {
      state.recentReading = data
    },

    SET_READING_STATISTICS (state, data) {
      state.readingStatistics = data
    },

    REMOVE_READING_HISTORY_ITEMS (state, storyIds) {
      state.readingHistory = state.readingHistory.filter(item => 
        !storyIds.includes(item.id)
      )
      state.recentReading = state.recentReading.filter(item => 
        !storyIds.includes(item.id)
      )
    },

    REMOVE_LIKED_ITEMS (state, storyIds) {
      state.userLikedStories = state.userLikedStories.filter(item => 
        !storyIds.includes(item.id)
      )
    },

    REMOVE_FAVORITED_ITEMS (state, storyIds) {
      state.userFavoritedStories = state.userFavoritedStories.filter(item => 
        !storyIds.includes(item.id)
      )
    },

    SET_BATCH_SELECTION_MODE (state, enabled) {
      state.batchSelectionMode = enabled
      if (!enabled) {
        state.selectedItems = []
      }
    },

    ADD_SELECTED_ITEM (state, itemId) {
      if (state.selectedItems.indexOf(itemId) === -1) {
        state.selectedItems.push(itemId)
      }
    },

    REMOVE_SELECTED_ITEM (state, itemId) {
      const index = state.selectedItems.indexOf(itemId)
      if (index > -1) {
        state.selectedItems.splice(index, 1)
      }
    },

    SET_SELECTED_ITEMS (state, itemIds) {
      state.selectedItems = itemIds
    },

    CLEAR_SELECTED_ITEMS (state) {
      state.selectedItems = []
    },

    SET_NOTIFICATIONS (state, data) {
      state.notifications = data
    },

    SET_ACTIVE_NOTIFICATION_TYPE (state, type) {
      state.activeNotificationType = type
    },

    MARK_NOTIFICATION_READ (state, notificationId) {
      const notification = state.notifications.find(n => n.id === notificationId)
      if (notification) {
        notification.isRead = true
      }
    },

    MARK_ALL_NOTIFICATIONS_READ (state) {
      state.notifications.forEach(n => {
        n.isRead = true
      })
    },

    MARK_NOTIFICATIONS_READ_BY_TYPE (state, type) {
      state.notifications.forEach(n => {
        if (n.type === type) {
          n.isRead = true
        }
      })
    },

    REMOVE_NOTIFICATION (state, notificationId) {
      state.notifications = state.notifications.filter(n => n.id !== notificationId)
    }
  }
})

export default store
