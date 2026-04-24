<template>
  <div class="app-container">
    <router-view :seller="seller" :sellerId="sellerId" keep-alive></router-view>
    <tab-bar></tab-bar>
  </div>
</template>

<script type="text/ecmascript-6">
  import {urlParse} from 'common/js/util';
  import tabBar from 'components/tabbar/tabbar.vue';

  const ERR_OK = 0;
  export default{
    data() {
      return {
        seller: {},
        sellerId: null
      };
    },
    ready() {
      this.loadSellerData();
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
      }
    },
    components: {
      'tab-bar': tabBar
    }
  };

</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import 'common/stylus/mixin.styl'

  body, html
    margin 0
    padding 0
    font-family -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    background #f5f7fa
    min-height 100vh

  *
    box-sizing border-box

  a
    text-decoration none
    color inherit

  .app-container
    min-height 100vh
    padding-bottom 56px
</style>
