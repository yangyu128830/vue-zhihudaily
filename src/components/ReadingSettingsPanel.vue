<template>
  <transition name="slide-fade">
    <div class="reading-settings-overlay" v-if="isPanelVisible" @click="handleOverlayClick">
      <div class="reading-settings-panel" @click.stop>
        <div class="panel-header">
          <h3 class="panel-title">阅读设置</h3>
          <button class="close-btn" @click="closePanel">✕</button>
        </div>
        
        <div class="settings-section">
          <div class="section-label">阅读模式</div>
          <div class="theme-options">
            <div 
              class="theme-option" 
              :class="{ active: currentTheme === 'light' }"
              @click="setTheme('light')"
            >
              <div class="theme-preview theme-light"></div>
              <span class="theme-name">浅色</span>
              <span class="theme-desc">日常阅读</span>
            </div>
            <div 
              class="theme-option" 
              :class="{ active: currentTheme === 'dark' }"
              @click="setTheme('dark')"
            >
              <div class="theme-preview theme-dark"></div>
              <span class="theme-name">深色</span>
              <span class="theme-desc">夜间浏览</span>
            </div>
            <div 
              class="theme-option" 
              :class="{ active: currentTheme === 'eye' }"
              @click="setTheme('eye')"
            >
              <div class="theme-preview theme-eye"></div>
              <span class="theme-name">护眼</span>
              <span class="theme-desc">长时间阅读</span>
            </div>
          </div>
        </div>
        
        <div class="settings-section">
          <div class="section-label">字体大小</div>
          <div class="font-size-control">
            <button 
              class="size-btn" 
              :class="{ active: fontSizeLevel === 1, disabled: fontSizeLevel <= 1 }"
              @click="decreaseFontSize"
              :disabled="fontSizeLevel <= 1"
            >
              A-
            </button>
            <div class="size-indicator">
              <span class="size-text">{{ getSizeText() }}</span>
              <span class="size-level">第{{ fontSizeLevel }}档</span>
            </div>
            <button 
              class="size-btn" 
              :class="{ active: fontSizeLevel === 4, disabled: fontSizeLevel >= 4 }"
              @click="increaseFontSize"
              :disabled="fontSizeLevel >= 4"
            >
              A+
            </button>
          </div>
          <div class="font-size-preview">
            <span class="preview-text" :style="getFontSizeStyle()">
              这是文章内容的预览效果，调整字体大小后这里会实时显示变化。
            </span>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
  export default {
    computed: {
      isPanelVisible: function () {
        return this.$store.state.readingSettingsPanelVisible
      },
      currentTheme: function () {
        return this.$store.state.readingTheme
      },
      fontSizeLevel: function () {
        return this.$store.state.fontSizeLevel
      }
    },
    methods: {
      closePanel: function () {
        this.$store.dispatch('TOGGLE_READING_SETTINGS_PANEL')
      },
      handleOverlayClick: function () {
        this.closePanel()
      },
      setTheme: function (theme) {
        this.$store.dispatch('SET_READING_THEME', theme)
      },
      decreaseFontSize: function () {
        if (this.fontSizeLevel > 1) {
          this.$store.dispatch('SET_FONT_SIZE_LEVEL', this.fontSizeLevel - 1)
        }
      },
      increaseFontSize: function () {
        if (this.fontSizeLevel < 4) {
          this.$store.dispatch('SET_FONT_SIZE_LEVEL', this.fontSizeLevel + 1)
        }
      },
      getSizeText: function () {
        const sizeTexts = {
          1: '较小',
          2: '适中',
          3: '较大',
          4: '最大'
        }
        return sizeTexts[this.fontSizeLevel] || '适中'
      },
      getFontSizeStyle: function () {
        const sizes = {
          1: '14px',
          2: '16px',
          3: '18px',
          4: '20px'
        }
        return {
          fontSize: sizes[this.fontSizeLevel] || '16px'
        }
      }
    }
  }
</script>

<style scoped>
  .slide-fade-enter-active,
  .slide-fade-leave-active {
    transition: all 0.3s ease;
  }
  .slide-fade-enter,
  .slide-fade-leave-to {
    opacity: 0;
  }
  .slide-fade-enter .reading-settings-panel,
  .slide-fade-leave-to .reading-settings-panel {
    transform: translateX(100%);
  }

  .reading-settings-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 999;
    display: flex;
    justify-content: flex-end;
  }

  .reading-settings-panel {
    width: 360px;
    max-width: 90vw;
    height: 100%;
    background-color: #fff;
    box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
    overflow-y: auto;
    transition: transform 0.3s ease;
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 24px;
    border-bottom: 1px solid #f0f0f0;
    position: sticky;
    top: 0;
    background-color: #fff;
    z-index: 1;
  }

  .panel-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin: 0;
  }

  .close-btn {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background-color: #f5f5f5;
    color: #666;
    cursor: pointer;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
  }

  .close-btn:hover {
    background-color: #e8e8e8;
    color: #333;
  }

  .settings-section {
    padding: 24px;
    border-bottom: 1px solid #f0f0f0;
  }

  .section-label {
    font-size: 14px;
    font-weight: 600;
    color: #666;
    margin-bottom: 16px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .theme-options {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  .theme-option {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16px 8px;
    border: 2px solid #e0e0e0;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .theme-option:hover {
    border-color: #009dd7;
    background-color: #f5faff;
  }

  .theme-option.active {
    border-color: #009dd7;
    background-color: #e8f5fc;
  }

  .theme-preview {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    margin-bottom: 8px;
    box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.1);
  }

  .theme-light {
    background-color: #ffffff;
  }

  .theme-dark {
    background-color: #1a1a1a;
  }

  .theme-eye {
    background-color: #f2f9e8;
  }

  .theme-name {
    font-size: 14px;
    font-weight: 600;
    color: #333;
    margin-bottom: 2px;
  }

  .theme-desc {
    font-size: 12px;
    color: #999;
  }

  .font-size-control {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .size-btn {
    width: 48px;
    height: 48px;
    border: 2px solid #e0e0e0;
    border-radius: 12px;
    background-color: #fff;
    color: #666;
    cursor: pointer;
    font-size: 18px;
    font-weight: 600;
    transition: all 0.2s ease;
  }

  .size-btn:hover:not(:disabled) {
    border-color: #009dd7;
    color: #009dd7;
  }

  .size-btn.active {
    border-color: #009dd7;
    background-color: #e8f5fc;
    color: #009dd7;
  }

  .size-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .size-indicator {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .size-text {
    font-size: 16px;
    font-weight: 600;
    color: #333;
  }

  .size-level {
    font-size: 12px;
    color: #999;
    margin-top: 2px;
  }

  .font-size-preview {
    padding: 16px;
    background-color: #fafafa;
    border-radius: 12px;
    border: 1px dashed #e0e0e0;
  }

  .preview-text {
    color: #666;
    line-height: 1.6;
    display: block;
    transition: font-size 0.2s ease;
  }
</style>
