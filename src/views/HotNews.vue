<template>
  <div class="hot-news-page" @click="hideRightClickMenu" @contextmenu.prevent>
    <div class="category-tabs">
      <button 
        class="tab-btn" 
        :class="{ active: currentCategory === 'all' }"
        @click="switchCategory('all')"
      >
        总榜
      </button>
      <button 
        class="tab-btn" 
        :class="{ active: currentCategory === 'tech' }"
        @click="switchCategory('tech')"
      >
        技术榜
      </button>
      <button 
        class="tab-btn" 
        :class="{ active: currentCategory === 'entertainment' }"
        @click="switchCategory('entertainment')"
      >
        娱乐榜
      </button>
      <button 
        class="tab-btn" 
        :class="{ active: currentCategory === 'society' }"
        @click="switchCategory('society')"
      >
        社会榜
      </button>
    </div>

    <div class="ranking-section" v-if="!isSearching && !hasSearchResults">
      <h2 class="section-title">
        今日热点排行榜
        <span class="subtitle">实时更新 · 热度排行</span>
      </h2>
      <div class="ranking-list">
        <div 
          v-for="(news, index) in displayNews" 
          :key="news.id"
          class="ranking-item"
          @contextmenu.prevent="handleRightClick($event, news)"
        >
          <div class="ranking-number" :class="{ 'top-three': index < 3 }">
            {{ index + 1 }}
          </div>
          <router-link :to="'/detail/' + news.id" class="ranking-content">
            <div class="ranking-info">
              <h3 class="ranking-title">{{ news.title }}</h3>
              <div class="ranking-meta">
                <span class="ranking-category">{{ news.category }}</span>
                <span class="ranking-hot">🔥 {{ formatHotScore(news.hotScore) }}</span>
                <span class="ranking-trend" :class="news.trend">
                  {{ getTrendIcon(news.trend) }}
                </span>
              </div>
            </div>
            <div class="ranking-image" v-if="news.images && news.images[0]">
              <img :src="news.images[0]" :alt="news.title" />
            </div>
          </router-link>
        </div>
      </div>
    </div>

    <div class="search-results-section" v-else-if="isSearching || hasSearchResults">
      <h2 class="section-title">
        搜索结果
        <span class="subtitle">关键词："{{ searchKeyword }}"</span>
      </h2>
      <div class="search-results-list" v-if="searchResults.length > 0">
        <div 
          v-for="(news, index) in searchResults" 
          :key="news.id"
          class="search-item"
          @contextmenu.prevent="handleRightClick($event, news)"
        >
          <router-link :to="'/detail/' + news.id" class="search-content">
            <div class="search-info">
              <h3 class="search-title">{{ news.title }}</h3>
              <div class="search-meta">
                <span class="search-category">{{ news.category }}</span>
                <span class="search-hot">🔥 {{ formatHotScore(news.hotScore) }}</span>
              </div>
            </div>
            <div class="search-image" v-if="news.images && news.images[0]">
              <img :src="news.images[0]" :alt="news.title" />
            </div>
          </router-link>
        </div>
      </div>
      <div class="no-results" v-else>
        <p>没有找到相关新闻</p>
        <p class="hint">试试其他关键词</p>
      </div>
    </div>

    <div class="right-click-menu" 
         v-if="rightClickMenu.visible"
         :style="{ left: rightClickMenu.x + 'px', top: rightClickMenu.y + 'px' }"
         @click.stop
    >
      <div class="menu-item" @click="handleNotInterested">
        <span class="menu-icon">🙅</span>
        <span class="menu-text">不感兴趣</span>
      </div>
      <div class="menu-item" @click="handleReport">
        <span class="menu-icon">🚨</span>
        <span class="menu-text">举报</span>
      </div>
      <div class="menu-item" @click="handleBlackList">
        <span class="menu-icon">🚫</span>
        <span class="menu-text">拉黑</span>
      </div>
    </div>

    <div class="report-modal" v-if="showReportModal">
      <div class="modal-overlay" @click="showReportModal = false"></div>
      <div class="modal-content">
        <h3 class="modal-title">举报新闻</h3>
        <p class="modal-subtitle">请选择举报原因</p>
        <div class="reason-list">
          <div 
            class="reason-item" 
            :class="{ selected: selectedReason === 'spam' }"
            @click="selectedReason = 'spam'"
          >
            📧 垃圾广告
          </div>
          <div 
            class="reason-item" 
            :class="{ selected: selectedReason === 'fake' }"
            @click="selectedReason = 'fake'"
          >
            🎭 虚假信息
          </div>
          <div 
            class="reason-item" 
            :class="{ selected: selectedReason === 'violence' }"
            @click="selectedReason = 'violence'"
          >
            ⚠️ 暴力低俗
          </div>
          <div 
            class="reason-item" 
            :class="{ selected: selectedReason === 'other' }"
            @click="selectedReason = 'other'"
          >
            📋 其他原因
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-cancel" @click="showReportModal = false">取消</button>
          <button class="btn-submit" @click="submitReport" :disabled="!selectedReason">提交</button>
        </div>
      </div>
    </div>

    <div class="toast" v-if="showToast">{{ toastMessage }}</div>
  </div>
