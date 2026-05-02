<template>
    <div class="list-page" @click="hideRightClickMenu" @contextmenu.prevent>
        <!--  轮播图  -->
        <swipe :auto="4000" class="swipe-wrap">
            <swipe-item v-for="(item, index) in top_stories" :key="item.id">
                <div :style="{'background-image':'url(' + item.image + ')'}" class="image-container"></div>
                <router-link :to="'detail/' + item.id" class="carousel-caption">
                    <h1 class="zhihu-title">
                        {{item.title}}
                    </h1>
                </router-link>
            </swipe-item>
        </swipe>

        <!--  帖子列表  -->
        <div class="list" v-for="day in filteredList" :key="day.date">
            <div class="list-title">
                {{day.date | date}}
            </div>
            <div 
                v-for="item in day.stories" 
                :key="item.id"
                class="media"
                @contextmenu.prevent="handleRightClick($event, item)"
            >
                <router-link :to="'detail/' + item.id" class="media-link">
                    <div class="media-body">
                        {{item.title}}
                    </div>
                    <div class="media-right">
                        <img :src="item.images[0]" alt="" height="80px" width="100px"/>
                    </div>
                </router-link>
            </div>
        </div>

        <!-- 右键菜单 -->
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

        <!-- 举报弹窗 -->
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

        <!-- Toast 提示 -->
        <div class="toast" v-if="showToast">{{ toastMessage }}</div>
    </div>
</template>

<script>
    import {mapActions, mapState} from 'vuex'
    import store from '../store'
    import _ from 'lodash'
    import {Swipe, SwipeItem} from 'mint-ui';

    const fetchLatest = store => store.dispatch('FETCH_LATEST')

    export default {
        components: {
            Swipe,
            SwipeItem,
        },
        created () {
            this.scrollListener = _.throttle(e => {
                if (window.innerHeight + document.body.scrollTop + 150 >= document.body.offsetHeight) {
                    this.loadMore()
                }
            }, 250)
        },
        data () {
            return {
                isLoading: false,
                showReportModal: false,
                selectedReason: '',
                showToast: false,
                toastMessage: ''
            }
        },
        computed: {
            ...mapState({
                list: state => state.list,
                blackList: state => state.blackList,
                notInterestedList: state => state.notInterestedList,
                rightClickMenu: state => state.rightClickMenu
            }),
            top_stories () {
                let top = this.list[0]
                if (top) {
                    return top.top_stories
                }
                return []
            },
            filteredList () {
                return this.list.map(day => {
                    const filteredStories = day.stories.filter(item => 
                        !this.blackList.includes(item.id) && 
                        !this.notInterestedList.includes(item.id)
                    )
                    return {
                        ...day,
                        stories: filteredStories
                    }
                }).filter(day => day.stories.length > 0)
            }
        },
        methods: {
            loadMore () {
                if (this.isLoading) {
                    return
                }
                this.isLoading = true
                store.dispatch('FETCH_BEFORE')
                     .then(() => {
                         this.isLoading = false
                     }, () => {
                         this.isLoading = false
                     })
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
        preFetch: fetchLatest,
        beforeMount () {
            if (!this.list.length) {
                fetchLatest(this.$store)
            }
        },
        activated () {
            window.addEventListener('scroll', this.scrollListener)
        },
        deactivated () {
            window.removeEventListener('scroll', this.scrollListener)
        },
        beforeRouteLeave (to, from, next) {
            sessionStorage.setItem('scrollTop', document.body.scrollTop)
            next()
        }
    }
</script>


<style>
    .view .swipe-wrap {
        height: 450px;
    }

    .image-container {
        height: 450px;
        background-repeat: no-repeat;
        background-position: center;
        background-size: cover;
    }

    .zhihu-title {
        font-size: 30px;
        color: #fff;
    }

    .mint-swipe-indicators .mint-swipe-indicator {
        width: 11px;
        height: 11px;
        background: rgba(255, 255, 255, 0.2);
        opacity: 1;
    }

    @media (max-width: 800px) {
        .view .swipe-wrap {
            height: 200px;
        }

        .image-container {
            height: 200px;
        }

        .zhihu-title {
            font-size: 18px;
            margin-bottom: -5px;
        }
    }

    .list-title {
        padding-top: 8px;
        padding-bottom: 6px;
        color: #fff;
        font-size: 16px;
        background-color: #009dd7;
        text-align: center;
    }

    .media {
        display: flex;
        justify-content: space-between;
        padding: 15px;
        min-height: 80px;
        border-bottom: 1px solid #ddd;
    }

    .media:hover,
    .media:focus {
        transform: scale(1.01);
        text-decoration: none;
        outline: none;
    }

    .media-body {
        color: #444;
        font-size: 16px;
        text-decoration: none;
        padding-right: 10px;
    }

    .media:last-child {
        margin-bottom: 0;
    }

    .media-link {
        display: flex;
        justify-content: space-between;
        width: 100%;
        text-decoration: none;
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
        .reason-list {
            grid-template-columns: 1fr;
        }
    }
</style>
