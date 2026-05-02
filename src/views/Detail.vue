<template>
  <div class="detail-page">
    <div class="detail-header" v-if="detail.image">
      <div class="img-wrap">
        <h1 class="detail-title">{{detail.title}}</h1>
        <span class="img-source">{{detail.image_source}}</span>
        <div class="image-container" :style="{'background-image':'url(' + detail.image + ')'}"></div>
        <div class="img-mask"></div>
      </div>
    </div>

    <div class="author-info" v-if="storyAuthor">
      <router-link :to="'/user/' + storyAuthor.id" class="author-link">
        <img :src="storyAuthor.avatar" alt="" class="author-avatar">
        <div class="author-detail">
          <span class="author-name">{{storyAuthor.name}}</span>
          <span class="author-bio">{{storyAuthor.bio}}</span>
        </div>
      </router-link>
    </div>

    <div v-html="detail.body" class="article-body">
    </div>

    <div class="action-bar">
      <button class="action-btn" :class="{ 'action-btn--liked': isLiked }" @click="handleLike">
        <span class="action-icon" :class="{ 'icon--red': isLiked }">{{isLiked ? '❤️' : '🤍'}}</span>
        <span class="action-count" :class="{ 'count--highlighted': isLiked }">{{likesCount}}</span>
      </button>
      <button class="action-btn" :class="{ 'action-btn--favorited': isFavorited }" @click="handleFavorite">
        <span class="action-icon" :class="{ 'icon--yellow': isFavorited }">{{isFavorited ? '⭐' : '☆'}}</span>
        <span class="action-count" :class="{ 'count--highlighted': isFavorited }">{{favoritesCount}}</span>
      </button>
      <button class="action-btn" @click="scrollToComments">
        <span class="action-icon">💬</span>
        <span class="action-count">{{commentsLength}}</span>
      </button>
      <button class="action-btn">
        <span class="action-icon">📤</span>
        <span class="action-text">分享</span>
      </button>
    </div>

    <div class="comments-section" id="comments-section">
      <h3 class="section-title">评论 ({{commentsLength}})</h3>
      
      <div class="comment-input-box">
        <div class="input-wrapper">
          <textarea 
            v-model="newComment" 
            placeholder="写下你的评论..." 
            class="comment-textarea"
            rows="2"
          ></textarea>
          <div class="input-actions">
            <button class="submit-btn" @click="submitComment">发送</button>
          </div>
        </div>
      </div>

      <div class="comments-list" v-if="hasComments">
        <div class="comment-item" v-for="comment in comments" :key="comment.id">
          <div class="comment-content">
            <div class="comment-header">
              <span class="commenter-name">{{comment.userName}}</span>
              <span class="comment-time">{{comment.time}}</span>
            </div>
            <p class="comment-text">{{comment.content}}</p>
          </div>
        </div>
      </div>

      <div class="no-comments" v-else>
        <p>暂无评论</p>
      </div>
    </div>
  </div>
</template>

