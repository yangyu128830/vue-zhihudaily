<template>
  <div id="app">
    <HeaderNavbar />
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

  export default {
    components: {
      HeaderNavbar: HeaderNavbar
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
</style>
