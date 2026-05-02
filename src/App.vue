<template>
  <div id="app" :class="themeClass">
    <HeaderNavbar />
    <transition
      name="slide"
      :enter-active-class="enterActiveClass"
    >
      <keep-alive>
        <router-view class="view"></router-view>
      </keep-alive>
    </transition>
    <ReadingSettingsPanel />
  </div>
</template>

<script>
  import HeaderNavbar from './components/HeaderNavbar.vue'
  import ReadingSettingsPanel from './components/ReadingSettingsPanel.vue'

  export default {
    components: {
      HeaderNavbar: HeaderNavbar,
      ReadingSettingsPanel: ReadingSettingsPanel
    },
    computed: {
      themeClass: function () {
        const theme = this.$store.state.readingTheme
        const fontSize = this.$store.state.fontSizeLevel
        return 'theme-' + theme + ' font-size-' + fontSize
      }
    },
    data: function () {
      return {
        enterActiveClass: 'animated fadeInRight'
      }
    },
    watch: {
      '$route': function (to, from) {
        var toDepth = to.path.split('/').length
        var fromDepth = from.path.split('/').length
        if (toDepth > fromDepth) {
          this.enterActiveClass = 'animated fadeInRight'
        } else {
          this.enterActiveClass = 'animated fadeInLeft'
        }
      }
    }
  }
</script>

