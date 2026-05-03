<template>
  <div class="notifications-page">
    <div class="page-header">
      <div class="header-left">
        <h2 class="page-title">消息通知</h2>
        <span class="unread-total" v-if="unreadTotal > 0">{{ unreadTotal }} 条未读</span>
      </div>
      <button class="mark-all-read-btn" v-if="unreadTotal > 0" @click="handleMarkAllRead">
        全部已读
      </button>
    </div>

    <div class="tabs-container">
      <div class="tabs-wrapper">
        <button 
          class="tab-item" 
          :class="{ active: activeTab === 'all' }"
          @click="switchTab('all')"
        >
          <span class="tab-text">全部</span>
          <span class="tab-badge" v-if="unreadTotal > 0">{{ unreadTotal }}</span>
        </button>
        <button 
          class="tab-item" 
          :class="{ active: activeTab === 'interaction' }"
          @click="switchTab('interaction')"
        >
          <span class="tab-text">互动通知</span>
          <span class="tab-badge" v-if="unreadInteraction > 0">{{ unreadInteraction }}</span>
        </button>
        <button 
          class="tab-item" 
          :class="{ active: activeTab === 'platform' }"
          @click="switchTab('platform')"
        >
          <span class="tab-text">平台公告</span>
          <span class="tab-badge" v-if="unreadPlatform > 0">{{ unreadPlatform }}</span>
        </button>
        <button 
          class="tab-item" 
          :class="{ active: activeTab === 'subscription' }"
          @click="switchTab('subscription')"
        >
          <span class="tab-text">订阅更新</span>
          <span class="tab-badge" v-if="unreadSubscription > 0">{{ unreadSubscription }}</span>
        </button>
      </div>
    </div>

    <div class="notifications-content">
      <div class="notifications-list" v-if="currentNotifications.length > 0">
        <div 
          class="notification-item" 
          :class="{ 'is-unread': !item.isRead }"
          v-for="item in currentNotifications" 
          :key="item.id"
          @click="handleNotificationClick(item)"
        >
          <div class="notification-icon-wrapper">
            <span class="notification-icon">{{ getNotificationIcon(item) }}</span>
            <span class="unread-dot" v-if="!item.isRead"></span>
          </div>
          <div class="notification-content">
            <div class="notification-header">
              <h4 class="notification-title">{{ item.title }}</h4>
              <span class="notification-time">{{ formatTime(item.time) }}</span>
            </div>
            <p class="notification-desc">{{ item.content }}</p>
            <div class="notification-source" v-if="item.source">
              <span class="source-label">来源：</span>
              <span class="source-info">{{ item.source.title }}</span>
              <span class="source-arrow">→</span>
            </div>
          </div>
          <div class="notification-from" v-if="item.fromUser">
            <img :src="item.fromUser.avatar" alt="" class="from-avatar">
          </div>
        </div>
      </div>
      <div class="empty-state" v-else>
        <div class="empty-icon">📭</div>
        <p class="empty-text">{{ getEmptyMessage() }}</p>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data: function () {
      return {
        activeTab: 'all'
      }
    },
    computed: {
      currentUser: function () {
        return this.$store.state.currentUser
      },
      notifications: function () {
        return this.$store.state.notifications || []
      },
      unreadTotal: function () {
        return this.$store.getters.unreadNotificationCount
      },
      unreadInteraction: function () {
        return this.$store.getters.unreadInteractionCount
      },
      unreadPlatform: function () {
        return this.$store.getters.unreadPlatformCount
      },
      unreadSubscription: function () {
        return this.$store.getters.unreadSubscriptionCount
      },
      interactionNotifications: function () {
        return this.$store.getters.interactionNotifications
      },
      platformNotifications: function () {
        return this.$store.getters.platformNotifications
      },
      subscriptionNotifications: function () {
        return this.$store.getters.subscriptionNotifications
      },
      currentNotifications: function () {
        if (this.activeTab === 'all') {
          return this.notifications
        } else if (this.activeTab === 'interaction') {
          return this.interactionNotifications
        } else if (this.activeTab === 'platform') {
          return this.platformNotifications
        } else if (this.activeTab === 'subscription') {
          return this.subscriptionNotifications
        }
        return []
      }
    },
    methods: {
      fetchNotifications: function () {
        this.$store.dispatch('FETCH_NOTIFICATIONS')
      },
      switchTab: function (tab) {
        this.activeTab = tab
      },
      getNotificationIcon: function (item) {
        if (item.type === 'interaction') {
          if (item.subtype === 'comment' || item.subtype === 'comment_reply') {
            return '💬'
          } else if (item.subtype === 'like') {
            return '❤️'
          } else if (item.subtype === 'follow') {
            return '👤'
          }
          return '🔔'
        } else if (item.type === 'platform') {
          if (item.subtype === 'version') {
            return '🔄'
          } else if (item.subtype === 'activity') {
            return '🎉'
          } else if (item.subtype === 'content') {
            return '📝'
          }
          return '📢'
        } else if (item.type === 'subscription') {
          if (item.subtype === 'author') {
            return '✍️'
          } else if (item.subtype === 'topic') {
            return '📌'
          }
          return '📰'
        }
        return '🔔'
      },
      formatTime: function (time) {
        if (!time) return ''
        var date = new Date(time)
        var now = new Date()
        var diffMs = now - date
        var diffMins = Math.floor(diffMs / (1000 * 60))
        var diffHours = Math.floor(diffMs / (1000 * 60 * 60))
        var diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
        
        if (diffMins < 1) return '刚刚'
        if (diffMins < 60) return diffMins + '分钟前'
        if (diffHours < 24) return diffHours + '小时前'
        if (diffDays < 7) return diffDays + '天前'
        
        var month = date.getMonth() + 1
        var day = date.getDate()
        var year = date.getFullYear()
        if (year === now.getFullYear()) {
          return month + '月' + day + '日'
        }
        return year + '年' + month + '月' + day + '日'
      },
      handleNotificationClick: function (item) {
        if (!item.isRead) {
          this.$store.dispatch('MARK_NOTIFICATION_AS_READ', item.id)
        }
        this.navigateToSource(item)
      },
      navigateToSource: function (item) {
        if (item.source && item.source.type) {
          var sourceType = item.source.type
          var sourceId = item.source.id
          
          if (sourceType === 'story') {
            this.$router.push('/detail/' + sourceId)
          } else if (sourceType === 'user') {
            this.$router.push('/user/' + sourceId)
          } else if (sourceType === 'topic') {
            this.$router.push('/square?topic=' + sourceId)
          } else if (sourceType === 'activity') {
            this.$router.push('/hot')
          }
        } else if (item.fromUser && (item.subtype === 'follow' || item.type === 'interaction')) {
          this.$router.push('/user/' + item.fromUser.id)
        }
      },
      handleMarkAllRead: function () {
        var self = this
        this.$store.dispatch('MARK_ALL_NOTIFICATIONS_AS_READ').then(function () {
          self.fetchNotifications()
        })
      },
      getEmptyMessage: function () {
        if (this.activeTab === 'all') {
          return '暂无任何通知'
        } else if (this.activeTab === 'interaction') {
          return '暂无互动通知'
        } else if (this.activeTab === 'platform') {
          return '暂无平台公告'
        } else if (this.activeTab === 'subscription') {
          return '暂无订阅更新'
        }
        return '暂无通知'
      }
    },
    activated: function () {
      var self = this
      if (this.currentUser) {
        this.fetchNotifications()
      } else {
        this.$store.dispatch('FETCH_CURRENT_USER').then(function () {
          self.fetchNotifications()
        })
      }
    },
    beforeMount: function () {
      if (!this.currentUser) {
        this.$store.dispatch('FETCH_CURRENT_USER')
      } else {
        this.fetchNotifications()
      }
    }
  }
