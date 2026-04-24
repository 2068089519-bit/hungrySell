<template>
  <div class="tab-bar" v-show="showTabBar">
    <div class="tab-item" :class="{active: isActive('home')}" @click="goTo('home')">
      <span class="tab-icon">🏠</span>
      <span class="tab-text">首页</span>
    </div>
    <div class="tab-item" :class="{active: isActive('waimai')}" @click="goTo('waimai')">
      <span class="tab-icon">🍜</span>
      <span class="tab-text">外卖</span>
    </div>
    <div class="tab-item" :class="{active: isActive('tuangou')}" @click="goTo('tuangou')">
      <span class="tab-icon">🛒</span>
      <span class="tab-text">团购</span>
    </div>
    <div class="tab-item" :class="{active: isActive('jiudian')}" @click="goTo('jiudian')">
      <span class="tab-icon">🏨</span>
      <span class="tab-text">酒店</span>
    </div>
    <div class="tab-item" :class="{active: isActive('maiyao')}" @click="goTo('maiyao')">
      <span class="tab-icon">💊</span>
      <span class="tab-text">买药</span>
    </div>
  </div>
</template>

<script type="text/ecmascript-6">
  export default {
    data() {
      return {
        currentPath: ''
      };
    },
    computed: {
      showTabBar() {
        const path = this.$route.path;
        return path !== '/sellerdetail' &&
               !path.startsWith('/sellerdetail/');
      }
    },
    ready() {
      this.currentPath = this.$route.path;
      this.$watch('$route', () => {
        this.currentPath = this.$route.path;
      });
    },
    methods: {
      isActive(name) {
        if (name === 'home') {
          return this.currentPath === '/' ||
                 this.currentPath === '/home';
        }
        return this.currentPath === '/' + name;
      },
      goTo(name) {
        this.$router.go('/' + name);
      }
    }
  };
</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import '../../common/stylus/mixin.styl'

  .tab-bar
    position fixed
    bottom 0
    left 0
    right 0
    height 56px
    background #fff
    display flex
    justify-content space-around
    align-items center
    box-shadow 0 -2px 8px rgba(0, 0, 0, 0.06)
    z-index 1000
    padding-bottom env(safe-area-inset-bottom)

    .tab-item
      display flex
      flex-direction column
      align-items center
      justify-content center
      flex 1
      height 100%
      cursor pointer
      transition all 0.2s

      &.active
        .tab-icon
          transform scale(1.1)

        .tab-text
          color #1E88E5
          font-weight 600

      .tab-icon
        font-size 22px
        margin-bottom 2px
        transition transform 0.2s

      .tab-text
        font-size 11px
        color #999
        transition color 0.2s
</style>
