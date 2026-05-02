<template>
  <header class="header">
    <nav class="inner">
      <router-link to="/" class="logo-link">
        <img src="../assets/logo.png" alt="" class="zhihu-logo">
      </router-link>
      <router-link to="/" class="brand">
        知乎日报
      </router-link>
      
      <div class="search-box">
        <input 
          type="text" 
          class="search-input" 
          placeholder="搜索新闻..." 
          v-model="searchKeyword"
          @keyup.enter="handleSearch"
        />
        <button class="search-btn" @click="handleSearch">
          🔍
        </button>
      </div>
      
      <div class="nav-menu">
        <router-link to="/" class="nav-item" :class="{ active: isHomePage }">
          首页
        </router-link>
        <router-link to="/hot" class="nav-item" :class="{ active: isHotPage }">
          今日热点
        </router-link>
        <router-link to="/personal" class="nav-item" :class="{ active: isPersonalPage }">
          个人中心
        </router-link>
      </div>

      <div class="user-area">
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
        searchKeyword: ''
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
      }
    },
    methods: {
      handleSearch: function () {
        if (this.searchKeyword.trim()) {
          this.$store.dispatch('SET_SEARCH_KEYWORD', this.searchKeyword.trim())
          this.$router.push({ path: '/hot', query: { q: this.searchKeyword.trim() } })
          this.searchKeyword = ''
        }
      }
    },
    beforeMount: function () {
      if (!this.currentUser) {
        fetchCurrentUser(this.$store)
      }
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
  }
  .inner {
    max-width: 800px;
    margin: auto;
    padding: 5px 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .logo-link {
    display: inline-block;
    vertical-align: middle;
  }
  .zhihu-logo {
    height: 30px;
  }
  .brand {
    display: inline-block;
    color: #fff;
    vertical-align: middle;
    padding-right: 20px;
    padding-left: 6px;
    font-size: 16px;
    line-height: 30px;
    font-weight: bold;
    text-decoration: none;
  }
  .search-box {
    display: flex;
    align-items: center;
    margin-left: 20px;
  }
  .search-input {
    width: 200px;
    height: 32px;
    padding: 0 12px;
    border: none;
    border-radius: 16px 0 0 16px;
    font-size: 14px;
    outline: none;
    background-color: rgba(255, 255, 255, 0.9);
  }
  .search-input:focus {
    background-color: #fff;
  }
  .search-btn {
    height: 32px;
    padding: 0 12px;
    border: none;
    border-radius: 0 16px 16px 0;
    background-color: rgba(255, 255, 255, 0.2);
    color: #fff;
    cursor: pointer;
    transition: background-color 0.3s ease;
    font-size: 14px;
  }
  .search-btn:hover {
    background-color: rgba(255, 255, 255, 0.3);
  }
  .nav-menu {
    display: flex;
    align-items: center;
    margin-left: 20px;
  }
  .nav-item {
    color: rgba(255, 255, 255, 0.85);
    text-decoration: none;
    padding: 5px 15px;
    font-size: 14px;
    border-radius: 4px;
    transition: all 0.3s ease;
    margin-right: 10px;
  }
  .nav-item:hover {
    background-color: rgba(255, 255, 255, 0.1);
    color: #fff;
  }
  .nav-item.active {
    background-color: rgba(255, 255, 255, 0.2);
    color: #fff;
    font-weight: bold;
  }
  .user-area {
    display: flex;
    align-items: center;
  }
  .user-info {
    display: flex;
    align-items: center;
    margin-right: 20px;
  }
  .user-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: #fff;
    transition: opacity 0.3s ease;
  }
  .user-link:hover {
    opacity: 0.85;
  }
  .user-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.5);
    margin-right: 8px;
  }
  .user-name {
    font-size: 14px;
    font-weight: 500;
  }
  .github {
    display: inline-block;
    color: rgba(255, 255, 255, 0.85);
    vertical-align: middle;
    padding: 0;
    font-size: 12px;
    line-height: 30px;
    text-decoration: none;
    transition: color 0.3s ease;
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

  @media (max-width: 800px) {
    .search-box {
      display: none;
    }
    .nav-menu {
      display: none;
    }
    .user-name {
      display: none;
    }
    .github {
      display: none;
    }
  }
</style>