</script>

<style>
  .notifications-page {
    background-color: #f5f5f5;
    min-height: calc(100vh - 45px);
    padding-bottom: 20px;
  }

  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    background-color: #fff;
    margin-bottom: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .page-title {
    font-size: 20px;
    font-weight: 700;
    color: #333;
    margin: 0;
  }

  .unread-total {
    font-size: 13px;
    color: #ff4d4f;
    background-color: #fff1f0;
    padding: 4px 10px;
    border-radius: 12px;
    font-weight: 500;
  }

  .mark-all-read-btn {
    padding: 8px 16px;
    font-size: 13px;
    color: #009dd7;
    background-color: rgba(0, 157, 215, 0.08);
    border: none;
    border-radius: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 500;
  }

  .mark-all-read-btn:hover {
    background-color: rgba(0, 157, 215, 0.15);
  }

  .tabs-container {
    background-color: #fff;
    margin-bottom: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  }

  .tabs-wrapper {
    display: flex;
    padding: 0 16px;
    gap: 4px;
  }

  .tab-item {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 14px 8px;
    background: none;
    border: none;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 0.3s ease;
    position: relative;
    min-width: 0;
  }

  .tab-item:hover {
    background-color: #fafafa;
  }

  .tab-item.active {
    border-bottom-color: #009dd7;
  }

  .tab-item.active .tab-text {
    color: #009dd7;
    font-weight: 600;
  }

  .tab-text {
    font-size: 14px;
    color: #666;
    white-space: nowrap;
  }

  .tab-badge {
    min-width: 16px;
    height: 16px;
    padding: 0 5px;
    border-radius: 8px;
    background-color: #ff4d4f;
    color: #fff;
    font-size: 11px;
    font-weight: bold;
    line-height: 16px;
    text-align: center;
  }

  .notifications-content {
    padding: 0 16px;
  }

  .notifications-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .notification-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 16px;
    background-color: #fff;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    position: relative;
  }

  .notification-item:hover {
    background-color: #fafafa;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }

  .notification-item.is-unread {
    background-color: #f0f7ff;
    border-left: 3px solid #009dd7;
  }

  .notification-item.is-unread:hover {
    background-color: #e6f3ff;
  }

  .notification-icon-wrapper {
    position: relative;
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
    border-radius: 12px;
  }

  .notification-icon {
    font-size: 24px;
  }

  .unread-dot {
    position: absolute;
    top: 2px;
    right: 2px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #ff4d4f;
    border: 2px solid #fff;
  }

  .notification-content {
    flex: 1;
    min-width: 0;
  }

  .notification-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 6px;
  }

  .notification-title {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin: 0;
    line-height: 1.3;
  }

  .notification-time {
    font-size: 12px;
    color: #999;
    flex-shrink: 0;
    white-space: nowrap;
  }

  .notification-desc {
    font-size: 14px;
    color: #666;
    margin: 0 0 8px 0;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .notification-source {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
  }

  .source-label {
    color: #999;
  }

  .source-info {
    color: #009dd7;
    font-weight: 500;
  }

  .source-arrow {
    color: #009dd7;
    font-weight: bold;
  }

  .notification-from {
    flex-shrink: 0;
    margin-left: 8px;
  }

  .from-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 2px solid #f0f0f0;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80px 20px;
    text-align: center;
  }

  .empty-icon {
    font-size: 64px;
    margin-bottom: 16px;
  }

  .empty-text {
    font-size: 14px;
    color: #999;
    margin: 0;
  }

  @media (max-width: 800px) {
    .page-header {
      padding: 14px 16px;
    }

    .page-title {
      font-size: 18px;
    }

    .tabs-wrapper {
      padding: 0 12px;
      gap: 2px;
    }

    .tab-item {
      padding: 12px 6px;
      flex-direction: column;
      gap: 2px;
    }

    .tab-text {
      font-size: 12px;
    }

    .notifications-content {
      padding: 0 12px;
    }

    .notification-item {
      padding: 14px;
      gap: 10px;
    }

    .notification-icon-wrapper {
      width: 44px;
      height: 44px;
      border-radius: 10px;
    }

    .notification-icon {
      font-size: 22px;
    }

    .notification-title {
      font-size: 14px;
    }

    .notification-desc {
      font-size: 13px;
    }

    .from-avatar {
      width: 32px;
      height: 32px;
    }
  }

  .notifications-page {
    transition: background-color 0.3s ease;
  }
  .page-header,
  .tabs-container,
  .notification-item,
  .page-title,
  .unread-total,
  .mark-all-read-btn,
  .tab-item,
  .tab-text,
  .notification-title,
  .notification-time,
  .notification-desc,
  .source-label,
  .source-info,
  .source-arrow,
  .empty-text,
  .notification-icon-wrapper,
  .unread-dot,
  .from-avatar {
    transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
  }

  .theme-dark .notifications-page {
    background-color: #1a1a1a;
  }

  .theme-dark .page-header {
    background-color: #2a2a2a;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .theme-dark .page-title {
    color: #e0e0e0;
  }

  .theme-dark .unread-total {
    color: #ff6b6b;
    background-color: rgba(255, 107, 107, 0.15);
  }

  .theme-dark .mark-all-read-btn {
    color: #00a8e8;
    background-color: rgba(0, 168, 232, 0.12);
  }

  .theme-dark .mark-all-read-btn:hover {
    background-color: rgba(0, 168, 232, 0.2);
  }

  .theme-dark .tabs-container {
    background-color: #2a2a2a;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .theme-dark .tab-item:hover {
    background-color: #3a3a3a;
  }

  .theme-dark .tab-item.active {
    border-bottom-color: #00a8e8;
  }

  .theme-dark .tab-item.active .tab-text {
    color: #00a8e8;
  }

  .theme-dark .tab-text {
    color: #a0a0a0;
  }

  .theme-dark .tab-badge {
    background-color: #ff4d4f;
    box-shadow: none;
  }

  .theme-dark .notification-item {
    background-color: #2a2a2a;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .theme-dark .notification-item:hover {
    background-color: #353535;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  }

  .theme-dark .notification-item.is-unread {
    background-color: #1a2a3a;
    border-left-color: #00a8e8;
  }

  .theme-dark .notification-item.is-unread:hover {
    background-color: #203040;
  }

  .theme-dark .notification-icon-wrapper {
    background: linear-gradient(135deg, #3a3a3a 0%, #303030 100%);
  }

  .theme-dark .unread-dot {
    background-color: #ff4d4f;
    border-color: #2a2a2a;
  }

  .theme-dark .notification-title {
    color: #e0e0e0;
  }

  .theme-dark .notification-time {
    color: #707070;
  }

  .theme-dark .notification-desc {
    color: #b0b0b0;
  }

  .theme-dark .source-label {
    color: #707070;
  }

  .theme-dark .source-info {
    color: #00a8e8;
  }

  .theme-dark .source-arrow {
    color: #00a8e8;
  }

  .theme-dark .from-avatar {
    border-color: #3a3a3a;
  }

  .theme-dark .empty-text {
    color: #707070;
  }

  .theme-eye .notifications-page {
    background-color: #f2f9e8;
  }

  .theme-eye .page-header {
    background-color: #f8fcf2;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  }

  .theme-eye .page-title {
    color: #33691e;
  }

  .theme-eye .unread-total {
    color: #e65100;
    background-color: #fff3e0;
  }

  .theme-eye .mark-all-read-btn {
    color: #689f38;
    background-color: rgba(139, 195, 74, 0.1);
  }

  .theme-eye .mark-all-read-btn:hover {
    background-color: rgba(139, 195, 74, 0.18);
  }

  .theme-eye .tabs-container {
    background-color: #f8fcf2;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  }

  .theme-eye .tab-item:hover {
    background-color: #e8f5e0;
  }

  .theme-eye .tab-item.active {
    border-bottom-color: #8bc34a;
  }

  .theme-eye .tab-item.active .tab-text {
    color: #689f38;
  }

  .theme-eye .tab-text {
    color: #666;
  }

  .theme-eye .notification-item {
    background-color: #f8fcf2;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  }

  .theme-eye .notification-item:hover {
    background-color: #e8f5e0;
    box-shadow: 0 2px 8px rgba(139, 195, 74, 0.15);
  }

  .theme-eye .notification-item.is-unread {
    background-color: #e8f5e0;
    border-left-color: #8bc34a;
  }

  .theme-eye .notification-item.is-unread:hover {
    background-color: #c8e0b0;
  }

  .theme-eye .notification-icon-wrapper {
    background: linear-gradient(135deg, #e8f5e0 0%, #c8e0b0 100%);
  }

  .theme-eye .unread-dot {
    border-color: #f8fcf2;
  }

  .theme-eye .notification-title {
    color: #33691e;
  }

  .theme-eye .notification-time {
    color: #888;
  }

  .theme-eye .notification-desc {
    color: #666;
  }

  .theme-eye .source-label {
    color: #888;
  }

  .theme-eye .source-info {
    color: #689f38;
  }

  .theme-eye .source-arrow {
    color: #689f38;
  }

  .theme-eye .from-avatar {
    border-color: #c8e0b0;
  }

  .theme-eye .empty-text {
    color: #888;
  }
</style>