<script>
  var fetchDetail = function (store) {
    return store.dispatch('FETCH_DETAIL', store.state.route.params.id)
  }

  export default {
    data: function () {
      return {
        newComment: '',
        readingStartTime: null,
        scrollPosition: 0,
        scrollListener: null
      }
    },
    computed: {
      currentUser: function () {
        return this.$store.state.currentUser
      },
      storyAuthor: function () {
        return this.$store.state.storyAuthor
      },
      likes: function () {
        return this.$store.state.likes
      },
      favorites: function () {
        return this.$store.state.favorites
      },
      comments: function () {
        return this.$store.state.comments
      },
      isLiked: function () {
        return this.$store.state.isLiked
      },
      isFavorited: function () {
        return this.$store.state.isFavorited
      },
      detail: function () {
        if (+this.$store.state.detail.id === +this.$route.params.id) {
          return this.$store.state.detail
        }
        return {}
      },
      likesCount: function () {
        return this.likes ? this.likes.count : 0
      },
      favoritesCount: function () {
        return this.favorites ? this.favorites.count : 0
      },
      commentsLength: function () {
        return this.comments ? this.comments.length : 0
      },
      hasComments: function () {
        return this.comments && this.comments.length > 0
      }
    },
    methods: {
      fetchAllData: function () {
        var storyId = this.$route.params.id
        this.$store.commit('RESET_STORY_STATE')
        fetchDetail(this.$store)
        this.$store.dispatch('FETCH_STORY_AUTHOR', storyId)
        this.$store.dispatch('FETCH_LIKES', storyId)
        this.$store.dispatch('FETCH_FAVORITES', storyId)
        this.$store.dispatch('FETCH_COMMENTS', storyId)
      },
      handleLike: function () {
        var storyId = this.$route.params.id
        this.$store.dispatch('TOGGLE_LIKE', storyId)
      },
      handleFavorite: function () {
        var storyId = this.$route.params.id
        this.$store.dispatch('TOGGLE_FAVORITE', storyId)
      },
      scrollToComments: function () {
        var commentsSection = document.getElementById('comments-section')
        if (commentsSection) {
          commentsSection.scrollIntoView({ behavior: 'smooth' })
        }
      },
      submitComment: function () {
        if (!this.newComment || !this.newComment.trim()) return
        var storyId = this.$route.params.id
        var self = this
        this.$store.dispatch('ADD_COMMENT', {
          storyId: storyId,
          content: this.newComment
        }).then(function () {
          self.newComment = ''
        })
      },
      startReadingSession: function () {
        this.readingStartTime = Date.now()
        this.setupScrollListener()
        this.checkAndScrollToSavedPosition()
      },
      endReadingSession: function () {
        if (!this.readingStartTime) return
        
        var endTime = Date.now()
        var readingDuration = Math.floor((endTime - this.readingStartTime) / 1000)
        var currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop || 0
        
        if (this.currentUser && readingDuration > 0) {
          var storyId = this.$route.params.id
          this.$store.dispatch('RECORD_READING_PROGRESS', {
            storyId: storyId,
            scrollPosition: currentScrollPosition,
            readingDuration: readingDuration
          }).catch(function (err) {
            console.log('记录阅读进度失败:', err)
          })
        }
        
        this.readingStartTime = null
        this.removeScrollListener()
      },
      setupScrollListener: function () {
        var self = this
        this.scrollListener = function () {
          self.scrollPosition = window.pageYOffset || document.documentElement.scrollTop || 0
        }
        window.addEventListener('scroll', this.scrollListener)
      },
      removeScrollListener: function () {
        if (this.scrollListener) {
          window.removeEventListener('scroll', this.scrollListener)
          this.scrollListener = null
        }
      },
      checkAndScrollToSavedPosition: function () {
        var storyId = this.$route.params.id
        var savedData = localStorage.getItem('continueReading_' + storyId)
        if (savedData) {
          try {
            var data = JSON.parse(savedData)
            var scrollPosition = data.scrollPosition || 0
            if (scrollPosition > 0) {
              var self = this
              setTimeout(function () {
                window.scrollTo({
                  top: scrollPosition,
                  behavior: 'smooth'
                })
              }, 500)
            }
            localStorage.removeItem('continueReading_' + storyId)
          } catch (e) {
            console.log('解析阅读进度失败:', e)
          }
        }
      }
    },
    activated: function () {
      this.fetchAllData()
      this.startReadingSession()
    },
    deactivated: function () {
      this.endReadingSession()
    },
    beforeRouteLeave: function (to, from, next) {
      this.endReadingSession()
      next()
    },
    preFetch: fetchDetail
  }
</script>

