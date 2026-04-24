<template>
  <div class="home">
    <div class="header-bar">
      <div class="search-wrapper">
        <input 
          type="text" 
          class="search-input" 
          placeholder="搜索商家、菜品"
          v-model="searchText"
          @keyup.enter="handleSearch"
        >
        <div class="search-btn" @click="handleSearch">
          <span class="icon-search">🔍</span>
        </div>
      </div>
      <div class="location">
        <span class="icon-location">📍</span>
        <span class="location-text">北京市</span>
      </div>
    </div>

    <div class="nav-section">
      <div class="nav-buttons">
        <div class="nav-btn" @click="goToWaimai">
          <div class="nav-icon food">
            <span>🍜</span>
          </div>
          <span class="nav-text">外卖</span>
        </div>
        <div class="nav-btn" @click="goToTuangou">
          <div class="nav-icon group">
            <span>🛒</span>
          </div>
          <span class="nav-text">团购</span>
        </div>
        <div class="nav-btn" @click="goToJiudian">
          <div class="nav-icon hotel">
            <span>🏨</span>
          </div>
          <span class="nav-text">酒店</span>
        </div>
        <div class="nav-btn" @click="goToMaiyao">
          <div class="nav-icon medicine">
            <span>💊</span>
          </div>
          <span class="nav-text">买药</span>
        </div>
      </div>
    </div>

    <div class="welfare-section">
      <div class="section-header">
        <span class="section-title">限时福利</span>
        <span class="section-more" @click="goToWaimai">查看更多 ></span>
      </div>
      <div class="welfare-list">
        <div class="welfare-item" v-for="item in welfare">
          <div class="welfare-img">
            <img :src="item.image" alt="">
          </div>
          <div class="welfare-info">
            <div class="welfare-title">{{item.title}}</div>
            <div class="welfare-desc">{{item.description}}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="selected-section">
      <div class="section-header">
        <span class="section-title">精选美食</span>
        <span class="section-more" @click="goToWaimai">更多商家 ></span>
      </div>
      <div class="food-list">
        <div class="food-item" v-for="food in selectedFoods" @click="goToSeller(food.sellerId)">
          <div class="food-img">
            <img :src="food.image" alt="">
          </div>
          <div class="food-info">
            <div class="food-name">{{food.name}}</div>
            <div class="food-seller">{{food.seller}}</div>
            <div class="food-price">
              <span class="current-price">¥{{food.price}}</span>
              <span class="old-price" v-if="food.oldPrice">¥{{food.oldPrice}}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="seller-section">
      <div class="section-header">
        <span class="section-title">附近商家</span>
        <span class="section-more" @click="goToWaimai">查看全部 ></span>
      </div>
      <div class="seller-list">
        <div class="seller-card" v-for="seller in sellers" @click="goToSeller(seller.id)">
          <div class="seller-avatar">
            <img :src="seller.avatar" alt="">
          </div>
          <div class="seller-detail">
            <div class="seller-name">{{seller.name}}</div>
            <div class="seller-rating">
              <span class="rating-score">{{seller.score}}</span>
              <span class="rating-count">月售{{seller.sellCount}}单</span>
            </div>
            <div class="seller-info">
              <span>¥{{seller.minPrice}}起送 | 配送费¥{{seller.deliveryPrice}}</span>
            </div>
            <div class="seller-time">
              <span>约{{seller.deliveryTime}}分钟</span>
            </div>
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
        searchText: '',
        sellers: appData.sellers,
        selectedFoods: appData.selectedFoods,
        welfare: appData.welfare
      };
    },
    methods: {
      goToWaimai() {
        this.$router.go('/waimai');
      },
      goToTuangou() {
        this.$router.go('/tuangou');
      },
      goToJiudian() {
        this.$router.go('/jiudian');
      },
      goToMaiyao() {
        this.$router.go('/maiyao');
      },
      goToSeller(id) {
        window.location.href = '/#/sellerdetail/goods?id=' + id;
      },
      handleSearch() {
        if (this.searchText.trim()) {
          this.$router.go('/waimai?keyword=' + encodeURIComponent(this.searchText));
        }
      }
    }
  };
