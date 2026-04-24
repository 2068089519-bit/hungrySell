<template>
  <div class="jiudian">
    <div class="header-bar">
      <div class="back-btn" @click="goBack">
        <span class="icon-back">←</span>
      </div>
      <div class="header-title">酒店</div>
    </div>

    <div class="search-section">
      <div class="location-input">
        <span class="location-icon">📍</span>
        <span class="location-text">北京市</span>
        <span class="change-btn">更换</span>
      </div>
      <div class="date-select">
        <div class="date-item">
          <div class="date-label">入住</div>
          <div class="date-value">今天</div>
        </div>
        <div class="date-arrow">→</div>
        <div class="date-item">
          <div class="date-label">离店</div>
          <div class="date-value">明天</div>
        </div>
        <div class="date-item">
          <div class="date-label">共</div>
          <div class="date-value">1晚</div>
        </div>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-item" v-for="(filter, index) in filters" :key="index" :class="{active: activeFilter === index}" @click="selectFilter(index)">
        {{filter.name}}
        <span class="filter-arrow" v-if="filter.hasArrow">▼</span>
      </div>
    </div>

    <div class="hotel-list">
      <div class="hotel-card" v-for="hotel in filteredHotels">
        <div class="hotel-img">
          <img :src="hotel.image" alt="">
          <div class="hotel-tag" v-if="hotel.price < hotel.oldPrice">特价</div>
        </div>
        <div class="hotel-info">
          <div class="hotel-name">{{hotel.name}}</div>
          <div class="hotel-location">
            <span class="loc-icon">📍</span>
            <span class="loc-text">{{hotel.location}}</span>
          </div>
          <div class="hotel-distance">
            <span class="distance-value">{{hotel.distance}}</span>
            <span class="distance-label">距您</span>
          </div>
          <div class="hotel-rating">
            <span class="rating-star">★</span>
            <span class="rating-score">{{hotel.rating}}</span>
          </div>
          <div class="hotel-bottom">
            <div class="hotel-price">
              <span class="current-price">¥{{hotel.price}}</span>
              <span class="price-unit">/晚</span>
              <span class="old-price" v-if="hotel.oldPrice">¥{{hotel.oldPrice}}</span>
            </div>
            <div class="book-btn" @click="bookHotel(hotel)">
              预订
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
        activeFilter: 0,
        filters: [
          { name: '综合排序', hasArrow: false },
          { name: '价格最低', hasArrow: false },
          { name: '距离最近', hasArrow: false },
          { name: '筛选', hasArrow: true }
        ],
        hotels: appData.hotels
      };
    },
    computed: {
      filteredHotels() {
        let result = [...this.hotels];

        if (this.activeFilter === 1) {
          result.sort((a, b) => a.price - b.price);
        } else if (this.activeFilter === 2) {
          result.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
        }

        return result;
      }
    },
    methods: {
      goBack() {
        this.$router.go('/home');
      },
      selectFilter(index) {
        this.activeFilter = index;
      },
      bookHotel(hotel) {
        window.alert('已预订：' + hotel.name + '\n价格：¥' + hotel.price + '/晚');
      }
    }
  };
</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import '../../common/stylus/mixin.styl'

  .jiudian
    background #f5f7fa
    min-height 100vh

    .header-bar
      background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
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

    .search-section
      background #fff
      padding 16px
      box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

      .location-input
        display flex
        align-items center
        padding 12px
        background #f5f7fa
        border-radius 8px
        margin-bottom 12px

        .location-icon
          margin-right 8px
          font-size 16px

        .location-text
          flex 1
          font-size 14px
          color #333

        .change-btn
          font-size 12px
          color #1E88E5
          cursor pointer

      .date-select
        display flex
        align-items center
        justify-content space-around
        padding 12px
        background #f5f7fa
        border-radius 8px

        .date-item
          text-align center

          .date-label
            font-size 12px
            color #999
            margin-bottom 4px

          .date-value
            font-size 14px
            color #333
            font-weight 500

        .date-arrow
          color #999
          font-size 18px

    .filter-bar
      background #fff
      display flex
      padding 12px 0
      margin-top 10px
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

    .hotel-list
      padding 16px

      .hotel-card
        background #fff
        border-radius 12px
        margin-bottom 16px
        overflow hidden
        display flex
        box-shadow 0 2px 8px rgba(0, 0, 0, 0.06)
        transition transform 0.2s, box-shadow 0.2s

        &:hover
          transform translateY(-2px)
          box-shadow 0 4px 16px rgba(30, 136, 229, 0.15)

        .hotel-img
          position relative
          width 120px
          height 150px
          flex-shrink 0

          img
            width 100%
            height 100%
            object-fit cover

          .hotel-tag
            position absolute
            top 8px
            left 8px
            background linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)
            color #fff
            font-size 12px
            padding 2px 8px
            border-radius 4px
            font-weight 500

        .hotel-info
          flex 1
          padding 12px
          display flex
          flex-direction column

          .hotel-name
            font-size 16px
            font-weight 600
            color #333
            margin-bottom 6px

          .hotel-location
            display flex
            align-items center
            margin-bottom 4px

            .loc-icon
              font-size 14px
              margin-right 4px

            .loc-text
              font-size 12px
              color #666
              flex 1
              overflow hidden
              text-overflow ellipsis
              white-space nowrap

          .hotel-distance
            font-size 12px
            margin-bottom 6px

            .distance-value
              color #1E88E5
              font-weight 500
              margin-right 4px

            .distance-label
              color #999

          .hotel-rating
            display flex
            align-items center
            margin-bottom auto

            .rating-star
              color #FF9800
              margin-right 4px

            .rating-score
              font-size 14px
              font-weight 600
              color #FF9800

          .hotel-bottom
            display flex
            justify-content space-between
            align-items center

            .hotel-price
              .current-price
                font-size 20px
                font-weight 600
                color #E53935

              .price-unit
                font-size 12px
                color #666

              .old-price
                font-size 12px
                color #999
                text-decoration line-through
                margin-left 6px

            .book-btn
              background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
              color #fff
              padding 8px 20px
              border-radius 20px
              font-size 14px
              font-weight 500
              cursor pointer
              transition opacity 0.2s

              &:hover
                opacity 0.9
</style>
