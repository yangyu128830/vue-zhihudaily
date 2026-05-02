<template>
  <div id="app" :class="rootClass">
    <HeaderNavbar />
    <ReadingSettings />
    <transition
      name="slide"
      :enter-active-class="enterActiveClass"
    >
      <keep-alive>
        <router-view class="view"></router-view>
      </keep-alive>
    </transition>
  </div>
</template>

<script>
  import HeaderNavbar from './components/HeaderNavbar.vue'
  import ReadingSettings from './components/ReadingSettings.vue'

  export default {
    components: {
      HeaderNavbar: HeaderNavbar,
      ReadingSettings: ReadingSettings
    },
    computed: {
      readingMode () {
        return this.$store.state.readingSettings.mode
      },
      fontSizeLevel () {
        return this.$store.state.readingSettings.fontSizeLevel
      },
      rootClass () {
        return [
          'reading-mode--' + this.readingMode,
          'font-size--' + this.fontSizeLevel
        ]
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

  .reading-mode--dark {
    background-color: #1a1a1a;
  }

  .reading-mode--dark body,
  .reading-mode--dark #app {
    background-color: #1a1a1a;
  }

  .reading-mode--dark .view {
    background-color: #1a1a1a;
  }

  .reading-mode--dark .list-page,
  .reading-mode--dark .detail-page {
    background-color: #1a1a1a;
  }

  .reading-mode--dark .media-body {
    color: #e0e0e0;
  }

  .reading-mode--dark .list-title {
    background-color: #2d2d2d;
  }

  .reading-mode--dark .article-body {
    color: #e0e0e0;
  }

  .reading-mode--dark .author-info {
    background-color: #252525;
    border-bottom-color: #333;
  }

  .reading-mode--dark .author-name {
    color: #e0e0e0;
  }

  .reading-mode--dark .action-bar {
    background-color: #252525;
    border-top-color: #333;
    border-bottom-color: #333;
  }

  .reading-mode--dark .comments-section {
    background-color: #252525;
  }

  .reading-mode--dark .section-title {
    color: #e0e0e0;
    border-bottom-color: #009dd7;
  }

  .reading-mode--dark .comment-input-box,
  .reading-mode--dark .comments-list {
    background-color: #2a2a2a;
  }

  .reading-mode--dark .comment-textarea {
    background-color: #333;
    border-color: #444;
    color: #e0e0e0;
  }

  .reading-mode--dark .comment-textarea:focus {
    border-color: #009dd7;
  }

  .reading-mode--dark .comment-text {
    color: #b0b0b0;
  }

  .reading-mode--dark .commenter-name {
    color: #e0e0e0;
  }

  .reading-mode--dark .action-btn:hover {
    background-color: #333;
  }

  .reading-mode--dark .action-btn--liked {
    background-color: rgba(255, 100, 100, 0.15);
  }

  .reading-mode--dark .action-btn--favorited {
    background-color: rgba(250, 173, 20, 0.15);
  }

  .reading-mode--eyeCare {
    background-color: #fdf6e3;
  }

  .reading-mode--eyeCare body,
  .reading-mode--eyeCare #app {
    background-color: #fdf6e3;
  }

  .reading-mode--eyeCare .view {
    background-color: #fdf6e3;
  }

  .reading-mode--eyeCare .list-page,
  .reading-mode--eyeCare .detail-page {
    background-color: #fdf6e3;
  }

  .reading-mode--eyeCare .media-body {
    color: #4b5320;
  }

  .reading-mode--eyeCare .list-title {
    background-color: #b58900;
  }

  .reading-mode--eyeCare .article-body {
    color: #4b5320;
  }

  .reading-mode--eyeCare .author-info {
    background-color: #f5ead6;
    border-bottom-color: #e6dbb9;
  }

  .reading-mode--eyeCare .author-name {
    color: #4b5320;
  }

  .reading-mode--eyeCare .action-bar {
    background-color: #f5ead6;
    border-top-color: #e6dbb9;
    border-bottom-color: #e6dbb9;
  }

  .reading-mode--eyeCare .comments-section {
    background-color: #f5ead6;
  }

  .reading-mode--eyeCare .section-title {
    color: #4b5320;
    border-bottom-color: #b58900;
  }

  .reading-mode--eyeCare .comment-input-box,
  .reading-mode--eyeCare .comments-list {
    background-color: #fdf6e3;
  }

  .reading-mode--eyeCare .comment-textarea {
    background-color: #fff;
    border-color: #e6dbb9;
    color: #4b5320;
  }

  .reading-mode--eyeCare .comment-textarea:focus {
    border-color: #b58900;
  }

  .reading-mode--eyeCare .comment-text {
    color: #6c7154;
  }

  .reading-mode--eyeCare .commenter-name {
    color: #4b5320;
  }

  .reading-mode--eyeCare .action-btn:hover {
    background-color: #e6dbb9;
  }

  .reading-mode--eyeCare .submit-btn {
    background-color: #b58900;
  }

  .reading-mode--eyeCare .submit-btn:hover {
    background-color: #9a7300;
  }

  .font-size--1 .media-body {
    font-size: 14px;
  }

  .font-size--1 .article-body {
    font-size: 14px;
  }

  .font-size--1 .zhihu-title {
    font-size: 24px;
  }

  .font-size--1 .detail-title {
    font-size: 22px;
  }

  .font-size--2 .media-body {
    font-size: 16px;
  }

  .font-size--2 .article-body {
    font-size: 16px;
  }

  .font-size--2 .zhihu-title {
    font-size: 30px;
  }

  .font-size--2 .detail-title {
    font-size: 28px;
  }

  .font-size--3 .media-body {
    font-size: 18px;
  }

  .font-size--3 .article-body {
    font-size: 18px;
  }

  .font-size--3 .zhihu-title {
    font-size: 36px;
  }

  .font-size--3 .detail-title {
    font-size: 32px;
  }

  .font-size--4 .media-body {
    font-size: 20px;
  }

  .font-size--4 .article-body {
    font-size: 20px;
  }

  .font-size--4 .zhihu-title {
    font-size: 40px;
  }

  .font-size--4 .detail-title {
    font-size: 36px;
  }

  .article-body {
    transition: font-size 0.2s ease, color 0.3s ease;
  }

  .list-page,
  .detail-page {
    transition: background-color 0.3s ease;
  }

  .media-body {
    transition: font-size 0.2s ease, color 0.3s ease;
  }

  @media (max-width: 800px) {
    .font-size--1 .zhihu-title {
      font-size: 16px;
    }
    .font-size--1 .detail-title {
      font-size: 14px;
    }

    .font-size--2 .zhihu-title {
      font-size: 18px;
    }
    .font-size--2 .detail-title {
      font-size: 16px;
    }

    .font-size--3 .zhihu-title {
      font-size: 20px;
    }
    .font-size--3 .detail-title {
      font-size: 18px;
    }

    .font-size--4 .zhihu-title {
      font-size: 22px;
    }
    .font-size--4 .detail-title {
      font-size: 20px;
    }
  }
</style>
