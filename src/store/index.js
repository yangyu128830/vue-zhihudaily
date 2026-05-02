import Vue from 'vue'
import Vuex from 'vuex'
import * as api from './api'

Vue.use(Vuex)

const READING_SETTINGS_KEY = 'zhihuDailyReadingSettings'

const defaultReadingSettings = {
  mode: 'light',
  fontSizeLevel: 2,
  lineSpacingLevel: 1
}

function loadReadingSettings () {
  try {
    const saved = localStorage.getItem(READING_SETTINGS_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      return {
        mode: parsed.mode || 'light',
        fontSizeLevel: parsed.fontSizeLevel || 2,
        lineSpacingLevel: parsed.lineSpacingLevel || 1
      }
    }
  } catch (e) {
    console.error('Failed to load reading settings:', e)
  }
  return { ...defaultReadingSettings }
}

const initialReadingSettings = loadReadingSettings()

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
    readingSettings: {
      visible: false,
      mode: initialReadingSettings.mode,
      fontSizeLevel: initialReadingSettings.fontSizeLevel,
      lineSpacingLevel: initialReadingSettings.lineSpacingLevel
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

    SHOW_READING_SETTINGS ({ commit, state }) {
      commit('SET_READING_SETTINGS_VISIBLE', true)
    },

    HIDE_READING_SETTINGS ({ commit, state }) {
      commit('SET_READING_SETTINGS_VISIBLE', false)
    },

    SET_READING_MODE ({ commit, state }, mode) {
      commit('SET_READING_MODE', mode)
      commit('SAVE_READING_SETTINGS')
    },

    SET_FONT_SIZE_LEVEL ({ commit, state }, level) {
      commit('SET_FONT_SIZE_LEVEL', level)
      commit('SAVE_READING_SETTINGS')
    },

    SET_LINE_SPACING_LEVEL ({ commit, state }, level) {
      commit('SET_LINE_SPACING_LEVEL', level)
      commit('SAVE_READING_SETTINGS')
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

    SET_READING_SETTINGS_VISIBLE (state, visible) {
      state.readingSettings.visible = visible
    },

    SET_READING_MODE (state, mode) {
      state.readingSettings.mode = mode
    },

    SET_FONT_SIZE_LEVEL (state, level) {
      state.readingSettings.fontSizeLevel = level
    },

    SET_LINE_SPACING_LEVEL (state, level) {
      state.readingSettings.lineSpacingLevel = level
    },

    SAVE_READING_SETTINGS (state) {
      try {
        const settings = {
          mode: state.readingSettings.mode,
          fontSizeLevel: state.readingSettings.fontSizeLevel,
          lineSpacingLevel: state.readingSettings.lineSpacingLevel
        }
        localStorage.setItem(READING_SETTINGS_KEY, JSON.stringify(settings))
      } catch (e) {
        console.error('Failed to save reading settings:', e)
      }
    }
  }
})

export default store