<style>
  @import './assets/carousel.css';
  @import './assets/zhihu.css';
  @import './assets/animate.min.css';

  body {
    font-family:  "Lucida Grande",
                  "Helvetica Neue",
                  Helvetica, Arial,
                  "Hiragino Sans GB",
                  "Hiragino Sans GB W3",
                  "WenQuanYi Micro Hei",
                  "Microsoft YaHei UI",
                  "Microsoft YaHei",
                  sans-serif;
    -webkit-font-smoothing: antialiased;
    margin: 0;
    padding: 0;
  }
  .view {
    max-width: 800px;
    margin: auto;
    padding-top: 56px;
    min-height: 100vh;
    box-sizing: border-box;
  }

  /* 字体大小样式 - 四档调节（全站生效） */
  .font-size-1 {
    --base-font-size: 14px;
    --title-font-size: 24px;
    --subtitle-font-size: 16px;
  }
  .font-size-1 .media-body,
  .font-size-1 .article-body,
  .font-size-1 .article-body p,
  .font-size-1 .article-body h1,
  .font-size-1 .article-body h2,
  .font-size-1 .article-body h3,
  .font-size-1 .article-body h4,
  .font-size-1 .article-body h5,
  .font-size-1 .article-body h6 {
    font-size: 14px !important;
    line-height: 1.8 !important;
  }
  .font-size-1 .detail-title {
    font-size: 24px !important;
  }
  .font-size-1 .list-title {
    font-size: 14px !important;
  }
  .font-size-1 .ranking-title,
  .font-size-1 .post-title {
    font-size: 14px !important;
    line-height: 1.5 !important;
  }
  .font-size-1 .section-title {
    font-size: 16px !important;
  }
  .font-size-1 .ranking-meta,
  .font-size-1 .ranking-category,
  .font-size-1 .ranking-hot,
  .font-size-1 .ranking-trend,
  .font-size-1 .post-date,
  .font-size-1 .user-bio,
  .font-size-1 .stat-label,
  .font-size-1 .subtitle,
  .font-size-1 .tab-btn,
  .font-size-1 .tab-text,
  .font-size-1 .no-posts,
  .font-size-1 .no-results,
  .font-size-1 .no-comments,
  .font-size-1 .comment-text,
  .font-size-1 .commenter-name,
  .font-size-1 .comment-time,
  .font-size-1 .author-name,
  .font-size-1 .author-bio,
  .font-size-1 .action-text,
  .font-size-1 .action-count {
    font-size: 12px !important;
  }
  .font-size-1 .user-name {
    font-size: 18px !important;
  }
  .font-size-1 .stat-number {
    font-size: 14px !important;
  }

  .font-size-2 {
    --base-font-size: 16px;
    --title-font-size: 30px;
    --subtitle-font-size: 18px;
  }
  .font-size-2 .media-body,
  .font-size-2 .article-body,
  .font-size-2 .article-body p,
  .font-size-2 .article-body h1,
  .font-size-2 .article-body h2,
  .font-size-2 .article-body h3,
  .font-size-2 .article-body h4,
  .font-size-2 .article-body h5,
  .font-size-2 .article-body h6 {
    font-size: 16px !important;
    line-height: 1.8 !important;
  }
  .font-size-2 .detail-title {
    font-size: 30px !important;
  }
  .font-size-2 .list-title {
    font-size: 16px !important;
  }
  .font-size-2 .ranking-title,
  .font-size-2 .post-title {
    font-size: 15px !important;
    line-height: 1.5 !important;
  }
  .font-size-2 .section-title {
    font-size: 18px !important;
  }
  .font-size-2 .ranking-meta,
  .font-size-2 .ranking-category,
  .font-size-2 .ranking-hot,
  .font-size-2 .ranking-trend,
  .font-size-2 .post-date,
  .font-size-2 .user-bio,
  .font-size-2 .stat-label,
  .font-size-2 .subtitle,
  .font-size-2 .tab-btn,
  .font-size-2 .tab-text,
  .font-size-2 .no-posts,
  .font-size-2 .no-results,
  .font-size-2 .no-comments,
  .font-size-2 .comment-text,
  .font-size-2 .commenter-name,
  .font-size-2 .comment-time,
  .font-size-2 .author-name,
  .font-size-2 .author-bio,
  .font-size-2 .action-text,
  .font-size-2 .action-count {
    font-size: 14px !important;
  }
  .font-size-2 .user-name {
    font-size: 22px !important;
  }
  .font-size-2 .stat-number {
    font-size: 18px !important;
  }

  .font-size-3 {
    --base-font-size: 18px;
    --title-font-size: 34px;
    --subtitle-font-size: 20px;
  }
  .font-size-3 .media-body,
  .font-size-3 .article-body,
  .font-size-3 .article-body p,
  .font-size-3 .article-body h1,
  .font-size-3 .article-body h2,
  .font-size-3 .article-body h3,
  .font-size-3 .article-body h4,
  .font-size-3 .article-body h5,
  .font-size-3 .article-body h6 {
    font-size: 18px !important;
    line-height: 1.9 !important;
  }
  .font-size-3 .detail-title {
    font-size: 34px !important;
  }
  .font-size-3 .list-title {
    font-size: 18px !important;
  }
  .font-size-3 .ranking-title,
  .font-size-3 .post-title {
    font-size: 17px !important;
    line-height: 1.6 !important;
  }
  .font-size-3 .section-title {
    font-size: 20px !important;
  }
  .font-size-3 .ranking-meta,
  .font-size-3 .ranking-category,
  .font-size-3 .ranking-hot,
  .font-size-3 .ranking-trend,
  .font-size-3 .post-date,
  .font-size-3 .user-bio,
  .font-size-3 .stat-label,
  .font-size-3 .subtitle,
  .font-size-3 .tab-btn,
  .font-size-3 .tab-text,
  .font-size-3 .no-posts,
  .font-size-3 .no-results,
  .font-size-3 .no-comments,
  .font-size-3 .comment-text,
  .font-size-3 .commenter-name,
  .font-size-3 .comment-time,
  .font-size-3 .author-name,
  .font-size-3 .author-bio,
  .font-size-3 .action-text,
  .font-size-3 .action-count {
    font-size: 16px !important;
  }
  .font-size-3 .user-name {
    font-size: 26px !important;
  }
  .font-size-3 .stat-number {
    font-size: 20px !important;
  }

  .font-size-4 {
    --base-font-size: 20px;
    --title-font-size: 38px;
    --subtitle-font-size: 22px;
  }
  .font-size-4 .media-body,
  .font-size-4 .article-body,
  .font-size-4 .article-body p,
  .font-size-4 .article-body h1,
  .font-size-4 .article-body h2,
  .font-size-4 .article-body h3,
  .font-size-4 .article-body h4,
  .font-size-4 .article-body h5,
  .font-size-4 .article-body h6 {
    font-size: 20px !important;
    line-height: 2 !important;
  }
  .font-size-4 .detail-title {
    font-size: 38px !important;
  }
  .font-size-4 .list-title {
    font-size: 20px !important;
  }
  .font-size-4 .ranking-title,
  .font-size-4 .post-title {
    font-size: 19px !important;
    line-height: 1.6 !important;
  }
  .font-size-4 .section-title {
    font-size: 22px !important;
  }
  .font-size-4 .ranking-meta,
  .font-size-4 .ranking-category,
  .font-size-4 .ranking-hot,
  .font-size-4 .ranking-trend,
  .font-size-4 .post-date,
  .font-size-4 .user-bio,
  .font-size-4 .stat-label,
  .font-size-4 .subtitle,
  .font-size-4 .tab-btn,
  .font-size-4 .tab-text,
  .font-size-4 .no-posts,
  .font-size-4 .no-results,
  .font-size-4 .no-comments,
  .font-size-4 .comment-text,
  .font-size-4 .commenter-name,
  .font-size-4 .comment-time,
  .font-size-4 .author-name,
  .font-size-4 .author-bio,
  .font-size-4 .action-text,
  .font-size-4 .action-count {
    font-size: 18px !important;
  }
  .font-size-4 .user-name {
    font-size: 30px !important;
  }
  .font-size-4 .stat-number {
    font-size: 22px !important;
  }

  /* 深色主题样式（全站生效） */
  .theme-dark {
    background-color: #1a1a1a;
    color: #e0e0e0;
  }
  .theme-dark .view {
    background-color: #1a1a1a;
  }

  /* 首页列表页面 */
  .theme-dark .list-page {
    background-color: #1a1a1a;
  }
  .theme-dark .media {
    background-color: #2a2a2a;
    border-bottom-color: #3a3a3a;
  }
  .theme-dark .media-body {
    color: #e0e0e0;
  }
  .theme-dark .list-title {
    background-color: #2a2a2a;
    color: #00a8e8;
  }

  /* 文章详情页面 */
  .theme-dark .detail-page {
    background-color: #1a1a1a;
  }
  .theme-dark .article-body {
    color: #e0e0e0;
  }
  .theme-dark .article-body p,
  .theme-dark .article-body h1,
  .theme-dark .article-body h2,
  .theme-dark .article-body h3,
  .theme-dark .article-body h4,
  .theme-dark .article-body h5,
  .theme-dark .article-body h6 {
    color: #e0e0e0 !important;
  }
  .theme-dark .article-body a {
    color: #00a8e8;
  }
  .theme-dark .author-info {
    background-color: #2a2a2a;
    border-bottom-color: #3a3a3a;
  }
  .theme-dark .author-name {
    color: #e0e0e0;
  }
  .theme-dark .action-bar {
    background-color: #2a2a2a;
    border-top-color: #3a3a3a;
    border-bottom-color: #3a3a3a;
  }
  .theme-dark .comments-section {
    background-color: #1a1a1a;
  }
  .theme-dark .section-title {
    color: #e0e0e0;
    border-bottom-color: #00a8e8;
  }
  .theme-dark .comment-input-box {
    background-color: #2a2a2a;
  }
  .theme-dark .comment-textarea {
    background-color: #3a3a3a;
    border-color: #4a4a4a;
    color: #e0e0e0;
  }
  .theme-dark .comments-list {
    background-color: #2a2a2a;
  }
  .theme-dark .comment-item {
    border-bottom-color: #3a3a3a;
  }
  .theme-dark .commenter-name {
    color: #e0e0e0;
  }
  .theme-dark .comment-text {
    color: #b0b0b0;
  }
  .theme-dark .no-comments {
    color: #808080;
  }

  /* 今日热点页面 */
  .theme-dark .hot-news-page {
    background-color: #1a1a1a;
  }
  .theme-dark .category-tabs {
    background-color: #2a2a2a;
    border-bottom-color: #3a3a3a;
  }
  .theme-dark .tab-btn {
    color: #a0a0a0;
  }
  .theme-dark .tab-btn:hover {
    background-color: #3a3a3a;
  }
  .theme-dark .tab-btn.active {
    background-color: #00a8e8;
    color: #fff;
  }
  .theme-dark .ranking-section .section-title {
    color: #e0e0e0;
  }
  .theme-dark .ranking-section .subtitle {
    color: #808080;
  }
  .theme-dark .ranking-list {
    background-color: #2a2a2a;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
  .theme-dark .ranking-item {
    background-color: #2a2a2a;
    border-bottom-color: #3a3a3a;
  }
  .theme-dark .ranking-item:hover {
    background-color: #3a3a3a;
  }
  .theme-dark .ranking-number {
    background-color: #3a3a3a;
    color: #a0a0a0;
  }
  .theme-dark .ranking-number.top-three {
    background-color: #00a8e8;
    color: #fff;
  }
  .theme-dark .ranking-title {
    color: #e0e0e0;
  }
  .theme-dark .ranking-number.top-three + .ranking-content .ranking-title {
    color: #00a8e8;
  }
  .theme-dark .ranking-category {
    background-color: #3a3a3a;
    color: #00a8e8;
  }
  .theme-dark .ranking-hot {
    color: #ff6b6b;
  }
  .theme-dark .ranking-trend {
    color: #808080;
  }
  .theme-dark .ranking-trend.hot {
    color: #ff6b6b;
  }
  .theme-dark .ranking-trend.up {
    color: #52c41a;
  }
  .theme-dark .no-results {
    color: #808080;
  }

  /* 个人中心页面 */
  .theme-dark .personal-center-page {
    background-color: #1a1a1a;
  }
  .theme-dark .user-header {
    background-color: #2a2a2a;
  }
  .theme-dark .user-name {
    color: #e0e0e0;
  }
  .theme-dark .user-bio {
    color: #a0a0a0;
  }
  .theme-dark .stat-number {
    color: #e0e0e0;
  }
  .theme-dark .stat-label {
    color: #808080;
  }
  .theme-dark .stat-divider {
    background-color: #3a3a3a;
  }
  .theme-dark .tabs-section {
    background-color: #2a2a2a;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
  .theme-dark .tab-btn:hover {
    background-color: #3a3a3a;
  }
  .theme-dark .tab-btn.active {
    border-bottom-color: #00a8e8;
  }
  .theme-dark .tab-btn.active .tab-text {
    color: #00a8e8;
  }
  .theme-dark .tab-text {
    color: #a0a0a0;
  }
  .theme-dark .post-card {
    background-color: #2a2a2a;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
  .theme-dark .post-card:hover {
    background-color: #3a3a3a;
  }
  .theme-dark .post-title {
    color: #e0e0e0;
  }
  .theme-dark .post-date {
    color: #808080;
  }
  .theme-dark .no-posts {
    background-color: #2a2a2a;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    color: #808080;
  }

  /* 用户资料页面 */
  .theme-dark .user-profile-page {
    background-color: #1a1a1a;
  }
  .theme-dark .posts-section {
    background-color: #2a2a2a;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
  .theme-dark .posts-section .section-title {
    color: #e0e0e0;
    border-bottom-color: #3a3a3a;
  }

  /* 弹窗和菜单组件 */
  .theme-dark .right-click-menu {
    background-color: #2a2a2a;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  }
  .theme-dark .menu-item:hover {
    background-color: #3a3a3a;
  }
  .theme-dark .menu-text {
    color: #e0e0e0;
  }
  .theme-dark .menu-item + .menu-item {
    border-top-color: #3a3a3a;
  }
  .theme-dark .modal-content {
    background-color: #2a2a2a;
  }
  .theme-dark .modal-title {
    color: #e0e0e0;
  }
  .theme-dark .modal-subtitle {
    color: #a0a0a0;
  }
  .theme-dark .reason-item {
    background-color: #3a3a3a;
    border-color: #4a4a4a;
    color: #a0a0a0;
  }
  .theme-dark .reason-item:hover {
    border-color: #00a8e8;
    background-color: #3a4a50;
  }
  .theme-dark .reason-item.selected {
    border-color: #00a8e8;
    background-color: #2a3a40;
    color: #00a8e8;
  }
  .theme-dark .btn-cancel {
    background-color: #3a3a3a;
    color: #a0a0a0;
  }
  .theme-dark .btn-cancel:hover {
    background-color: #4a4a4a;
  }
  .theme-dark .toast {
    background-color: rgba(255, 255, 255, 0.15);
    color: #fff;
  }

  /* 护眼主题样式（全站生效） */
  .theme-eye {
    background-color: #f2f9e8;
    color: #333;
  }
  .theme-eye .view {
    background-color: #f2f9e8;
  }

  /* 首页列表页面 */
  .theme-eye .list-page {
    background-color: #f2f9e8;
  }
  .theme-eye .media {
    background-color: #f8fcf2;
    border-bottom-color: #e0ecc8;
  }
  .theme-eye .media-body {
    color: #4a4a4a;
  }
  .theme-eye .list-title {
    background-color: #8bc34a;
    color: #fff;
  }

  /* 文章详情页面 */
  .theme-eye .detail-page {
    background-color: #f2f9e8;
  }
  .theme-eye .article-body {
    color: #4a4a4a;
  }
  .theme-eye .article-body p,
  .theme-eye .article-body h1,
  .theme-eye .article-body h2,
  .theme-eye .article-body h3,
  .theme-eye .article-body h4,
  .theme-eye .article-body h5,
  .theme-eye .article-body h6 {
    color: #4a4a4a !important;
  }
  .theme-eye .article-body a {
    color: #689f38;
  }
  .theme-eye .author-info {
    background-color: #e8f5e0;
    border-bottom-color: #c8e0b0;
  }
  .theme-eye .author-name {
    color: #33691e;
  }
  .theme-eye .action-bar {
    background-color: #e8f5e0;
    border-top-color: #c8e0b0;
    border-bottom-color: #c8e0b0;
  }
  .theme-eye .comments-section {
    background-color: #f2f9e8;
  }
  .theme-eye .section-title {
    color: #33691e;
    border-bottom-color: #8bc34a;
  }
  .theme-eye .comment-input-box {
    background-color: #f8fcf2;
  }
  .theme-eye .comment-textarea {
    background-color: #fff;
    border-color: #c8e0b0;
    color: #4a4a4a;
  }
  .theme-eye .comments-list {
    background-color: #f8fcf2;
  }
  .theme-eye .comment-item {
    border-bottom-color: #e0ecc8;
  }
  .theme-eye .commenter-name {
    color: #33691e;
  }
  .theme-eye .comment-text {
    color: #666;
  }
  .theme-eye .no-comments {
    color: #888;
  }

  /* 今日热点页面 */
  .theme-eye .hot-news-page {
    background-color: #f2f9e8;
  }
  .theme-eye .category-tabs {
    background-color: #f8fcf2;
    border-bottom-color: #e0ecc8;
  }
  .theme-eye .tab-btn {
    color: #666;
  }
  .theme-eye .tab-btn:hover {
    background-color: #e8f5e0;
  }
  .theme-eye .tab-btn.active {
    background-color: #8bc34a;
    color: #fff;
  }
  .theme-eye .ranking-section .section-title {
    color: #33691e;
  }
  .theme-eye .ranking-section .subtitle {
    color: #888;
  }
  .theme-eye .ranking-list {
    background-color: #f8fcf2;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
  .theme-eye .ranking-item {
    background-color: #f8fcf2;
    border-bottom-color: #e0ecc8;
  }
  .theme-eye .ranking-item:hover {
    background-color: #e8f5e0;
  }
  .theme-eye .ranking-number {
    background-color: #e0ecc8;
    color: #888;
  }
  .theme-eye .ranking-number.top-three {
    background-color: #8bc34a;
    color: #fff;
  }
  .theme-eye .ranking-title {
    color: #4a4a4a;
  }
  .theme-eye .ranking-number.top-three + .ranking-content .ranking-title {
    color: #689f38;
  }
  .theme-eye .ranking-category {
    background-color: #e8f5e0;
    color: #689f38;
  }
  .theme-eye .ranking-hot {
    color: #ff6b6b;
  }
  .theme-eye .ranking-trend {
    color: #888;
  }
  .theme-eye .ranking-trend.hot {
    color: #ff6b6b;
  }
  .theme-eye .ranking-trend.up {
    color: #52c41a;
  }
  .theme-eye .no-results {
    color: #888;
  }

  /* 个人中心页面 */
  .theme-eye .personal-center-page {
    background-color: #f2f9e8;
  }
  .theme-eye .user-header {
    background-color: #f8fcf2;
  }
  .theme-eye .user-name {
    color: #33691e;
  }
  .theme-eye .user-bio {
    color: #666;
  }
  .theme-eye .stat-number {
    color: #33691e;
  }
  .theme-eye .stat-label {
    color: #888;
  }
  .theme-eye .stat-divider {
    background-color: #e0ecc8;
  }
  .theme-eye .tabs-section {
    background-color: #f8fcf2;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
  .theme-eye .tab-btn:hover {
    background-color: #e8f5e0;
  }
  .theme-eye .tab-btn.active {
    border-bottom-color: #8bc34a;
  }
  .theme-eye .tab-btn.active .tab-text {
    color: #689f38;
  }
  .theme-eye .tab-text {
    color: #666;
  }
  .theme-eye .post-card {
    background-color: #f8fcf2;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
  .theme-eye .post-card:hover {
    background-color: #e8f5e0;
  }
  .theme-eye .post-title {
    color: #4a4a4a;
  }
  .theme-eye .post-date {
    color: #888;
  }
  .theme-eye .no-posts {
    background-color: #f8fcf2;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    color: #888;
  }

  /* 用户资料页面 */
  .theme-eye .user-profile-page {
    background-color: #f2f9e8;
  }
  .theme-eye .posts-section {
    background-color: #f8fcf2;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
  .theme-eye .posts-section .section-title {
    color: #33691e;
    border-bottom-color: #e0ecc8;
  }

  /* 弹窗和菜单组件 */
  .theme-eye .right-click-menu {
    background-color: #f8fcf2;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }
  .theme-eye .menu-item:hover {
    background-color: #e8f5e0;
  }
  .theme-eye .menu-text {
    color: #4a4a4a;
  }
  .theme-eye .menu-item + .menu-item {
    border-top-color: #e0ecc8;
  }
  .theme-eye .modal-content {
    background-color: #f8fcf2;
  }
  .theme-eye .modal-title {
    color: #33691e;
  }
  .theme-eye .modal-subtitle {
    color: #666;
  }
  .theme-eye .reason-item {
    background-color: #f2f9e8;
    border-color: #c8e0b0;
    color: #666;
  }
  .theme-eye .reason-item:hover {
    border-color: #8bc34a;
    background-color: #e8f5e0;
  }
  .theme-eye .reason-item.selected {
    border-color: #8bc34a;
    background-color: #e8f5e0;
    color: #689f38;
  }
  .theme-eye .btn-cancel {
    background-color: #e0ecc8;
    color: #666;
  }
  .theme-eye .btn-cancel:hover {
    background-color: #c8e0b0;
  }
  .theme-eye .toast {
    background-color: rgba(0, 0, 0, 0.7);
    color: #fff;
  }

  /* 主题过渡动画（全站元素） */
  #app {
    transition: background-color 0.3s ease, color 0.3s ease;
  }
  
  /* 所有页面容器 */
  .list-page,
  .detail-page,
  .hot-news-page,
  .personal-center-page,
  .user-profile-page,
  .view {
    transition: background-color 0.3s ease;
  }
  
  /* 卡片和列表项 */
  .media,
  .ranking-item,
  .post-card {
    transition: background-color 0.3s ease, border-color 0.3s ease;
  }
  
  /* 文本内容 */
  .media-body,
  .article-body,
  .article-body p,
  .article-body h1,
  .article-body h2,
  .article-body h3,
  .article-body h4,
  .article-body h5,
  .article-body h6,
  .ranking-title,
  .post-title,
  .section-title,
  .user-name,
  .user-bio,
  .author-name,
  .author-bio,
  .commenter-name,
  .comment-text,
  .stat-number,
  .stat-label,
  .subtitle,
  .tab-text,
  .tab-btn,
  .ranking-category,
  .ranking-hot,
  .ranking-trend,
  .post-date,
  .no-posts,
  .no-results,
  .no-comments,
  .action-text,
  .action-count {
    transition: color 0.3s ease;
  }
  
  /* 背景和边框元素 */
  .list-title,
  .author-info,
  .action-bar,
  .comments-section,
  .comment-input-box,
  .comments-list,
  .comment-item,
  .category-tabs,
  .ranking-list,
  .user-header,
  .tabs-section,
  .posts-section,
  .ranking-number,
  .stat-divider,
  .right-click-menu,
  .menu-item,
  .modal-content,
  .reason-item,
  .btn-cancel,
  .comment-textarea {
    transition: background-color 0.3s ease, border-color 0.3s ease;
  }
</style>
