<template>
  <header class="header">
    <nav class="inner">
      <div class="left-section">
        <router-link to="/" class="logo-link">
          <img src="../assets/logo.png" alt="" class="zhihu-logo">
        </router-link>
        <router-link to="/" class="brand">
          知乎日报
        </router-link>
      </div>
      
      <div class="center-section">
        <div class="nav-menu">
          <router-link to="/" class="nav-item" :class="{ active: isHomePage }">
            首页
          </router-link>
          <router-link to="/hot" class="nav-item" :class="{ active: isHotPage }">
            今日热点
          </router-link>
          <router-link to="/square" class="nav-item" :class="{ active: isSquarePage }">
            话题广场
          </router-link>
          <router-link to="/personal" class="nav-item" :class="{ active: isPersonalPage }">
            个人中心
          </router-link>
        </div>
      </div>
      
      <div class="right-section">
        <button class="reading-settings-btn" @click="toggleReadingSettings" title="阅读设置">
          <span class="settings-icon">📖</span>
          <span class="settings-text">阅读设置</span>
        </button>
        
        <div class="search-box">
          <input 
            type="text" 
            class="search-input" 
            placeholder="搜索新闻..." 
            v-model="searchKeyword"
            @input="handleInput"
            @keyup.enter="handleSearch"
          />
          <button class="search-btn" @click="handleSearch">
            🔍
          </button>
        </div>
        
        <div class="user-area">
          <div class="notification-area">
            <router-link to="/notifications" class="notification-btn" :class="{ 'has-unread': hasUnreadNotifications, 'is-current-page': isNotificationPage }">
              <span class="notification-icon">🔔</span>
              <span class="unread-badge" v-if="unreadCount > 0">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>
            </router-link>
          </div>
          <div class="user-info" v-if="currentUser">
            <router-link to="/personal" class="user-link">
              <img :src="currentUser.avatar" alt="" class="user-avatar">
              <span class="user-name">{{ currentUser.name }}</span>
            </router-link>
          </div>
          <a href="https://github.com/qieguo2016/vue-zhihu" target="_blank" class="github">
            Built with Vue.js 2.0
          </a>
        </div>
      </div>
    </nav>
  </header>
</template>

<script>
  var fetchCurrentUser = function (store) {
    return store.dispatch('FETCH_CURRENT_USER')
  }

  export default {
    data: function () {
      return {
        searchKeyword: '',
        searchTimer: null
      }
    },
    computed: {
      currentUser: function () {
        return this.$store.state.currentUser
      },
      isHomePage: function () {
        return this.$route.path === '/' || this.$route.path === '/daily/'
      },
      isHotPage: function () {
        return this.$route.path === '/hot' || this.$route.path === '/daily/hot'
      },
      isPersonalPage: function () {
        return this.$route.path === '/personal' || this.$route.path === '/daily/personal'
      },
      isSquarePage: function () {
        return this.$route.path === '/square' || this.$route.path === '/daily/square'
      },
      isNotificationPage: function () {
        return this.$route.path === '/notifications' || this.$route.path === '/daily/notifications'
      },
      unreadCount: function () {
        return this.$store.getters.unreadNotificationCount
      },
      hasUnreadNotifications: function () {
        return this.unreadCount > 0
      }
    },
    methods: {
      handleInput: function () {
        if (this.searchTimer) {
          clearTimeout(this.searchTimer)
        }
        this.searchTimer = setTimeout(() => {
          this.performSearch()
        }, 300)
      },
      handleSearch: function () {
        this.performSearch()
      },
      performSearch: function () {
        const keyword = this.searchKeyword.trim()
        this.$store.dispatch('SET_SEARCH_KEYWORD', keyword)
        if (keyword && this.$route.path !== '/hot' && this.$route.path !== '/daily/hot') {
          this.$router.push({ path: '/hot', query: { q: keyword } })
        }
      },
      toggleReadingSettings: function () {
        this.$store.dispatch('TOGGLE_READING_SETTINGS_PANEL')
      }
    },
    beforeMount: function () {
      if (!this.currentUser) {
        fetchCurrentUser(this.$store)
      }
      this.$store.dispatch('INIT_READING_SETTINGS')
    }
  }
</script>

