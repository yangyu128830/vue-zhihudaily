<template>
  <div class="personal-center-page">
    <div class="user-header" v-if="currentUser">
      <div class="header-background"></div>
      <div class="user-info-section">
        <img :src="currentUser.avatar" alt="" class="user-avatar-large">
        <div class="user-details">
          <h1 class="user-name">{{ currentUser.name }}</h1>
          <p class="user-bio">{{ currentUser.bio }}</p>
          <div class="user-stats">
            <div class="stat-item">
              <span class="stat-number">{{ currentUser.posts }}</span>
              <span class="stat-label">文章</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-number">{{ currentUser.followers }}</span>
              <span class="stat-label">粉丝</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-number">{{ currentUser.following }}</span>
              <span class="stat-label">关注</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="tabs-section">
      <div class="tabs-container">
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'posts' }"
          @click="activeTab = 'posts'"
        >
          <span class="tab-icon">📝</span>
          <span class="tab-text">我的文章</span>
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'favorites' }"
          @click="activeTab = 'favorites'"
        >
          <span class="tab-icon">⭐</span>
          <span class="tab-text">我的收藏</span>
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'likes' }"
          @click="activeTab = 'likes'"
        >
          <span class="tab-icon">❤️</span>
          <span class="tab-text">我的点赞</span>
        </button>
      </div>
    </div>

    <div class="content-section">
      <div class="tab-content">
        <div class="posts-list" v-if="getCurrentList().length > 0">
          <router-link 
            :to="'/detail/' + item.id" 
            v-for="item in getCurrentList()" 
            :key="item.id" 
            class="post-card"
          >
            <div class="post-content">
              <h3 class="post-title">{{ item.title }}</h3>
              <p class="post-date">{{ formatDate(item.ga_prefix) }}</p>
            </div>
            <div class="post-image-wrapper" v-if="item.images && item.images.length > 0">
              <img :src="item.images[0]" alt="" class="post-image">
            </div>
          </router-link>
        </div>
        <div class="no-posts" v-else>
          <p>{{ getEmptyMessage() }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data: function () {
      return {
        activeTab: 'posts'
      }
    },
    computed: {
      currentUser: function () {
        return this.$store.state.currentUser
      },
      userPosts: function () {
        return this.$store.state.userPosts
      },
      userLikedStories: function () {
        return this.$store.state.userLikedStories
      },
      userFavoritedStories: function () {
        return this.$store.state.userFavoritedStories
      }
    },
    methods: {
      fetchUserData: function () {
        if (this.currentUser) {
          var userId = this.currentUser.id
          this.$store.dispatch('FETCH_USER_POSTS', userId)
          this.$store.dispatch('FETCH_USER_LIKED_STORIES', userId)
          this.$store.dispatch('FETCH_USER_FAVORITED_STORIES', userId)
        }
      },
      formatDate: function (gaPrefix) {
        if (!gaPrefix) return '2026-05-01'
        var dateStr = gaPrefix
        var year = '20' + dateStr.slice(0, 2)
        var month = dateStr.slice(2, 4)
        var day = dateStr.slice(4, 6)
        return year + '-' + month + '-' + day
      },
      getCurrentList: function () {
        if (this.activeTab === 'posts') {
          return this.userPosts
        } else if (this.activeTab === 'favorites') {
          return this.userFavoritedStories
        } else if (this.activeTab === 'likes') {
          return this.userLikedStories
        }
        return []
      },
      getEmptyMessage: function () {
        if (this.activeTab === 'posts') {
          return '暂无发布的文章'
        } else if (this.activeTab === 'favorites') {
          return '暂无收藏的文章'
        } else if (this.activeTab === 'likes') {
          return '暂有点赞的文章'
        }
        return '暂无数据'
      }
    },
    watch: {
      currentUser: function (newVal) {
        if (newVal) {
          this.fetchUserData()
        }
      }
    },
    activated: function () {
      var self = this
      if (this.currentUser) {
        this.fetchUserData()
      } else {
        this.$store.dispatch('FETCH_CURRENT_USER').then(function () {
          self.fetchUserData()
        })
      }
    },
    beforeMount: function () {
      if (!this.currentUser) {
        this.$store.dispatch('FETCH_CURRENT_USER')
      }
    }
  }