</template>

<script>
  import { mapState } from 'vuex'
  import config from '../../config'

  const basePath = config.basePath

  var fetchHotNews = function (store, category) {
    return store.dispatch('FETCH_HOT_NEWS', category)
  }

  export default {
    data: function () {
      return {
        showReportModal: false,
        selectedReason: '',
        showToast: false,
        toastMessage: ''
      }
    },
    computed: {
      ...mapState({
        hotNews: state => state.hotNews,
        searchKeyword: state => state.searchKeyword,
        searchResults: state => state.searchResults,
        currentCategory: state => state.hotNewsCategory,
        rightClickMenu: state => state.rightClickMenu
      }),
      isSearching: function () {
        return this.$route.query && this.$route.query.q
      },
      hasSearchResults: function () {
        return this.searchResults.length > 0 || (this.searchKeyword && this.searchKeyword.trim())
      },
      displayNews: function () {
        return this.hotNews
      }
    },
    methods: {
      switchCategory: function (category) {
        fetchHotNews(this.$store, category)
      },
      formatHotScore: function (score) {
        if (score >= 10000) {
          return (score / 10000).toFixed(1) + '万'
        }
        return score
      },
      getTrendIcon: function (trend) {
        if (trend === 'hot') {
          return '🔥 爆'
        } else if (trend === 'up') {
          return '↑ 升'
        }
        return '→ 平'
      },
      handleRightClick: function (event, news) {
        this.$store.dispatch('SHOW_RIGHT_CLICK_MENU', {
          x: event.clientX,
          y: event.clientY,
          news: news
        })
      },
      hideRightClickMenu: function () {
        this.$store.dispatch('HIDE_RIGHT_CLICK_MENU')
      },
      handleNotInterested: function () {
        const news = this.rightClickMenu.news
        if (news) {
          this.$store.dispatch('ADD_TO_NOT_INTERESTED', news.id)
          this.hideRightClickMenu()
          this.showToastMessage('已标记为不感兴趣')
        }
      },
      handleReport: function () {
        this.hideRightClickMenu()
        this.showReportModal = true
      },
      handleBlackList: function () {
        const news = this.rightClickMenu.news
        if (news) {
          this.$store.dispatch('ADD_TO_BLACK_LIST', news.id)
          this.hideRightClickMenu()
          this.showToastMessage('已加入黑名单')
        }
      },
      submitReport: function () {
        if (!this.selectedReason) return
        const news = this.rightClickMenu.news
        if (news) {
          this.$store.dispatch('REPORT_NEWS', {
            newsId: news.id,
            reason: this.selectedReason
          })
          this.showReportModal = false
          this.selectedReason = ''
          this.showToastMessage('举报已提交，感谢您的反馈')
        }
      },
      showToastMessage: function (message) {
        this.toastMessage = message
        this.showToast = true
        setTimeout(() => {
          this.showToast = false
        }, 2000)
      }
    },
    preFetch: function (store, route) {
      if (route.query && route.query.q) {
        return store.dispatch('SEARCH_NEWS', route.query.q)
      }
      return fetchHotNews(store, 'all')
    },
    beforeMount: function () {
      if (this.$route.query && this.$route.query.q) {
        this.$store.dispatch('SEARCH_NEWS', this.$route.query.q)
      } else {
        fetchHotNews(this.$store, 'all')
      }
    },
    watch: {
      '$route': function (to, from) {
        if (to.query && to.query.q) {
          this.$store.dispatch('SEARCH_NEWS', to.query.q)
        } else {
          fetchHotNews(this.$store, 'all')
        }
      }
    }
  }
</script>

