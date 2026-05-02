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

    <div class="recent-reading-section" v-if="recentReading && recentReading.length > 0">
      <div class="section-header">
        <h3 class="section-title">
          <span class="title-icon">📖</span>
          最近阅读
        </h3>
        <span class="section-hint">点击可继续阅读</span>
      </div>
      <div class="recent-reading-list">
        <div 
          class="recent-reading-item" 
          v-for="item in recentReading" 
          :key="item.id"
          @click="handleContinueReading(item)"
        >
          <div class="recent-item-cover" v-if="item.images && item.images.length > 0">
            <img :src="item.images[0]" alt="" class="recent-cover-image">
            <div class="progress-overlay">
              <div class="progress-bar" :style="{ width: item.readProgress + '%' }"></div>
            </div>
          </div>
          <div class="recent-item-cover placeholder-cover" v-else>
            <span class="placeholder-icon">📄</span>
          </div>
          <div class="recent-item-info">
            <h4 class="recent-item-title">{{ item.title }}</h4>
            <div class="recent-item-meta">
              <span class="meta-time">{{ formatReadDate(item.readAt) }}</span>
              <span class="meta-progress">已读 {{ item.readProgress || 0 }}%</span>
            </div>
          </div>
          <span class="continue-btn">继续阅读 →</span>
        </div>
      </div>
    </div>

    <div class="reading-stats-section" v-if="readingStatistics">
      <div class="section-header">
        <h3 class="section-title">
          <span class="title-icon">📊</span>
          阅读统计
        </h3>
      </div>
      <div class="stats-cards">
        <div class="stats-card">
          <div class="stats-icon weekly-icon">📅</div>
          <div class="stats-info">
            <div class="stats-value">{{ readingStatistics.weeklyReadCount }}</div>
            <div class="stats-label">本周阅读（篇）</div>
          </div>
        </div>
        <div class="stats-card">
          <div class="stats-icon time-icon">⏱️</div>
          <div class="stats-info">
            <div class="stats-value">{{ formatDuration(readingStatistics.weeklyReadDuration) }}</div>
            <div class="stats-label">本周时长</div>
          </div>
        </div>
        <div class="stats-card">
          <div class="stats-icon total-icon">📚</div>
          <div class="stats-info">
            <div class="stats-value">{{ readingStatistics.totalReadCount }}</div>
            <div class="stats-label">总阅读（篇）</div>
          </div>
        </div>
        <div class="stats-card">
          <div class="stats-icon duration-icon">⌛</div>
          <div class="stats-info">
            <div class="stats-value">{{ formatDuration(readingStatistics.totalReadDuration) }}</div>
            <div class="stats-label">总时长</div>
          </div>
        </div>
      </div>
      <div class="stats-extra" v-if="readingStatistics.avgReadDurationPerArticle > 0">
        <span class="extra-item">
          <span class="extra-label">平均阅读时长：</span>
          <span class="extra-value">{{ formatDuration(readingStatistics.avgReadDurationPerArticle) }}/篇</span>
        </span>
        <span class="extra-item" v-if="readingStatistics.mostActiveTimeSlot">
          <span class="extra-label">活跃时段：</span>
          <span class="extra-value">{{ readingStatistics.mostActiveTimeSlot }}</span>
        </span>
      </div>
    </div>

    <div class="tabs-section">
      <div class="tabs-container">
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'posts' }"
          @click="activeTab = 'posts'; exitBatchMode()"
        >
          <span class="tab-icon">📝</span>
          <span class="tab-text">我的文章</span>
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'favorites' }"
          @click="activeTab = 'favorites'; exitBatchMode()"
        >
          <span class="tab-icon">⭐</span>
          <span class="tab-text">我的收藏</span>
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'likes' }"
          @click="activeTab = 'likes'; exitBatchMode()"
        >
          <span class="tab-icon">❤️</span>
          <span class="tab-text">我的点赞</span>
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'history' }"
          @click="activeTab = 'history'; exitBatchMode()"
        >
          <span class="tab-icon">🕐</span>
          <span class="tab-text">阅读历史</span>
        </button>
      </div>
    </div>

    <div class="content-section">
      <div class="list-action-bar" v-if="currentTabSupportsBatch">
        <button 
          class="action-btn batch-btn"
          :class="{ active: batchSelectionMode }"
          @click="toggleBatchMode"
        >
          {{ batchSelectionMode ? '取消选择' : '批量管理' }}
        </button>
        <div class="batch-actions" v-if="batchSelectionMode">
          <button 
            class="action-btn select-all-btn"
            :class="{ allSelected: isAllSelected }"
            @click="toggleSelectAll"
          >
            {{ isAllSelected ? '取消全选' : '全选' }}
          </button>
          <button 
            class="action-btn delete-btn"
            :disabled="selectedItems.length === 0"
            @click="confirmBatchDelete"
          >
            删除 ({{ selectedItems.length }})
          </button>
        </div>
      </div>

      <div class="tab-content">
        <div class="posts-list" v-if="getCurrentList().length > 0">
          <div 
            class="post-card-wrapper"
            v-for="item in getCurrentList()" 
            :key="item.id"
          >
            <div 
              class="selection-checkbox"
              v-if="batchSelectionMode && currentTabSupportsBatch"
              :class="{ selected: selectedItems.includes(item.id) }"
              @click.stop="toggleItemSelection(item.id)"
            >
              <span class="check-mark" v-if="selectedItems.includes(item.id)">✓</span>
            </div>
            <router-link 
              :to="'/detail/' + item.id" 
              class="post-card"
              :class="{ 'with-selection': batchSelectionMode && currentTabSupportsBatch }"
            >
              <div class="post-content">
                <h3 class="post-title">{{ item.title }}</h3>
                <p class="post-date" v-if="item.readAt">
                  阅读于 {{ formatReadDate(item.readAt) }}
                  <span v-if="item.readingDuration" class="read-duration">
                    · 阅读 {{ formatDuration(item.readingDuration) }}
                  </span>
                </p>
                <p class="post-date" v-else>{{ formatDate(item.ga_prefix) }}</p>
              </div>
              <div class="post-image-wrapper" v-if="item.images && item.images.length > 0">
                <img :src="item.images[0]" alt="" class="post-image">
              </div>
            </router-link>
          </div>
        </div>
        <div class="no-posts" v-else>
          <p>{{ getEmptyMessage() }}</p>
        </div>
      </div>
    </div>

    <div class="delete-modal" v-if="showDeleteConfirm" @click="hideDeleteConfirm">
      <div class="modal-content" @click.stop>
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-message">确定要删除选中的 {{ selectedItems.length }} 条记录吗？此操作不可恢复。</p>
        <div class="modal-actions">
          <button class="modal-btn cancel-btn" @click="hideDeleteConfirm">取消</button>
          <button class="modal-btn confirm-btn" @click="executeBatchDelete">确认删除</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data: function () {
      return {
        activeTab: 'posts',
        showDeleteConfirm: false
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
      },
      readingHistory: function () {
        return this.$store.state.readingHistory || []
      },
      recentReading: function () {
        return this.$store.state.recentReading || []
      },
      readingStatistics: function () {
        return this.$store.state.readingStatistics
      },
      batchSelectionMode: function () {
        return this.$store.state.batchSelectionMode
      },
      selectedItems: function () {
        return this.$store.state.selectedItems || []
      },
      currentTabSupportsBatch: function () {
        return ['favorites', 'likes', 'history'].includes(this.activeTab)
      },
      isAllSelected: function () {
        const currentList = this.getCurrentList()
        return currentList.length > 0 && 
               this.selectedItems.length === currentList.length
      }
    },
    methods: {
      fetchUserData: function () {
        if (this.currentUser) {
          var userId = this.currentUser.id
          this.$store.dispatch('FETCH_USER_POSTS', userId)
          this.$store.dispatch('FETCH_USER_LIKED_STORIES', userId)
          this.$store.dispatch('FETCH_USER_FAVORITED_STORIES', userId)
          this.$store.dispatch('FETCH_READING_HISTORY')
          this.$store.dispatch('FETCH_RECENT_READING')
          this.$store.dispatch('FETCH_READING_STATISTICS')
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
      formatReadDate: function (readAt) {
        if (!readAt) return ''
        var date = new Date(readAt)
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
        return month + '月' + day + '日'
      },
      formatDuration: function (seconds) {
        if (!seconds || seconds <= 0) return '0分钟'
        var mins = Math.floor(seconds / 60)
        var hours = Math.floor(mins / 60)
        
        if (hours > 0) {
          var remainingMins = mins % 60
          if (remainingMins > 0) {
            return hours + '小时' + remainingMins + '分钟'
          }
          return hours + '小时'
        }
        return mins + '分钟'
      },
      getCurrentList: function () {
        if (this.activeTab === 'posts') {
          return this.userPosts
        } else if (this.activeTab === 'favorites') {
          return this.userFavoritedStories
        } else if (this.activeTab === 'likes') {
          return this.userLikedStories
        } else if (this.activeTab === 'history') {
          return this.readingHistory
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
        } else if (this.activeTab === 'history') {
          return '暂无阅读历史'
        }
        return '暂无数据'
      },
      handleContinueReading: function (item) {
        var self = this
        localStorage.setItem('continueReading_' + item.id, JSON.stringify({
          scrollPosition: item.scrollPosition || 0,
          timestamp: Date.now()
        }))
        this.$router.push('/detail/' + item.id)
      },
      toggleBatchMode: function () {
        this.$store.dispatch('SET_BATCH_SELECTION_MODE', !this.batchSelectionMode)
      },
      exitBatchMode: function () {
        this.$store.dispatch('SET_BATCH_SELECTION_MODE', false)
      },
      toggleItemSelection: function (itemId) {
        this.$store.dispatch('TOGGLE_ITEM_SELECTION', itemId)
      },
      toggleSelectAll: function () {
        var allItemIds = this.getCurrentList().map(function (item) { return item.id })
        this.$store.dispatch('TOGGLE_SELECT_ALL_ITEMS', allItemIds)
      },
      confirmBatchDelete: function () {
        if (this.selectedItems.length === 0) return
        this.showDeleteConfirm = true
      },
      hideDeleteConfirm: function () {
        this.showDeleteConfirm = false
      },
      executeBatchDelete: function () {
        var self = this
        var actionName
        if (this.activeTab === 'favorites') {
          actionName = 'BATCH_DELETE_FAVORITES'
        } else if (this.activeTab === 'likes') {
          actionName = 'BATCH_DELETE_LIKES'
        } else if (this.activeTab === 'history') {
          actionName = 'BATCH_DELETE_READING_HISTORY'
        }
        
        if (!actionName) {
          this.hideDeleteConfirm()
          return
        }
        
        this.$store.dispatch(actionName, this.selectedItems.slice()).then(function () {
          self.exitBatchMode()
          self.hideDeleteConfirm()
        }).catch(function (err) {
          console.error('批量删除失败:', err)
        })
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
    },
    beforeRouteLeave: function (to, from, next) {
      this.exitBatchMode()
      next()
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

  .recent-reading-section {
    background-color: #fff;
    margin: 0 16px 16px 16px;
    border-radius: 12px;
    padding: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  .section-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin: 0;
  }

  .title-icon {
    font-size: 18px;
  }

  .section-hint {
    font-size: 12px;
    color: #999;
  }

  .recent-reading-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .recent-reading-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background-color: #fafafa;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .recent-reading-item:hover {
    background-color: #f0f7ff;
    box-shadow: 0 2px 8px rgba(0, 157, 215, 0.1);
  }

  .recent-item-cover {
    position: relative;
    width: 80px;
    height: 60px;
    flex-shrink: 0;
    border-radius: 8px;
    overflow: hidden;
  }

  .recent-cover-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .placeholder-cover {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #e0e0e0;
  }

  .placeholder-icon {
    font-size: 24px;
  }

  .progress-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background-color: rgba(255, 255, 255, 0.3);
  }

  .progress-bar {
    height: 100%;
    background: linear-gradient(90deg, #009dd7, #00c6ff);
    transition: width 0.3s ease;
  }

  .recent-item-info {
    flex: 1;
    min-width: 0;
  }

  .recent-item-title {
    font-size: 14px;
    font-weight: 500;
    color: #333;
    margin: 0 0 6px 0;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .recent-item-meta {
    display: flex;
    gap: 12px;
    font-size: 12px;
    color: #999;
  }

  .continue-btn {
    font-size: 13px;
    color: #009dd7;
    flex-shrink: 0;
    white-space: nowrap;
  }

  .reading-stats-section {
    background-color: #fff;
    margin: 0 16px 16px 16px;
    border-radius: 12px;
    padding: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .stats-cards {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-top: 12px;
  }

  .stats-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px;
    background: linear-gradient(135deg, #f8faff 0%, #f0f7ff 100%);
    border-radius: 10px;
    border: 1px solid #e8f4ff;
  }

  .stats-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }

  .weekly-icon {
    background: linear-gradient(135deg, #009dd7, #00c6ff);
  }

  .time-icon {
    background: linear-gradient(135deg, #52c41a, #73d13d);
  }

  .total-icon {
    background: linear-gradient(135deg, #722ed1, #9254de);
  }

  .duration-icon {
    background: linear-gradient(135deg, #fa8c16, #ffa940);
  }

  .stats-info {
    display: flex;
    flex-direction: column;
  }

  .stats-value {
    font-size: 18px;
    font-weight: 700;
    color: #333;
    line-height: 1.2;
  }

  .stats-label {
    font-size: 12px;
    color: #666;
    margin-top: 4px;
  }

  .stats-extra {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid #f0f0f0;
    font-size: 13px;
  }

  .extra-item {
    color: #666;
  }

  .extra-label {
    color: #999;
  }

  .extra-value {
    color: #333;
    font-weight: 500;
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
    gap: 4px;
  }

  .tab-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 14px 8px;
    background: none;
    border: none;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 0.3s ease;
    position: relative;
    min-width: 0;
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
    font-size: 14px;
  }

  .tab-text {
    font-size: 13px;
    color: #666;
    white-space: nowrap;
  }

  .content-section {
    padding: 0 16px 20px 16px;
  }

  .list-action-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    padding: 0 4px;
  }

  .action-btn {
    padding: 8px 16px;
    font-size: 13px;
    border: none;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .batch-btn {
    background-color: #f0f0f0;
    color: #666;
  }

  .batch-btn:hover {
    background-color: #e0e0e0;
  }

  .batch-btn.active {
    background-color: #009dd7;
    color: #fff;
  }

  .batch-actions {
    display: flex;
    gap: 10px;
  }

  .select-all-btn {
    background-color: #f0f0f0;
    color: #666;
  }

  .select-all-btn:hover {
    background-color: #e0e0e0;
  }

  .select-all-btn.allSelected {
    background-color: #009dd7;
    color: #fff;
  }

  .delete-btn {
    background-color: #fff1f0;
    color: #ff4d4f;
  }

  .delete-btn:hover:not(:disabled) {
    background-color: #ffccc7;
  }

  .delete-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .tab-content {
    min-height: 200px;
  }

  .posts-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .post-card-wrapper {
    display: flex;
    align-items: stretch;
    gap: 10px;
  }

  .selection-checkbox {
    width: 28px;
    height: 28px;
    min-width: 28px;
    margin: auto 0;
    border: 2px solid #d9d9d9;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 14px;
    color: #fff;
    font-weight: bold;
  }

  .selection-checkbox:hover {
    border-color: #009dd7;
  }

  .selection-checkbox.selected {
    background-color: #009dd7;
    border-color: #009dd7;
  }

  .post-card {
    flex: 1;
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

  .post-card.with-selection {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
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
    margin: 0 0 8px 0;
  }

  .post-date {
    font-size: 12px;
    color: #999;
    margin: 0;
  }

  .read-duration {
    color: #009dd7;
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

  .delete-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }

  .modal-content {
    background-color: #fff;
    border-radius: 16px;
    padding: 24px;
    margin: 20px;
    max-width: 360px;
    width: 100%;
  }

  .modal-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin: 0 0 12px 0;
  }

  .modal-message {
    font-size: 14px;
    color: #666;
    margin: 0 0 20px 0;
    line-height: 1.6;
  }

  .modal-actions {
    display: flex;
    gap: 12px;
  }

  .modal-btn {
    flex: 1;
    padding: 12px;
    font-size: 15px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .cancel-btn {
    background-color: #f0f0f0;
    color: #666;
  }

  .cancel-btn:hover {
    background-color: #e0e0e0;
  }

  .confirm-btn {
    background-color: #ff4d4f;
    color: #fff;
  }

  .confirm-btn:hover {
    background-color: #ff7875;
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

    .recent-reading-section,
    .reading-stats-section {
      margin: 0 12px 12px 12px;
      padding: 14px;
    }

    .recent-reading-item {
      padding: 10px;
    }

    .recent-item-cover {
      width: 70px;
      height: 52px;
    }

    .recent-item-title {
      font-size: 13px;
    }

    .stats-cards {
      gap: 10px;
    }

    .stats-card {
      padding: 12px;
      gap: 8px;
    }

    .stats-icon {
      width: 36px;
      height: 36px;
      font-size: 18px;
    }

    .stats-value {
      font-size: 16px;
    }

    .stats-extra {
      flex-direction: column;
      gap: 8px;
    }

    .tabs-section {
      margin: 0 12px 12px 12px;
    }

    .tabs-container {
      gap: 2px;
    }

    .tab-btn {
      padding: 10px 6px;
      flex-direction: column;
      gap: 2px;
    }

    .tab-icon {
      font-size: 16px;
    }

    .tab-text {
      font-size: 11px;
    }

    .content-section {
      padding: 0 12px 16px 12px;
    }

    .list-action-bar {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }

    .batch-actions {
      justify-content: space-between;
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

    .modal-content {
      margin: 16px;
      padding: 20px;
    }
  }
</style>