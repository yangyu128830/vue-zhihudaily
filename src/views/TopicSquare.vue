<template>
  <div class="topic-square-page">
    <div class="page-header">
      <h1 class="page-title">话题广场</h1>
      <p class="page-subtitle">发现优质创作者，探索热门话题</p>
    </div>

    <div class="section-title-bar">
      <div class="section-info" @click="activeSection = 'authors'" :class="{ active: activeSection === 'authors' }">
        <span class="section-icon">👥</span>
        <span class="section-name">优质作者推荐</span>
        <span class="section-badge">{{ premiumAuthors.length }}</span>
      </div>
      <div class="section-divider"></div>
      <div class="section-info" @click="activeSection = 'topics'" :class="{ active: activeSection === 'topics' }">
        <span class="section-icon">🔥</span>
        <span class="section-name">热门话题广场</span>
        <span class="section-badge">{{ hotTopics.length }}</span>
      </div>
    </div>

    <div class="authors-section" v-if="activeSection === 'authors'">
      <div class="authors-grid">
        <div v-for="author in premiumAuthors" :key="author.id" class="author-card">
          <div class="author-header">
            <img :src="author.avatar" :alt="author.name" class="author-avatar" />
            <div class="author-main-info">
              <div class="author-name-row">
                <h3 class="author-name">{{ author.name }}</h3>
                <span v-if="author.verified" class="verified-badge">{{ author.verified }}</span>
              </div>
              <p class="author-bio">{{ author.bio }}</p>
            </div>
          </div>

          <div class="author-stats">
            <div class="stat-item">
              <span class="stat-value">{{ formatNumber(author.posts) }}</span>
              <span class="stat-label">作品</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-value">{{ formatNumber(author.followers) }}</span>
              <span class="stat-label">粉丝</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-value">{{ formatNumber(author.following) }}</span>
              <span class="stat-label">关注</span>
            </div>
          </div>

          <div class="author-tags">
            <span v-for="tag in author.tags.slice(0, 4)" :key="tag" class="author-tag">
              {{ tag }}
            </span>
          </div>

          <div class="author-actions">
            <button 
              class="follow-btn" 
              :class="{ following: author.isFollowing }"
              @click="handleFollow(author)"
            >
              <span v-if="author.isFollowing">已关注</span>
              <span v-else>+ 关注</span>
            </button>
            <button class="message-btn" @click="handleMessage(author)">
              💬 私信
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="topics-section" v-if="activeSection === 'topics'">
      <div class="topics-grid">
        <div 
          v-for="topic in hotTopics" 
          :key="topic.id" 
          class="topic-card"
          :class="{ active: activeTopic === topic.id }"
          @click="handleTopicClick(topic)"
        >
          <div class="topic-icon" :style="{ backgroundColor: topic.color + '20', color: topic.color }">
            {{ topic.icon }}
          </div>
          <div class="topic-content">
            <div class="topic-header">
              <h3 class="topic-name">{{ topic.name }}</h3>
              <span v-if="topic.trending" class="trending-badge">🔥 热门</span>
            </div>
            <p class="topic-description">{{ topic.description }}</p>
            <div class="topic-meta">
              <span class="topic-heat">🔥 热度 {{ formatNumber(topic.heat) }}</span>
              <span class="topic-articles">📝 {{ formatNumber(topic.articleCount) }} 篇文章</span>
            </div>
            <div class="topic-tags">
              <span v-for="tag in topic.tags.slice(0, 3)" :key="tag" class="topic-tag">
                #{{ tag }}
              </span>
            </div>
          </div>
          <button 
            class="subscribe-btn" 
            :class="{ subscribed: topic.isSubscribed }"
            @click.stop="handleSubscribe(topic)"
          >
            <span v-if="topic.isSubscribed">✓ 已订阅</span>
            <span v-else>+ 订阅</span>
          </button>
        </div>
      </div>

      <div class="topic-articles-panel" v-if="activeTopic && topicArticles.length > 0">
        <div class="panel-header">
          <h3 class="panel-title">{{ activeTopicData && activeTopicData.name }} - 相关文章</h3>
          <button class="close-btn" @click="closeTopicArticles">✕</button>
        </div>
        <div class="articles-list">
          <div v-for="article in topicArticles" :key="article.id" class="article-item">
            <div class="article-image" v-if="article.image">
              <img :src="article.image" :alt="article.title" />
            </div>
            <div class="article-info">
              <div class="article-header">
                <span v-if="article.hot" class="hot-tag">🔥 热门</span>
                <h4 class="article-title">{{ article.title }}</h4>
              </div>
              <p class="article-excerpt">{{ article.excerpt }}</p>
              <div class="article-meta">
                <div class="author-info">
                  <img :src="article.author.avatar" :alt="article.author.name" class="mini-avatar" />
                  <span class="author-name">{{ article.author.name }}</span>
                </div>
                <div class="article-stats">
                  <button 
                    class="like-btn" 
                    :class="{ liked: article.isLiked }"
                    @click="handleLike(article)"
                  >
                    <span class="like-icon">{{ article.isLiked ? '❤️' : '🤍' }}</span>
                    <span class="like-count">{{ formatNumber(article.currentLikes || article.likes) }}</span>
                  </button>
                  <button 
                    class="comment-btn" 
                    @click="toggleComments(article)"
                  >
                    💬 {{ Array.isArray(article.comments) ? article.comments.length : article.comments }}
                  </button>
                  <span class="publish-time">{{ article.publishTime }}</span>
                </div>
              </div>

              <div class="comments-section" v-if="expandedArticleId === article.id">
                <div class="comments-list">
                  <div v-for="comment in article.comments" :key="comment.id" class="comment-item">
                    <img :src="comment.userAvatar" :alt="comment.userName" class="comment-avatar" />
                    <div class="comment-content">
                      <div class="comment-header">
                        <span class="comment-author">{{ comment.userName }}</span>
                        <span class="comment-time">{{ comment.time }}</span>
                      </div>
                      <p class="comment-text">{{ comment.content }}</p>
                    </div>
                  </div>
                  <div class="no-comments" v-if="!article.comments || article.comments.length === 0">
                    暂无评论，快来抢沙发吧~
                  </div>
                </div>
                <div class="comment-input-area">
                  <input 
                    type="text" 
                    class="comment-input" 
                    :placeholder="'写评论...'"
                    v-model="commentInputs[article.id]"
                    @keyup.enter="submitComment(article)"
                  />
                  <button 
                    class="submit-comment-btn" 
                    @click="submitComment(article)"
                    :disabled="!commentInputs[article.id] || !commentInputs[article.id].trim()"
                  >
                    发送
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="message-modal" v-if="showMessageModal && messageTargetUser">
      <div class="modal-overlay" @click="closeMessageModal"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">私信 - {{ messageTargetUser.name }}</h3>
          <button class="close-modal-btn" @click="closeMessageModal">✕</button>
        </div>
        <div class="message-hint" v-if="!isMutualFollow">
          ⚠️ 对方未关注你，只能发送一条私信
        </div>
        <div class="message-input-container">
          <textarea 
            class="message-textarea" 
            :placeholder="'输入私信内容...'"
            v-model="messageContent"
            :maxlength="500"
          ></textarea>
          <div class="message-footer">
            <span class="char-count">{{ messageContent.length }}/500</span>
            <button 
              class="send-message-btn" 
              @click="sendMessage"
              :disabled="!messageContent.trim() || messageSending"
            >
              {{ messageSending ? '发送中...' : '发送' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="toast" v-if="showToast">{{ toastMessage }}</div>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex'
  import config from '../../config'

  const basePath = config.basePath

  export default {
    data: function () {
      return {
        activeSection: 'authors',
        activeTopic: null,
        expandedArticleId: null,
        commentInputs: {},
        messageContent: '',
        messageSending: false,
        showToast: false,
        toastMessage: ''
      }
    },
    computed: {
      ...mapState({
        premiumAuthors: state => state.premiumAuthors,
        hotTopics: state => state.hotTopics,
        topicArticles: state => state.topicArticles,
        showMessageModal: state => state.showMessageModal,
        messageTargetUser: state => state.messageTargetUser,
        currentUser: state => state.currentUser
      }),
      activeTopicData: function () {
        return this.hotTopics.find(t => t.id === this.activeTopic)
      },
      isMutualFollow: function () {
        if (!this.messageTargetUser) return false
        return this.messageTargetUser.isFollowing && this.messageTargetUser.followers > 0
      }
    },
    methods: {
      ...mapActions({
        fetchPremiumAuthors: 'FETCH_PREMIUM_AUTHORS',
        fetchHotTopics: 'FETCH_HOT_TOPICS',
        fetchTopicArticles: 'FETCH_TOPIC_ARTICLES',
        toggleFollow: 'TOGGLE_FOLLOW',
        toggleTopicSubscription: 'TOGGLE_TOPIC_SUBSCRIPTION',
        toggleArticleLike: 'TOGGLE_ARTICLE_LIKE',
        addArticleComment: 'ADD_ARTICLE_COMMENT',
        sendPrivateMessage: 'SEND_PRIVATE_MESSAGE',
        setActiveTopic: 'SET_ACTIVE_TOPIC',
        showMessageModalAction: 'SHOW_MESSAGE_MODAL',
        hideMessageModal: 'HIDE_MESSAGE_MODAL'
      }),
      formatNumber: function (num) {
        if (num >= 10000) {
          return (num / 10000).toFixed(1) + '万'
        }
        return num
      },
      handleFollow: function (author) {
        this.toggleFollow(author.id)
          .then(() => {
            this.showToastMessage(author.isFollowing ? '已取消关注' : '关注成功')
          })
          .catch(err => {
            this.showToastMessage(err)
          })
      },
      handleMessage: function (author) {
        this.messageContent = ''
        this.showMessageModalAction(author)
      },
      closeMessageModal: function () {
        this.hideMessageModal()
        this.messageContent = ''
      },
      sendMessage: function () {
        if (!this.messageContent.trim() || !this.messageTargetUser) return
        
        this.messageSending = true
        this.sendPrivateMessage({
          toUserId: this.messageTargetUser.id,
          content: this.messageContent
        })
          .then(() => {
            this.showToastMessage('私信发送成功')
            this.closeMessageModal()
          })
          .catch(err => {
            this.showToastMessage(err.message || '发送失败')
          })
          .finally(() => {
            this.messageSending = false
          })
      },
      handleTopicClick: function (topic) {
        this.activeTopic = topic.id
        this.fetchTopicArticles(topic.id)
      },
      closeTopicArticles: function () {
        this.activeTopic = null
        this.expandedArticleId = null
      },
      handleSubscribe: function (topic) {
        this.toggleTopicSubscription(topic.id)
          .then(() => {
            this.showToastMessage(topic.isSubscribed ? '已取消订阅' : '订阅成功')
          })
          .catch(err => {
            this.showToastMessage(err)
          })
      },
      handleLike: function (article) {
        this.toggleArticleLike(article.id)
          .catch(err => {
            this.showToastMessage(err)
          })
      },
      toggleComments: function (article) {
        this.expandedArticleId = this.expandedArticleId === article.id ? null : article.id
        if (this.expandedArticleId === article.id && !this.commentInputs[article.id]) {
          this.$set(this.commentInputs, article.id, '')
        }
      },
      submitComment: function (article) {
        const inputValue = this.commentInputs[article.id]
        const content = inputValue ? inputValue.trim() : ''
        if (!content) return

        this.addArticleComment({
          articleId: article.id,
          content: content
        })
          .then(() => {
            this.commentInputs[article.id] = ''
            this.showToastMessage('评论发送成功')
          })
          .catch(err => {
            this.showToastMessage(err)
          })
      },
      showToastMessage: function (message) {
        this.toastMessage = message
        this.showToast = true
        setTimeout(() => {
          this.showToast = false
        }, 2000)
      }
    },
    beforeMount: function () {
      this.fetchPremiumAuthors()
      this.fetchHotTopics()
    }
  }
</script>

<style>
  .topic-square-page {
    background-color: #f5f5f5;
    min-height: calc(100vh - 56px);
    padding: 80px 16px 24px;
    box-sizing: border-box;
  }

  .page-header {
    text-align: center;
    margin-bottom: 32px;
  }

  .page-title {
    font-size: 28px;
    font-weight: 700;
    color: #333;
    margin-bottom: 8px;
  }

  .page-subtitle {
    font-size: 14px;
    color: #666;
  }

  .section-title-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #fff;
    border-radius: 16px;
    padding: 8px;
    margin-bottom: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  }

  .section-info {
    display: flex;
    align-items: center;
    padding: 12px 24px;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .section-info:hover {
    background-color: #f5f5f5;
  }

  .section-info.active {
    background-color: #009dd7;
  }

  .section-info.active .section-icon,
  .section-info.active .section-name,
  .section-info.active .section-badge {
    color: #fff;
  }

  .section-icon {
    font-size: 20px;
    margin-right: 8px;
  }

  .section-name {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin-right: 8px;
  }

  .section-badge {
    font-size: 12px;
    color: #009dd7;
    background-color: rgba(0, 157, 215, 0.1);
    padding: 2px 8px;
    border-radius: 10px;
  }

  .section-divider {
    width: 1px;
    height: 24px;
    background-color: #eee;
    margin: 0 8px;
  }

  .authors-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 20px;
  }

  .author-card {
    background-color: #fff;
    border-radius: 16px;
    padding: 20px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
    transition: all 0.3s ease;
  }

  .author-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }

  .author-header {
    display: flex;
    align-items: flex-start;
    margin-bottom: 16px;
  }

  .author-avatar {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    border: 3px solid #f0f0f0;
    margin-right: 16px;
    flex-shrink: 0;
    object-fit: cover;
  }

  .author-main-info {
    flex: 1;
    min-width: 0;
  }

  .author-name-row {
    display: flex;
    align-items: center;
    margin-bottom: 6px;
  }

  .author-name {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin-right: 8px;
  }

  .verified-badge {
    font-size: 11px;
    color: #009dd7;
    background-color: rgba(0, 157, 215, 0.1);
    padding: 2px 8px;
    border-radius: 10px;
    white-space: nowrap;
  }

  .author-bio {
    font-size: 13px;
    color: #666;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .author-stats {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px 0;
    border-top: 1px solid #f0f0f0;
    border-bottom: 1px solid #f0f0f0;
    margin-bottom: 16px;
  }

  .stat-item {
    text-align: center;
  }

  .stat-value {
    display: block;
    font-size: 20px;
    font-weight: 700;
    color: #333;
  }

  .stat-label {
    font-size: 12px;
    color: #999;
  }

  .stat-divider {
    width: 1px;
    height: 32px;
    background-color: #f0f0f0;
    margin: 0 32px;
  }

  .author-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 16px;
  }

  .author-tag {
    font-size: 12px;
    color: #666;
    background-color: #f5f5f5;
    padding: 4px 10px;
    border-radius: 12px;
  }

  .author-actions {
    display: flex;
    gap: 12px;
  }

  .follow-btn {
    flex: 1;
    padding: 10px 16px;
    border: none;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    background-color: #009dd7;
    color: #fff;
  }

  .follow-btn:hover {
    background-color: #0088bb;
  }

  .follow-btn.following {
    background-color: #f0f0f0;
    color: #666;
  }

  .follow-btn.following:hover {
    background-color: #e0e0e0;
  }

  .message-btn {
    flex: 1;
    padding: 10px 16px;
    border: 1px solid #009dd7;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    background-color: #fff;
    color: #009dd7;
  }

  .message-btn:hover {
    background-color: rgba(0, 157, 215, 0.1);
  }

  .topics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
    gap: 20px;
  }

  .topic-card {
    display: flex;
    align-items: flex-start;
    background-color: #fff;
    border-radius: 16px;
    padding: 20px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
    transition: all 0.3s ease;
    cursor: pointer;
    position: relative;
  }

  .topic-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }

  .topic-card.active {
    border: 2px solid #009dd7;
  }

  .topic-icon {
    width: 56px;
    height: 56px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    margin-right: 16px;
    flex-shrink: 0;
  }

  .topic-content {
    flex: 1;
    min-width: 0;
    margin-right: 12px;
  }

  .topic-header {
    display: flex;
    align-items: center;
    margin-bottom: 6px;
  }

  .topic-name {
    font-size: 17px;
    font-weight: 600;
    color: #333;
    margin-right: 8px;
  }

  .trending-badge {
    font-size: 11px;
    color: #ff6b6b;
    background-color: rgba(255, 107, 107, 0.1);
    padding: 2px 8px;
    border-radius: 10px;
    white-space: nowrap;
  }

  .topic-description {
    font-size: 13px;
    color: #666;
    line-height: 1.5;
    margin-bottom: 10px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .topic-meta {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
  }

  .topic-heat {
    font-size: 13px;
    color: #ff6b6b;
    margin-right: 16px;
  }

  .topic-articles {
    font-size: 13px;
    color: #666;
  }

  .topic-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .topic-tag {
    font-size: 11px;
    color: #999;
  }

  .subscribe-btn {
    padding: 8px 16px;
    border: none;
    border-radius: 16px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    background-color: #009dd7;
    color: #fff;
    white-space: nowrap;
  }

  .subscribe-btn:hover {
    background-color: #0088bb;
  }

  .subscribe-btn.subscribed {
    background-color: #f0f0f0;
    color: #666;
  }

  .subscribe-btn.subscribed:hover {
    background-color: #e0e0e0;
  }

  .topic-articles-panel {
    background-color: #fff;
    border-radius: 16px;
    margin-top: 24px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
    overflow: hidden;
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid #f0f0f0;
  }

  .panel-title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
  }

  .close-btn {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background-color: #f5f5f5;
    color: #666;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.3s ease;
  }

  .close-btn:hover {
    background-color: #e0e0e0;
  }

  .articles-list {
    padding: 0 20px;
  }

  .article-item {
    display: flex;
    padding: 20px 0;
    border-bottom: 1px solid #f0f0f0;
  }

  .article-item:last-child {
    border-bottom: none;
  }

  .article-image {
    width: 140px;
    height: 90px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
    margin-right: 16px;
  }

  .article-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .article-info {
    flex: 1;
    min-width: 0;
  }

  .article-header {
    display: flex;
    align-items: center;
    margin-bottom: 6px;
  }

  .hot-tag {
    font-size: 11px;
    color: #ff6b6b;
    background-color: rgba(255, 107, 107, 0.1);
    padding: 2px 8px;
    border-radius: 10px;
    margin-right: 8px;
  }

  .article-title {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    line-height: 1.4;
  }

  .article-excerpt {
    font-size: 13px;
    color: #666;
    line-height: 1.5;
    margin-bottom: 12px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .article-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .author-info {
    display: flex;
    align-items: center;
  }

  .mini-avatar {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    margin-right: 8px;
  }

  .author-name {
    font-size: 13px;
    color: #666;
  }

  .article-stats {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .like-btn,
  .comment-btn {
    display: flex;
    align-items: center;
    gap: 4px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 13px;
    color: #666;
    transition: all 0.3s ease;
    padding: 4px 8px;
    border-radius: 8px;
  }

  .like-btn:hover,
  .comment-btn:hover {
    background-color: #f5f5f5;
  }

  .like-btn.liked {
    color: #ff6b6b;
  }

  .like-icon {
    font-size: 14px;
  }

  .publish-time {
    font-size: 12px;
    color: #999;
  }

  .comments-section {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid #f0f0f0;
  }

  .comments-list {
    margin-bottom: 12px;
  }

  .comment-item {
    display: flex;
    padding: 12px 0;
    border-bottom: 1px solid #fafafa;
  }

  .comment-item:last-child {
    border-bottom: none;
  }

  .comment-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    margin-right: 10px;
    flex-shrink: 0;
  }

  .comment-content {
    flex: 1;
  }

  .comment-header {
    display: flex;
    align-items: center;
    margin-bottom: 4px;
  }

  .comment-author {
    font-size: 13px;
    font-weight: 500;
    color: #333;
    margin-right: 8px;
  }

  .comment-time {
    font-size: 11px;
    color: #999;
  }

  .comment-text {
    font-size: 13px;
    color: #666;
    line-height: 1.5;
  }

  .no-comments {
    text-align: center;
    padding: 20px;
    color: #999;
    font-size: 13px;
  }

  .comment-input-area {
    display: flex;
    gap: 12px;
  }

  .comment-input {
    flex: 1;
    padding: 10px 16px;
    border: 1px solid #e0e0e0;
    border-radius: 20px;
    font-size: 14px;
    outline: none;
    transition: all 0.3s ease;
  }

  .comment-input:focus {
    border-color: #009dd7;
    box-shadow: 0 0 0 3px rgba(0, 157, 215, 0.1);
  }

  .submit-comment-btn {
    padding: 10px 20px;
    border: none;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    background-color: #009dd7;
    color: #fff;
    transition: all 0.3s ease;
  }

  .submit-comment-btn:hover:not(:disabled) {
    background-color: #0088bb;
  }

  .submit-comment-btn:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }

  .message-modal {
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
    width: 90%;
    max-width: 400px;
    z-index: 1;
    overflow: hidden;
  }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid #f0f0f0;
  }

  .modal-title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
  }

  .close-modal-btn {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background-color: #f5f5f5;
    color: #666;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.3s ease;
  }

  .close-modal-btn:hover {
    background-color: #e0e0e0;
  }

  .message-hint {
    padding: 12px 20px;
    background-color: #fff9e6;
    color: #faad14;
    font-size: 13px;
    border-bottom: 1px solid #ffe58f;
  }

  .message-input-container {
    padding: 20px;
  }

  .message-textarea {
    width: 100%;
    height: 120px;
    padding: 12px;
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    font-size: 14px;
    line-height: 1.5;
    outline: none;
    resize: none;
    transition: all 0.3s ease;
    box-sizing: border-box;
  }

  .message-textarea:focus {
    border-color: #009dd7;
    box-shadow: 0 0 0 3px rgba(0, 157, 215, 0.1);
  }

  .message-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 12px;
  }

  .char-count {
    font-size: 12px;
    color: #999;
  }

  .send-message-btn {
    padding: 10px 24px;
    border: none;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    background-color: #009dd7;
    color: #fff;
    transition: all 0.3s ease;
  }

  .send-message-btn:hover:not(:disabled) {
    background-color: #0088bb;
  }

  .send-message-btn:disabled {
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
    .topic-square-page {
      padding: 16px 12px;
    }

    .page-title {
      font-size: 22px;
    }

    .section-title-bar {
      padding: 6px;
      border-radius: 12px;
    }

    .section-info {
      padding: 10px 16px;
    }

    .section-name {
      font-size: 14px;
    }

    .authors-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .topics-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .author-card {
      padding: 16px;
      border-radius: 12px;
    }

    .topic-card {
      padding: 16px;
      border-radius: 12px;
    }

    .article-image {
      width: 100px;
      height: 70px;
    }

    .article-stats {
      gap: 10px;
    }
  }
</style>