</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import '../../common/stylus/mixin.styl'

  .home
    background #f5f7fa
    min-height 100vh
    padding-bottom 0

    .header-bar
      background linear-gradient(135deg, #1E88E5 0%, #2196F3 100%)
      padding 12px 16px
      display flex
      align-items center
      justify-content space-between

      .search-wrapper
        display flex
        flex 1
        align-items center
        background rgba(255, 255, 255, 0.95)
        border-radius 20px
        padding 8px 12px
        margin-right 12px

        .search-input
          flex 1
          border none
          background transparent
          font-size 14px
          color #333
          outline none

          &::placeholder
            color #999

        .search-btn
          padding 4px 12px
          cursor pointer
          display flex
          align-items center

          .icon-search
            font-size 16px

      .location
        display flex
        align-items center
        color #fff
        font-size 12px

        .icon-location
          margin-right 4px
          font-size 14px

        .location-text
          font-weight 500

    .nav-section
      background #fff
      padding 20px 16px

      .nav-buttons
        display flex
        justify-content space-around

        .nav-btn
          display flex
          flex-direction column
          align-items center
          cursor pointer
          transition transform 0.2s

          &:hover
            transform scale(1.05)

          .nav-icon
            width 56px
            height 56px
            border-radius 16px
            display flex
            align-items center
            justify-content center
            margin-bottom 8px
            box-shadow 0 4px 12px rgba(0, 0, 0, 0.1)

            &.food
              background linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)

            &.group
              background linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)

            &.hotel
              background linear-gradient(135deg, #667eea 0%, #764ba2 100%)

            &.medicine
              background linear-gradient(135deg, #f093fb 0%, #f5576c 100%)

            span
              font-size 28px
              line-height 1
              display inline-block
              vertical-align middle
              text-align center

          .nav-text
            font-size 13px
            color #333
            font-weight 500

    .section-header
      display flex
      justify-content space-between
      align-items center
      padding 0 16px
      margin-bottom 12px

      .section-title
        font-size 18px
        font-weight 600
        color #333

      .section-more
        font-size 13px
        color #1E88E5
        cursor pointer

    .welfare-section
      background #fff
      margin-top 10px
      padding 16px 0

      .welfare-list
        display flex
        overflow-x auto
        padding 0 16px

        .welfare-item
          flex-shrink 0
          width 140px
          margin-right 12px
          background linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)
          border-radius 12px
          padding 12px
          display flex
          flex-direction column

          .welfare-img
            width 100%
            height 80px
            margin-bottom 8px

            img
              width 100%
              height 100%
              object-fit cover
              border-radius 8px

          .welfare-info
            .welfare-title
              font-size 14px
              font-weight 600
              color #1976D2
              margin-bottom 4px

            .welfare-desc
              font-size 12px
              color #666

    .selected-section
      background #fff
      margin-top 10px
      padding 16px 0

      .food-list
        display flex
        flex-wrap wrap
        padding 0 16px

        .food-item
          width calc(50% - 8px)
          margin-bottom 16px
          cursor pointer
          transition transform 0.2s

          &:nth-child(odd)
            margin-right 16px

          &:hover
            transform translateY(-2px)

          .food-img
            width 100%
            height 120px
            margin-bottom 8px
            border-radius 12px
            overflow hidden
            box-shadow 0 4px 12px rgba(0, 0, 0, 0.08)

            img
              width 100%
              height 100%
              object-fit cover

          .food-info
            .food-name
              font-size 15px
              font-weight 600
              color #333
              margin-bottom 4px
              overflow hidden
              text-overflow ellipsis
              white-space nowrap

            .food-seller
              font-size 12px
              color #999
              margin-bottom 6px

            .food-price
              .current-price
                font-size 16px
                font-weight 600
                color #E53935

              .old-price
                font-size 12px
                color #999
                text-decoration line-through
                margin-left 6px

    .seller-section
      background #fff
      margin-top 10px
      padding 12px 0

      .seller-list
        padding 0 16px

        .seller-card
          display flex
          padding 10px 0
          border-bottom 1px solid #f0f0f0
          cursor pointer
          transition background 0.2s

          &:last-child
            border-bottom none

          &:hover
            background #f9f9f9

          .seller-avatar
            width 70px
            height 70px
            flex-shrink 0
            border-radius 10px
            overflow hidden
            margin-right 10px
            box-shadow 0 2px 8px rgba(0, 0, 0, 0.1)

            img
              width 100%
              height 100%
              object-fit cover

          .seller-detail
            flex 1
            display flex
            flex-direction column
            justify-content space-between

            .seller-name
              font-size 15px
              font-weight 600
              color #333

            .seller-rating
              display flex
              align-items center

              .rating-score
                font-size 13px
                color #FF9800
                font-weight 600
                margin-right 6px

              .rating-count
                font-size 11px
                color #999

            .seller-info
              font-size 11px
              color #666

            .seller-time
              font-size 11px
              color #1E88E5
              font-weight 500
</style>
