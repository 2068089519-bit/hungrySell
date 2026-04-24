<template>
  <div class="waimai">
    <div class="header-bar">
      <div class="back-btn" @click="goBack">
        <span class="icon-back">←</span>
      </div>
      <div class="search-wrapper">
        <input 
          type="text" 
          class="search-input" 
          placeholder="搜索商家、菜品"
          v-model="searchText"
          @keyup.enter="handleSearch"
        >
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-item" v-for="(filter, index) in filters" :key="index" :class="{active: activeFilter === index}" @click="selectFilter(index)">
        {{filter.name}}
        <span class="filter-arrow" v-if="filter.hasArrow">▼</span>
      </div>
    </div>

    <div class="seller-list">
      <div class="seller-card" v-for="seller in filteredSellers" @click="goToSeller(seller.id)">
        <div class="seller-avatar">
          <img :src="seller.avatar" alt="">
        </div>
        <div class="seller-detail">
          <div class="seller-name">{{seller.name}}</div>
          <div class="seller-rating">
            <span class="rating-star">★</span>
            <span class="rating-score">{{seller.score}}</span>
            <span class="rating-count">月售{{seller.sellCount}}单</span>
          </div>
          <div class="seller-desc">{{seller.description}}</div>
          <div class="seller-info-row">
            <span class="info-item">起送¥{{seller.minPrice}}</span>
            <span class="info-item">配送费¥{{seller.deliveryPrice}}</span>
            <span class="info-item">{{seller.deliveryTime}}分钟</span>
          </div>
          <div class="seller-tags" v-if="seller.supports">
            <span class="tag" v-for="(support, idx) in seller.supports" :key="idx">
              {{support.description}}
            </span>
          </div>
        </div>
      </div>

      <div class="no-result" v-if="filteredSellers.length === 0">
        <div class="empty-icon">🔍</div>
        <div class="empty-text">暂无相关商家</div>
      </div>
    </div>
  </div>
</template>

<script type="text/ecmascript-6">
  import appData from '../../../data.json';
  import {urlParse} from 'common/js/util';

  export default {
    data() {
      return {
        searchText: '',
        activeFilter: 0,
        filters: [
          { name: '综合排序', hasArrow: false },
          { name: '销量优先', hasArrow: false },
          { name: '距离最近', hasArrow: false },
          { name: '筛选', hasArrow: true }
        ],
        sellers: appData.sellers
      };
    },
    computed: {
      filteredSellers() {
        let result = [...this.sellers];

        if (this.searchText) {
          const keyword = this.searchText.toLowerCase();
          result = result.filter(function(seller) {
            return seller.name.toLowerCase().includes(keyword) ||
              seller.description.toLowerCase().includes(keyword);
          });
        }

        if (this.activeFilter === 1) {
          result.sort((a, b) => b.sellCount - a.sellCount);
        } else if (this.activeFilter === 2) {
          result.sort((a, b) => a.deliveryTime - b.deliveryTime);
        }

        return result;
      }
    },
    created() {
      const query = urlParse();
      if (query.keyword) {
        this.searchText = decodeURIComponent(query.keyword);
      }
    },
    methods: {
      goBack() {
        this.$router.go('/home');
      },
      goToSeller(id) {
        window.location.href = '/#/sellerdetail/goods?id=' + id;
      },
      selectFilter(index) {
        this.activeFilter = index;
      },
      handleSearch() {
      }
    }
  };
</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import '../../common/stylus/mixin.styl'

  .waimai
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

      .search-wrapper
        flex 1
        background rgba(255, 255, 255, 0.95)
        border-radius 20px
        padding 8px 16px

        .search-input
          width 100%
          border none
          background transparent
          font-size 14px
          color #333
          outline none

          &::placeholder
            color #999

    .filter-bar
      background #fff
      display flex
      padding 12px 0
      box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

      .filter-item
        flex 1
        text-align center
        font-size 14px
        color #666
        cursor pointer
        transition color 0.2s

        &.active
          color #1E88E5
          font-weight 600

        .filter-arrow
          margin-left 4px
          font-size 10px

    .seller-list
      padding 10px 16px

      .seller-card
        background #fff
        border-radius 12px
        padding 16px
        margin-bottom 12px
        display flex
        cursor pointer
        transition transform 0.2s, box-shadow 0.2s
        box-shadow 0 2px 8px rgba(0, 0, 0, 0.06)

        &:hover
          transform translateY(-2px)
          box-shadow 0 4px 16px rgba(30, 136, 229, 0.15)

        .seller-avatar
          width 90px
          height 90px
          flex-shrink 0
          border-radius 12px
          overflow hidden
          margin-right 12px
          box-shadow 0 2px 8px rgba(0, 0, 0, 0.1)

          img
            width 100%
            height 100%
            object-fit cover

        .seller-detail
          flex 1
          display flex
          flex-direction column

          .seller-name
            font-size 16px
            font-weight 600
            color #333
            margin-bottom 6px

          .seller-rating
            display flex
            align-items center
            margin-bottom 4px

            .rating-star
              color #FF9800
              margin-right 4px

            .rating-score
              font-size 14px
              font-weight 600
              color #FF9800
              margin-right 8px

            .rating-count
              font-size 12px
              color #999

          .seller-desc
            font-size 12px
            color #666
            margin-bottom 6px

          .seller-info-row
            display flex
            gap 12px
            margin-bottom 8px

            .info-item
              font-size 12px
              color #666

          .seller-tags
            display flex
            flex-wrap wrap
            gap 6px

            .tag
              font-size 11px
              color #1E88E5
              background #E3F2FD
              padding 2px 8px
              border-radius 4px

    .no-result
      text-align center
      padding 60px 0

      .empty-icon
        font-size 48px
        margin-bottom 16px

      .empty-text
        font-size 14px
        color #999
</style>
