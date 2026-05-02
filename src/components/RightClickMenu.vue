<template>
  <div class="right-click-menu-wrapper"
       v-if="menu.visible"
       :style="{ left: menu.x + 'px', top: menu.y + 'px' }"
       @click.stop
  >
    <div class="menu-item" @click="$emit('not-interested')">
      <span class="menu-icon">🙅</span>
      <span class="menu-text">不感兴趣</span>
    </div>
    <div class="menu-item" @click="$emit('report')">
      <span class="menu-icon">🚨</span>
      <span class="menu-text">举报</span>
    </div>
    <div class="menu-item" @click="$emit('blacklist')">
      <span class="menu-icon">🚫</span>
      <span class="menu-text">拉黑</span>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      menu: {
        type: Object,
        default: function () {
          return {
            visible: false,
            x: 0,
            y: 0,
            news: null
          }
        }
      }
    }
  }
</script>

<style scoped>
  .right-click-menu-wrapper {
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
</style>