<style>
  .hot-news-page {
    background-color: #f5f5f5;
    min-height: calc(100vh - 45px);
    position: relative;
  }

  .category-tabs {
    display: flex;
    background-color: #fff;
    padding: 12px 16px;
    border-bottom: 1px solid #eee;
    position: sticky;
    top: 45px;
    z-index: 10;
  }

  .tab-btn {
    padding: 8px 20px;
    border: none;
    background: none;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    border-radius: 20px;
    margin-right: 8px;
    transition: all 0.3s ease;
  }

  .tab-btn:hover {
    background-color: #f0f0f0;
  }

  .tab-btn.active {
    background-color: #009dd7;
    color: #fff;
    font-weight: 600;
  }

  .section-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin: 20px 16px 12px;
    display: flex;
    align-items: baseline;
  }

  .subtitle {
    font-size: 12px;
    color: #999;
    margin-left: 8px;
    font-weight: 400;
  }

  .ranking-list {
    background-color: #fff;
    margin: 0 16px 20px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .ranking-item {
    display: flex;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid #f0f0f0;
    transition: background-color 0.2s ease;
  }

  .ranking-item:last-child {
    border-bottom: none;
  }

  .ranking-item:hover {
    background-color: #fafafa;
  }

  .ranking-number {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: 600;
    color: #999;
    background-color: #f5f5f5;
    border-radius: 50%;
    margin-right: 12px;
    flex-shrink: 0;
  }

  .ranking-number.top-three {
    background-color: #009dd7;
    color: #fff;
  }

  .ranking-number.top-three + .ranking-content .ranking-title {
    color: #009dd7;
  }

  .ranking-content {
    display: flex;
    align-items: center;
    flex: 1;
    text-decoration: none;
    color: inherit;
  }

  .ranking-info {
    flex: 1;
    margin-right: 12px;
  }

  .ranking-title {
    font-size: 15px;
    color: #333;
    margin-bottom: 8px;
    line-height: 1.4;
    font-weight: 500;
  }

  .ranking-meta {
    display: flex;
    align-items: center;
    font-size: 12px;
  }

  .ranking-category {
    padding: 2px 8px;
    background-color: #e8f5fc;
    color: #009dd7;
    border-radius: 4px;
    margin-right: 12px;
  }

  .ranking-hot {
    color: #ff6b6b;
    margin-right: 12px;
  }

  .ranking-trend {
    color: #999;
  }

  .ranking-trend.hot {
    color: #ff6b6b;
  }

  .ranking-trend.up {
    color: #52c41a;
  }

  .ranking-image {
    width: 80px;
    height: 60px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
  }

  .ranking-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .search-results-list {
    background-color: #fff;
    margin: 0 16px 20px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .search-item {
    display: flex;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid #f0f0f0;
    transition: background-color 0.2s ease;
  }

  .search-item:last-child {
    border-bottom: none;
  }

  .search-item:hover {
    background-color: #fafafa;
  }

  .search-content {
    display: flex;
    align-items: center;
    flex: 1;
    text-decoration: none;
    color: inherit;
  }

  .search-info {
    flex: 1;
    margin-right: 12px;
  }

  .search-title {
    font-size: 15px;
    color: #333;
    margin-bottom: 8px;
    line-height: 1.4;
    font-weight: 500;
  }

  .search-meta {
    display: flex;
    align-items: center;
    font-size: 12px;
  }

  .search-category {
    padding: 2px 8px;
    background-color: #e8f5fc;
    color: #009dd7;
    border-radius: 4px;
    margin-right: 12px;
  }

  .search-hot {
    color: #ff6b6b;
  }

  .search-image {
    width: 80px;
    height: 60px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
  }

  .search-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .no-results {
    text-align: center;
    padding: 60px 20px;
    color: #999;
  }

  .no-results .hint {
    font-size: 12px;
    margin-top: 8px;
  }

  .right-click-menu {
    position: fixed;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    overflow: hidden;
    min-width: 140px;
  }

  .menu-item {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .menu-item:hover {
    background-color: #f5f5f5;
  }

  .menu-item + .menu-item {
    border-top: 1px solid #f0f0f0;
  }

  .menu-icon {
    margin-right: 10px;
    font-size: 16px;
  }

  .menu-text {
    font-size: 14px;
    color: #333;
  }

  .report-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1001;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
  }

  .modal-content {
    position: relative;
    background-color: #fff;
    border-radius: 16px;
    padding: 24px;
    width: 90%;
    max-width: 360px;
    z-index: 1;
  }

  .modal-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin-bottom: 8px;
    text-align: center;
  }

  .modal-subtitle {
    font-size: 14px;
    color: #999;
    margin-bottom: 20px;
    text-align: center;
  }

  .reason-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 20px;
  }

  .reason-item {
    padding: 12px;
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 14px;
    color: #666;
  }

  .reason-item:hover {
    border-color: #009dd7;
    background-color: #f5faff;
  }

  .reason-item.selected {
    border-color: #009dd7;
    background-color: #e8f5fc;
    color: #009dd7;
    font-weight: 500;
  }

  .modal-actions {
    display: flex;
    gap: 12px;
  }

  .btn-cancel,
  .btn-submit {
    flex: 1;
    padding: 12px;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .btn-cancel {
    background-color: #f5f5f5;
    color: #666;
  }

  .btn-cancel:hover {
    background-color: #e8e8e8;
  }

  .btn-submit {
    background-color: #009dd7;
    color: #fff;
  }

  .btn-submit:hover:not(:disabled) {
    background-color: #0088bb;
  }

  .btn-submit:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }

  .toast {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: rgba(0, 0, 0, 0.8);
    color: #fff;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 14px;
    z-index: 2000;
    animation: fadeIn 0.2s ease;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (max-width: 800px) {
    .category-tabs {
      padding: 10px 12px;
      overflow-x: auto;
      top: 45px;
    }

    .tab-btn {
      padding: 6px 16px;
      font-size: 13px;
      white-space: nowrap;
    }

    .section-title {
      font-size: 16px;
      margin: 16px 12px 8px;
    }

    .ranking-list,
    .search-results-list {
      margin: 0 12px 16px;
      border-radius: 8px;
    }

    .ranking-item,
    .search-item {
      padding: 12px;
    }

    .ranking-number {
      width: 28px;
      height: 28px;
      font-size: 14px;
    }

    .ranking-title,
    .search-title {
      font-size: 14px;
    }

    .ranking-image,
    .search-image {
      width: 70px;
      height: 52px;
    }

    .reason-list {
      grid-template-columns: 1fr;
    }
  }
</style>
