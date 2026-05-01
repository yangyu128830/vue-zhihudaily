<template>
  <div class="user-profile-page">
    <div class="user-header" v-if="userProfile">
      <div class="header-background"></div>
      <div class="user-info-section">
        <img :src="userProfile.avatar" alt="" class="user-avatar-large">
        <div class="user-details">
          <h1 class="user-name">{{ userProfile.name }}</h1>
          <p class="user-bio">{{ userProfile.bio }}</p>
          <div class="user-stats">
            <div class="stat-item">
              <span class="stat-number">{{ userProfile.posts }}</span>
              <span class="stat-label">文章</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-number">{{ userProfile.followers }}</span>
              <span class="stat-label">粉丝</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-number">{{ userProfile.following }}</span>
              <span class="stat-label">关注</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="posts-section">
      <h2 class="section-title">发布的文章 ({{ userPosts.length }})</h2>
      <div class="posts-list" v-if="userPosts.length > 0">
        <router-link 
          :to="'/detail/' + post.id" 
          v-for="post in userPosts" 
          :key="post.id" 
          class="post-card"
        >
          <div class="post-content">
            <h3 class="post-title">{{ post.title }}</h3>
            <p class="post-date">{{ formatDate(post.ga_prefix) }}</p>
          </div>
          <div class="post-image-wrapper" v-if="post.images && post.images.length > 0">
            <img :src="post.images[0]" alt="" class="post-image">
          </div>
        </router-link>
      </div>
      <div class="no-posts" v-else>
        <p>暂无发布的文章</p>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data: function () {
      return {
        isFollowing: false
      }
    },
    computed: {
      userProfile: function () {
        return this.$store.state.userProfile
      },
      userPosts: function () {
        return this.$store.state.userPosts
      }
    },
    methods: {
      fetchUserInfo: function () {
        var userId = this.$route.params.id
        this.$store.dispatch('FETCH_USER', userId)
        this.$store.dispatch('FETCH_USER_POSTS', userId)
      },
      formatDate: function (gaPrefix) {
        if (!gaPrefix) return '2026-05-01'
        var dateStr = gaPrefix
        var year = '20' + dateStr.slice(0, 2)
        var month = dateStr.slice(2, 4)
        var day = dateStr.slice(4, 6)
        return year + '-' + month + '-' + day
      }
    },
    activated: function () {
      this.fetchUserInfo()
    },
    beforeMount: function () {
      this.fetchUserInfo()
    }
  }
</script>

<style>
  .user-profile-page {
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
    background: linear-gradient(135deg, #009dd7 0%, #00c6ff 100%);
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

  .posts-section {
    background-color: #fff;
    padding: 16px 24px;
    margin: 0 16px 16px 16px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .section-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin: 0 0 16px 0;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f0f0;
  }

  .posts-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .post-card {
    display: flex;
    padding: 16px;
    background-color: #fafafa;
    border-radius: 8px;
    text-decoration: none;
    transition: all 0.3s ease;
  }

  .post-card:hover {
    background-color: #f0f8ff;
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
    border-radius: 6px;
    overflow: hidden;
  }

  .post-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .no-posts {
    text-align: center;
    padding: 40px 20px;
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

    .posts-section {
      margin: 0 12px 12px 12px;
      padding: 12px 16px;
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
