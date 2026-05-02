<template>
  <div class="reading-settings-modal" v-if="visible" @click.self="handleClose">
    <div class="modal-overlay" @click="handleClose"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">阅读设置</h3>
        <button class="close-btn" @click="handleClose">
          <span class="close-icon">✕</span>
        </button>
      </div>

      <div class="modal-body">
        <div class="setting-section">
          <div class="section-label">阅读模式</div>
          <div class="mode-options">
            <div 
              class="mode-option" 
              :class="{ active: readingMode === 'light' }"
              @click="setReadingMode('light')"
            >
              <div class="mode-preview mode-preview--light"></div>
              <span class="mode-label">浅色</span>
            </div>
            <div 
              class="mode-option" 
              :class="{ active: readingMode === 'dark' }"
              @click="setReadingMode('dark')"
            >
              <div class="mode-preview mode-preview--dark"></div>
              <span class="mode-label">深色</span>
            </div>
            <div 
              class="mode-option" 
              :class="{ active: readingMode === 'eyeCare' }"
              @click="setReadingMode('eyeCare')"
            >
              <div class="mode-preview mode-preview--eyeCare"></div>
              <span class="mode-label">护眼</span>
            </div>
          </div>
        </div>

        <div class="setting-section">
          <div class="section-label">
            字体大小
            <span class="size-indicator">{{ fontSizeText }}</span>
          </div>
          <div class="font-size-options">
            <div 
              class="size-option" 
              :class="{ active: fontSizeLevel === 1 }"
              @click="setFontSizeLevel(1)"
            >
              <span class="size-text size-text--small">A</span>
              <span class="size-label">小</span>
            </div>
            <div 
              class="size-option" 
              :class="{ active: fontSizeLevel === 2 }"
              @click="setFontSizeLevel(2)"
            >
              <span class="size-text size-text--normal">A</span>
              <span class="size-label">标准</span>
            </div>
            <div 
              class="size-option" 
              :class="{ active: fontSizeLevel === 3 }"
              @click="setFontSizeLevel(3)"
            >
              <span class="size-text size-text--large">A</span>
              <span class="size-label">大</span>
            </div>
            <div 
              class="size-option" 
              :class="{ active: fontSizeLevel === 4 }"
              @click="setFontSizeLevel(4)"
            >
              <span class="size-text size-text--xlarge">A</span>
              <span class="size-label">超大</span>
            </div>
          </div>
        </div>

        <div class="setting-section setting-section--coming-soon">
          <div class="section-label">行间距</div>
          <div class="line-spacing-options">
            <div class="spacing-option spacing-option--disabled">
              <span class="spacing-text">紧凑</span>
            </div>
            <div class="spacing-option spacing-option--disabled">
              <span class="spacing-text">标准</span>
            </div>
            <div class="spacing-option spacing-option--disabled">
              <span class="spacing-text">宽松</span>
            </div>
          </div>
          <div class="coming-soon-badge">即将上线</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    visible () {
      return this.$store.state.readingSettings.visible
    },
    readingMode () {
      return this.$store.state.readingSettings.mode
    },
    fontSizeLevel () {
      return this.$store.state.readingSettings.fontSizeLevel
    },
    fontSizeText () {
      const texts = ['小', '标准', '大', '超大']
      return texts[this.fontSizeLevel - 1] || '标准'
    }
  },
  methods: {
    handleClose () {
      this.$store.dispatch('HIDE_READING_SETTINGS')
    },
    setReadingMode (mode) {
      this.$store.dispatch('SET_READING_MODE', mode)
    },
    setFontSizeLevel (level) {
      this.$store.dispatch('SET_FONT_SIZE_LEVEL', level)
    }
  }
}
</script>

<style>
.reading-settings-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10001;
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
  max-width: 420px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  z-index: 1;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
}

.close-btn:hover {
  background-color: #f5f5f5;
}

.close-icon {
  font-size: 18px;
  color: #999;
  line-height: 1;
}

.modal-body {
  padding: 24px;
}

.setting-section {
  margin-bottom: 28px;
}

.setting-section:last-child {
  margin-bottom: 0;
}

.setting-section--coming-soon {
  position: relative;
  opacity: 0.6;
  pointer-events: none;
}

.section-label {
  font-size: 15px;
  font-weight: 500;
  color: #333;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.size-indicator {
  font-size: 13px;
  color: #009dd7;
  font-weight: 400;
  background-color: #e8f5fc;
  padding: 2px 10px;
  border-radius: 12px;
}

.mode-options {
  display: flex;
  gap: 16px;
  justify-content: space-between;
}

.mode-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 12px 8px;
  border-radius: 12px;
  border: 2px solid transparent;
  transition: all 0.2s ease;
}

.mode-option:hover {
  background-color: #fafafa;
}

.mode-option.active {
  border-color: #009dd7;
  background-color: #f5faff;
}

.mode-preview {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  margin-bottom: 8px;
  border: 1px solid #e0e0e0;
}

.mode-preview--light {
  background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);
}

.mode-preview--dark {
  background: linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%);
}

.mode-preview--eyeCare {
  background: linear-gradient(135deg, #fdf6e3 0%, #f5ead6 100%);
}

.mode-label {
  font-size: 13px;
  color: #666;
  font-weight: 400;
}

.mode-option.active .mode-label {
  color: #009dd7;
  font-weight: 500;
}

.font-size-options {
  display: flex;
  gap: 12px;
  justify-content: space-between;
}

.size-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 12px 8px;
  border-radius: 12px;
  border: 2px solid #e0e0e0;
  transition: all 0.2s ease;
}

.size-option:hover {
  border-color: #b8d4e3;
}

.size-option.active {
  border-color: #009dd7;
  background-color: #f5faff;
}

.size-text {
  font-weight: 600;
  color: #666;
  margin-bottom: 6px;
}

.size-text--small {
  font-size: 12px;
}

.size-text--normal {
  font-size: 16px;
}

.size-text--large {
  font-size: 20px;
}

.size-text--xlarge {
  font-size: 24px;
}

.size-label {
  font-size: 12px;
  color: #999;
}

.size-option.active .size-text,
.size-option.active .size-label {
  color: #009dd7;
}

.line-spacing-options {
  display: flex;
  gap: 12px;
  justify-content: space-between;
}

.spacing-option {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 8px;
  border-radius: 12px;
  border: 2px solid #e0e0e0;
}

.spacing-option--disabled {
  cursor: not-allowed;
}

.spacing-text {
  font-size: 13px;
  color: #999;
}

.coming-soon-badge {
  position: absolute;
  top: 0;
  right: 0;
  font-size: 11px;
  color: #faad14;
  background-color: #fffbe6;
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid #ffe58f;
}

@media (max-width: 480px) {
  .modal-content {
    width: 95%;
    margin: 0 10px;
  }

  .modal-header {
    padding: 16px 20px;
  }

  .modal-body {
    padding: 20px;
  }

  .mode-preview {
    width: 40px;
    height: 40px;
  }

  .mode-options,
  .font-size-options {
    gap: 8px;
  }
}
</style>
