<template>
  <div class="seller-detail">
    <div class="back-header">
      <div class="back-btn" @click="goBack">
        <span class="icon-back">←</span>
      </div>
      <div class="header-title">{{seller.name || '商家详情'}}</div>
    </div>

    <v-header :seller="seller"></v-header>

    <div class="tab">
      <div class="tab-item border-1px" @click="goToTab('goods')">
        <span>商品</span>
      </div>
      <div class="tab-item" @click="goToTab('ratings')">
        <span>评论</span>
      </div>
      <div class="tab-item" @click="goToTab('seller')">
        <span>商家</span>
      </div>
    </div>
    <router-view :seller="seller" :sellerId="sellerId" keep-alive></router-view>
  </div>
</template>

<script type="text/ecmascript-6">
  import header from 'components/header/header.vue';
  import {urlParse} from 'common/js/util';

  const ERR_OK = 0;

  export default {
    data() {
      return {
        seller: {},
        sellerId: null
      };
    },
    created() {
      this.loadSellerData();
    },
    ready() {
      this.$watch('$route', () => {
        this.loadSellerData();
      });
    },
    methods: {
      loadSellerData() {
        let queryParam = urlParse();
        let sellerId = queryParam.id || 1;
        this.sellerId = sellerId;

        this.$http.get('/api/seller?id=' + sellerId).then((response) => {
          response = response.body;
          if (response.errNo === ERR_OK) {
            this.seller = Object.assign({}, this.seller, response.data);
          }
        });
      },
      goBack() {
        this.$router.go('/waimai');
      },
      goToTab(tab) {
        window.location.href = '/#/sellerdetail/' + tab + '?id=' + this.sellerId;
      }
    },
    components: {
      'v-header': header
    }
  };
</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import '../../common/stylus/mixin.styl'

  .seller-detail
    min-height 100vh
    background #f5f7fa

    .back-header
      background linear-gradient(135deg, #1E88E5 0%, #2196F3 100%)
      padding 12px 16px
      display flex
      align-items center
      position fixed
      top 0
      left 0
      right 0
      z-index 100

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
        font-size 16px
        font-weight 600
        margin-right 44px

    .tab
      display flex
      width 100%
      justify-content space-around
      height 40px
      line-height 40px
      background #fff
      border-1px(rgba(7, 17, 27, .1))
      .tab-item
        flex 1
        text-align center
        & > a
          display block
          font-size 14px
          color rgb(77, 85, 93)
        .active
          color #1E88E5
</style>