<style>
  .detail-page {
    background-color: #fff;
  }

  .img-wrap {
    position: relative;
    overflow: hidden;
  }
  .detail-title {
    margin: 20px 0;
    padding: 0px 40px;
    bottom: 60px;
    z-index: 1;
    position: absolute;
    color: white;
    font-size: 30px;
    text-shadow: 0px 1px 2px rgba(0,0,0,0.3);
    line-height: 1.4;
  }
  @media (max-width: 800px) {
    .detail-title {
      font-size: 18px;
      padding: 0 15px;
      bottom: 70px;
    }
  }
  .img-wrap .img-source {
    position: absolute;
    bottom: 10px;
    z-index: 1;
    font-size: 12px;
    color: rgba(255,255,255,.6);
    right: 40px;
    text-shadow: 0px 1px 2px rgba(0,0,0,.3);
  }
  @media (max-width: 800px) {
    .img-wrap .img-source {
      right: 15px;
      bottom: 8px;
    }
  }
  .img-mask {
    position: absolute;
    top: 0;
    width: 100%;
    height: 100%;
    background: -moz-linear-gradient(top, rgba(0,0,0,0) 25%, rgba(0,0,0,0.6) 100%);
    background: -webkit-gradient(linear, left top, left bottom, color-stop(25%,rgba(0,0,0,0)), color-stop(100%,rgba(0,0,0,0.6)));
    background: -webkit-linear-gradient(top, rgba(0,0,0,0) 25%,rgba(0,0,0,0.6) 100%);
    background: -o-linear-gradient(top, rgba(0,0,0,0) 25%,rgba(0,0,0,0.6) 100%);
    background: -ms-linear-gradient(top, rgba(0,0,0,0) 25%,rgba(0,0,0,0.6) 100%);
    background: linear-gradient(to bottom, rgba(0,0,0,0) 25%,rgba(0,0,0,0.6) 100%);
    filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#00000000', endColorstr='#99000000',GradientType=0 );
  }
  .image-container {
    height: 350px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
  }
  @media (max-width: 800px) {
    .image-container {
      height: 250px;
    }
  }
  .detail-image {
    width: 100%;
  }

  .author-info {
    display: flex;
    align-items: center;
    padding: 16px 20px;
    background-color: #fafafa;
    border-bottom: 1px solid #eee;
  }

  .author-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: inherit;
  }

  .author-avatar {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    border: 2px solid #fff;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }

  .author-detail {
    display: flex;
    flex-direction: column;
    margin-left: 12px;
  }

  .author-name {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 2px;
  }

  .author-bio {
    font-size: 12px;
    color: #999;
  }

  .article-body {
    padding: 20px;
    line-height: 1.8;
  }

  .action-bar {
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding: 16px 0;
    background-color: #fafafa;
    border-top: 1px solid #eee;
    border-bottom: 1px solid #eee;
    margin-top: 20px;
  }

  .action-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px 16px;
    border-radius: 8px;
  }

  .action-btn:hover {
    background-color: #f0f0f0;
  }

  .action-btn--liked {
    background-color: rgba(255, 228, 228);
  }

  .action-btn--liked:hover {
    background-color: rgba(255, 210, 210);
  }

  .action-btn--favorited {
    background-color: rgba(255, 248, 220);
  }

  .action-btn--favorited:hover {
    background-color: rgba(255, 238, 190);
  }

  .action-icon {
    font-size: 24px;
    margin-bottom: 4px;
  }

  .icon--red {
    color: #ff4d4f;
  }

  .icon--yellow {
    color: #faad14;
  }

  .action-count,
  .action-text {
    font-size: 12px;
    color: #666;
    font-weight: 500;
  }

  .count--highlighted {
    font-weight: 700;
  }

  .action-btn--liked .action-count {
    color: #ff4d4f;
  }

  .action-btn--favorited .action-count {
    color: #faad14;
  }

  .comments-section {
    padding: 20px;
    background-color: #fafafa;
  }

  .section-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid #009dd7;
  }

  .comment-input-box {
    margin-bottom: 24px;
    padding: 16px;
    background-color: #fff;
    border-radius: 12px;
  }

  .input-wrapper {
    display: flex;
    flex-direction: column;
  }

  .comment-textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    font-size: 14px;
    resize: vertical;
    min-height: 60px;
    font-family: inherit;
  }

  .comment-textarea:focus {
    outline: none;
    border-color: #009dd7;
  }

  .input-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 10px;
  }

  .submit-btn {
    padding: 8px 24px;
    background-color: #009dd7;
    color: #fff;
    border: none;
    border-radius: 20px;
    font-size: 14px;
    cursor: pointer;
  }

  .submit-btn:hover {
    background-color: #0088bb;
  }

  .comments-list {
    background-color: #fff;
    border-radius: 12px;
    overflow: hidden;
  }

  .comment-item {
    padding: 16px;
    border-bottom: 1px solid #f0f0f0;
  }

  .comment-item:last-child {
    border-bottom: none;
  }

  .comment-header {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
  }

  .commenter-name {
    font-size: 14px;
    font-weight: 600;
    color: #333;
    margin-right: 12px;
  }

  .comment-time {
    font-size: 12px;
    color: #999;
  }

  .comment-text {
    font-size: 14px;
    color: #555;
    line-height: 1.6;
  }

  .no-comments {
    text-align: center;
    padding: 40px 20px;
    color: #999;
    font-size: 14px;
  }

  @media (max-width: 800px) {
    .author-info {
      padding: 12px 16px;
    }

    .author-avatar {
      width: 40px;
      height: 40px;
    }

    .author-name {
      font-size: 14px;
    }

    .article-body {
      padding: 16px;
    }

    .action-icon {
      font-size: 20px;
    }

    .comments-section {
      padding: 16px;
    }

    .comment-item {
      padding: 12px;
    }
  }
</style>