</script>

<style>
  .personal-center-page {
    background-color: #f5f5f5;
    min-height: calc(100vh - 45px);
  }

  .user-header {
    position: relative;
    background-color: #fff;
    margin-bottom: 16px;
  }

  .header-background {
    height: 150px;
    background: linear-gradient(135deg, #009dd7 0%, #00c6ff 50%, #667eea 100%);
  }

  .user-info-section {
    display: flex;
    padding: 0 24px 24px 24px;
    position: relative;
    margin-top: -50px;
  }

  .user-avatar-large {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    border: 4px solid #fff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    flex-shrink: 0;
  }

  .user-details {
    flex: 1;
    margin-left: 16px;
    padding-top: 50px;
  }

  .user-name {
    font-size: 22px;
    font-weight: 700;
    color: #333;
    margin: 0 0 8px 0;
  }

  .user-bio {
    font-size: 14px;
    color: #666;
    line-height: 1.5;
    margin: 0 0 16px 0;
  }

  .user-stats {
    display: flex;
    align-items: center;
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 16px;
  }

  .stat-number {
    font-size: 18px;
    font-weight: 700;
    color: #333;
  }

  .stat-label {
    font-size: 12px;
    color: #999;
    margin-top: 2px;
  }

  .stat-divider {
    width: 1px;
    height: 24px;
    background-color: #e0e0e0;
  }

  .tabs-section {
    background-color: #fff;
    padding: 0 16px;
    margin: 0 16px 16px 16px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .tabs-container {
    display: flex;
    gap: 8px;
  }

  .tab-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 14px 12px;
    background: none;
    border: none;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 0.3s ease;
    position: relative;
  }

  .tab-btn:hover {
    background-color: #fafafa;
  }

  .tab-btn.active {
    border-bottom-color: #009dd7;
  }

  .tab-btn.active .tab-text {
    color: #009dd7;
    font-weight: 600;
  }

  .tab-icon {
    font-size: 16px;
  }

  .tab-text {
    font-size: 14px;
    color: #666;
  }

  .content-section {
    padding: 0 16px 20px 16px;
  }

  .tab-content {
    min-height: 200px;
  }

  .posts-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .post-card {
    display: flex;
    padding: 16px;
    background-color: #fff;
    border-radius: 12px;
    text-decoration: none;
    transition: all 0.3s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .post-card:hover {
    background-color: #fafafa;
  }

  .post-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .post-title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    line-height: 1.4;
    margin: 0 0 12px 0;
  }

  .post-date {
    font-size: 12px;
    color: #999;
    margin: 0;
  }

  .post-image-wrapper {
    width: 120px;
    height: 80px;
    flex-shrink: 0;
    margin-left: 16px;
    border-radius: 8px;
    overflow: hidden;
  }

  .post-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .no-posts {
    text-align: center;
    padding: 60px 20px;
    background-color: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    color: #999;
    font-size: 14px;
  }

  @media (max-width: 800px) {
    .user-info-section {
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 0 16px 20px 16px;
      margin-top: -40px;
    }

    .user-avatar-large {
      width: 80px;
      height: 80px;
    }

    .user-details {
      margin-left: 0;
      padding-top: 12px;
    }

    .user-name {
      font-size: 18px;
    }

    .user-stats {
      justify-content: center;
    }

    .stat-item {
      padding: 0 12px;
    }

    .stat-number {
      font-size: 16px;
    }

    .tabs-section {
      margin: 0 12px 12px 12px;
    }

    .tabs-container {
      gap: 4px;
    }

    .tab-btn {
      padding: 12px 8px;
      flex-direction: column;
      gap: 4px;
    }

    .tab-icon {
      font-size: 18px;
    }

    .tab-text {
      font-size: 12px;
    }

    .content-section {
      padding: 0 12px 16px 12px;
    }

    .post-card {
      flex-direction: column;
      padding: 12px;
    }

    .post-image-wrapper {
      width: 100%;
      height: 160px;
      margin-left: 0;
      margin-top: 12px;
    }

    .post-title {
      font-size: 15px;
    }
  }
</style>
