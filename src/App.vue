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

  /* 字体大小样式 - 四档调节 */
  .font-size-1 {
    --base-font-size: 14px;
    --title-font-size: 24px;
    --subtitle-font-size: 16px;
  }
  .font-size-1 .media-body,
  .font-size-1 .article-body,
  .font-size-1 .article-body p {
    font-size: 14px !important;
  }
  .font-size-1 .detail-title {
    font-size: 24px !important;
  }
  .font-size-1 .list-title {
    font-size: 14px !important;
  }

  .font-size-2 {
    --base-font-size: 16px;
    --title-font-size: 30px;
    --subtitle-font-size: 18px;
  }
  .font-size-2 .media-body,
  .font-size-2 .article-body,
  .font-size-2 .article-body p {
    font-size: 16px !important;
  }
  .font-size-2 .detail-title {
    font-size: 30px !important;
  }
  .font-size-2 .list-title {
    font-size: 16px !important;
  }

  .font-size-3 {
    --base-font-size: 18px;
    --title-font-size: 34px;
    --subtitle-font-size: 20px;
  }
  .font-size-3 .media-body,
  .font-size-3 .article-body,
  .font-size-3 .article-body p {
    font-size: 18px !important;
  }
  .font-size-3 .detail-title {
    font-size: 34px !important;
  }
  .font-size-3 .list-title {
    font-size: 18px !important;
  }

  .font-size-4 {
    --base-font-size: 20px;
    --title-font-size: 38px;
    --subtitle-font-size: 22px;
  }
  .font-size-4 .media-body,
  .font-size-4 .article-body,
  .font-size-4 .article-body p {
    font-size: 20px !important;
  }
  .font-size-4 .detail-title {
    font-size: 38px !important;
  }
  .font-size-4 .list-title {
    font-size: 20px !important;
  }

  /* 深色主题样式 */
  .theme-dark {
    background-color: #1a1a1a;
    color: #e0e0e0;
  }
  .theme-dark .view {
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

  /* 护眼主题样式 */
  .theme-eye {
    background-color: #f2f9e8;
    color: #333;
  }
  .theme-eye .view {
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

  /* 主题过渡动画 */
  #app {
    transition: background-color 0.3s ease, color 0.3s ease;
  }
  .media,
  .article-body,
  .list-title,
  .author-info,
  .action-bar,
  .comments-section,
  .comment-input-box,
  .comments-list {
    transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
  }
</style>