<style>
  .header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background-color: #009dd7;
    z-index: 100;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  .inner {
    max-width: 1200px;
    margin: auto;
    padding: 8px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 56px;
    box-sizing: border-box;
  }
  .left-section {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
  .center-section {
    display: flex;
    align-items: center;
    margin: 0 20px;
  }
  .right-section {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
  .logo-link {
    display: inline-block;
    vertical-align: middle;
  }
  .zhihu-logo {
    height: 32px;
  }
  .brand {
    display: inline-block;
    color: #fff;
    vertical-align: middle;
    padding-right: 20px;
    padding-left: 10px;
    font-size: 18px;
    line-height: 32px;
    font-weight: bold;
    text-decoration: none;
    white-space: nowrap;
  }
  .reading-settings-btn {
    display: flex;
    align-items: center;
    height: 36px;
    padding: 0 14px;
    margin-right: 12px;
    border: none;
    border-radius: 18px;
    background-color: rgba(255, 255, 255, 0.2);
    color: #fff;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 14px;
    white-space: nowrap;
  }
  .reading-settings-btn:hover {
    background-color: rgba(255, 255, 255, 0.3);
  }
  .settings-icon {
    margin-right: 6px;
    font-size: 16px;
  }
  .search-box {
    display: flex;
    align-items: center;
    position: relative;
  }
  .search-input {
    width: 220px;
    height: 36px;
    padding: 0 16px;
    border: none;
    border-radius: 18px 0 0 18px;
    font-size: 14px;
    outline: none;
    background-color: rgba(255, 255, 255, 0.95);
    transition: all 0.3s ease;
  }
  .search-input:focus {
    background-color: #fff;
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.3);
  }
  .search-btn {
    height: 36px;
    padding: 0 16px;
    border: none;
    border-radius: 0 18px 18px 0;
    background-color: rgba(255, 255, 255, 0.25);
    color: #fff;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 16px;
  }
  .search-btn:hover {
    background-color: rgba(255, 255, 255, 0.35);
  }
  .nav-menu {
    display: flex;
    align-items: center;
  }
  .nav-item {
    color: rgba(255, 255, 255, 0.9);
    text-decoration: none;
    padding: 8px 20px;
    font-size: 15px;
    border-radius: 6px;
    transition: all 0.3s ease;
    margin-right: 8px;
    white-space: nowrap;
  }
  .nav-item:hover {
    background-color: rgba(255, 255, 255, 0.12);
    color: #fff;
  }
  .nav-item.active {
    background-color: rgba(255, 255, 255, 0.2);
    color: #fff;
    font-weight: 600;
  }
  .user-area {
    display: flex;
    align-items: center;
    margin-left: 20px;
  }
  .notification-area {
    display: flex;
    align-items: center;
    margin-right: 16px;
  }
  .notification-btn {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.2);
    color: #fff;
    text-decoration: none;
    transition: all 0.3s ease;
  }
  .notification-btn:hover {
    background-color: rgba(255, 255, 255, 0.3);
  }
  .notification-btn.has-unread {
    background-color: rgba(255, 255, 255, 0.35);
    animation: pulse 2s infinite;
  }
  .notification-btn.is-current-page {
    background-color: rgba(255, 255, 255, 0.4);
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.5);
  }
  .notification-icon {
    font-size: 18px;
    animation: none;
  }
  .notification-btn.has-unread .notification-icon {
    animation: ring 2s infinite;
  }
  .unread-badge {
    position: absolute;
    top: -2px;
    right: -2px;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 9px;
    background-color: #ff4d4f;
    color: #fff;
    font-size: 11px;
    font-weight: bold;
    line-height: 18px;
    text-align: center;
    box-shadow: 0 0 0 2px #009dd7;
    z-index: 1;
  }
  @keyframes ring {
    0%, 100% { transform: rotate(0deg); }
    10%, 30% { transform: rotate(10deg); }
    20%, 40% { transform: rotate(-10deg); }
    50% { transform: rotate(0deg); }
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255, 77, 79, 0.4); }
    50% { box-shadow: 0 0 0 6px rgba(255, 77, 79, 0); }
  }
  .theme-dark .notification-btn {
    background-color: rgba(255, 255, 255, 0.15);
  }
  .theme-dark .notification-btn:hover {
    background-color: rgba(255, 255, 255, 0.25);
  }
  .theme-dark .notification-btn.has-unread {
    background-color: rgba(255, 255, 255, 0.3);
  }
  .theme-dark .notification-btn.is-current-page {
    background-color: rgba(255, 255, 255, 0.35);
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.4);
  }
  .theme-dark .unread-badge {
    box-shadow: 0 0 0 2px #1a1a1a;
  }
  .user-info {
    display: flex;
    align-items: center;
    margin-right: 16px;
  }
  .user-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: #fff;
    transition: opacity 0.3s ease;
  }
  .user-link:hover {
    opacity: 0.9;
  }
  .user-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.6);
    margin-right: 10px;
  }
  .user-name {
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
  }
  .github {
    display: inline-block;
    color: rgba(255, 255, 255, 0.8);
    vertical-align: middle;
    padding: 0;
    font-size: 12px;
    line-height: 32px;
    text-decoration: none;
    transition: color 0.3s ease;
    white-space: nowrap;
  }
  .github:hover {
    color: #fff;
    text-decoration: underline;
  }
  .inner > a.router-link-active {
    font-weight: bold;
  }
  .inner > a:hover,
  .inner > a:focus {
    text-decoration: none;
    outline: none;
  }

  @media (max-width: 1024px) {
    .search-input {
      width: 160px;
    }
    .nav-item {
      padding: 6px 14px;
      font-size: 14px;
    }
    .user-name {
      display: none;
    }
  }

  @media (max-width: 800px) {
    .inner {
      padding: 8px 12px;
      height: 52px;
    }
    .center-section {
      display: none;
    }
    .search-box {
      display: none;
    }
    .user-name {
      display: none;
    }
    .github {
      display: none;
    }
    .brand {
      font-size: 16px;
      padding-right: 10px;
    }
  }
</style>
