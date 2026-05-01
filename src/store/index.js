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
    isFavorited: false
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
    }
  }
})

export default store
