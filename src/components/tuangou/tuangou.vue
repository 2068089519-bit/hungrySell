<template>
  <div class="tuangou">
    <div class="header-bar">
      <div class="back-btn" @click="goBack">
        <span class="icon-back">←</span>
      </div>
      <div class="header-title">团购</div>
    </div>

    <div class="banner">
      <div class="banner-content">
        <div class="banner-title">超值团购</div>
        <div class="banner-subtitle">精选套餐，限时特惠</div>
      </div>
    </div>

    <div class="category-bar">
      <div class="category-item" v-for="(cat, index) in categories" :key="index" :class="{active: activeCategory === index}" @click="selectCategory(index)">
        {{cat}}
      </div>
    </div>

    <div class="group-list">
      <div class="group-card" v-for="item in filteredItems">
        <div class="group-img">
          <img :src="item.image" alt="">
          <div class="group-tag">限时特惠</div>
        </div>
        <div class="group-info">
          <div class="group-name">{{item.name}}</div>
          <div class="group-seller">{{item.seller}}</div>
          <div class="group-desc">{{item.description}}</div>
          <div class="group-bottom">
            <div class="group-price">
              <span class="current-price">¥{{item.price}}</span>
              <span class="old-price">¥{{item.oldPrice}}</span>
            </div>
            <div class="group-meta">
              <span class="rating">★{{item.rating}}</span>
              <span class="sold">已售{{item.sellCount}}</span>
            </div>
          </div>
          <div class="group-btn" @click="buyItem(item)">
            立即抢购
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script type="text/ecmascript-6">
  import appData from '../../../data.json';

  export default {
    data() {
      return {
        activeCategory: 0,
        categories: ['全部', '火锅', '日料', '西餐', '家常菜'],
        tuanGou: appData.tuanGou
      };
    },
    computed: {
      filteredItems() {
        if (this.activeCategory === 0) {
          return this.tuanGou;
        }
        return this.tuanGou;
      }
    },
    methods: {
      goBack() {
        this.$router.go('/home');
      },
      selectCategory(index) {
        this.activeCategory = index;
      },
      buyItem(item) {
        window.alert('已加入购物车：' + item.name);
      }
    }
  };
</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import '../../common/stylus/mixin.styl'

  .tuangou
    background #f5f7fa
    min-height 100vh

    .header-bar
      background linear-gradient(135deg, #1E88E5 0%, #2196F3 100%)
      padding 12px 16px
      display flex
      align-items center

      .back-btn
        width 32px
        height 32px
        display flex
        align-items center
        justify-content center
        background rgba(255, 255, 255, 0.2)
        border-radius 50%
        margin-right 12px
        cursor pointer

        .icon-back
          color #fff
          font-size 16px
          font-weight bold

      .header-title
        flex 1
        text-align center
        color #fff
        font-size 18px
        font-weight 600
        margin-right 44px

    .banner
      background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
      padding 24px 16px
      text-align center

      .banner-title
        font-size 24px
        font-weight 600
        color #fff
        margin-bottom 8px

      .banner-subtitle
        font-size 14px
        color rgba(255, 255, 255, 0.8)

    .category-bar
      background #fff
      display flex
      padding 12px 0
      box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

      .category-item
        flex 1
        text-align center
        font-size 14px
        color #666
        cursor pointer
        transition all 0.2s
        padding 6px 0
        margin 0 8px
        border-radius 20px

        &.active
          color #fff
          background linear-gradient(135deg, #1E88E5 0%, #2196F3 100%)
          font-weight 600

    .group-list
      padding 16px

      .group-card
        background #fff
        border-radius 12px
        margin-bottom 16px
        overflow hidden
        box-shadow 0 2px 8px rgba(0, 0, 0, 0.06)
        transition transform 0.2s, box-shadow 0.2s

        &:hover
          transform translateY(-2px)
          box-shadow 0 4px 16px rgba(30, 136, 229, 0.15)

        .group-img
          position relative
          height 180px
          overflow hidden

          img
            width 100%
            height 100%
            object-fit cover

          .group-tag
            position absolute
            top 12px
            left 12px
            background linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)
            color #fff
            font-size 12px
            padding 4px 10px
            border-radius 4px
            font-weight 500

        .group-info
          padding 16px

          .group-name
            font-size 18px
            font-weight 600
            color #333
            margin-bottom 6px

          .group-seller
            font-size 13px
            color #1E88E5
            margin-bottom 8px

          .group-desc
            font-size 13px
            color #666
            margin-bottom 12px
            line-height 1.5

          .group-bottom
            display flex
            justify-content space-between
            align-items center
            margin-bottom 12px

            .group-price
              .current-price
                font-size 24px
                font-weight 600
                color #E53935

              .old-price
                font-size 14px
                color #999
                text-decoration line-through
                margin-left 8px

            .group-meta
              .rating
                color #FF9800
                font-size 14px
                margin-right 12px

              .sold
                font-size 13px
                color #999

          .group-btn
            background linear-gradient(135deg, #1E88E5 0%, #2196F3 100%)
            color #fff
            text-align center
            padding 12px
            border-radius 8px
            font-size 16px
            font-weight 600
            cursor pointer
            transition opacity 0.2s

            &:hover
              opacity 0.9
</style>
