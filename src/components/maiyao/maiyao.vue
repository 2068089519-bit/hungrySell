<template>
  <div class="maiyao">
    <div class="header-bar">
      <div class="back-btn" @click="goBack">
        <span class="icon-back">←</span>
      </div>
      <div class="header-title">买药</div>
    </div>

    <div class="search-section">
      <div class="search-wrapper">
        <input 
          type="text" 
          class="search-input" 
          placeholder="搜索药品、症状"
          v-model="searchText"
        >
        <span class="search-icon">🔍</span>
      </div>
    </div>

    <div class="quick-entrance">
      <div class="entrance-title">常见症状</div>
      <div class="entrance-list">
        <div class="entrance-item" v-for="(item, index) in quickItems" :key="index" @click="searchByKeyword(item)">
          <span class="entrance-icon">{{item.icon}}</span>
          <span class="entrance-text">{{item.name}}</span>
        </div>
      </div>
    </div>

    <div class="category-bar">
      <div class="category-item" v-for="(cat, index) in categories" :key="index" :class="{active: activeCategory === index}" @click="selectCategory(index)">
        {{cat}}
      </div>
    </div>

    <div class="medicine-list">
      <div class="medicine-card" v-for="medicine in filteredMedicines">
        <div class="medicine-img">
          <img :src="medicine.image" alt="">
        </div>
        <div class="medicine-info">
          <div class="medicine-name">{{medicine.name}}</div>
          <div class="medicine-category">{{medicine.category}}</div>
          <div class="medicine-desc">{{medicine.description}}</div>
          <div class="medicine-rating">
            <span class="rating-star">★</span>
            <span class="rating-score">{{medicine.rating}}</span>
          </div>
          <div class="medicine-bottom">
            <div class="medicine-price">
              <span class="current-price">¥{{medicine.price}}</span>
              <span class="old-price" v-if="medicine.oldPrice">¥{{medicine.oldPrice}}</span>
            </div>
            <div class="add-btn" @click="addMedicine(medicine)">
              +
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-tip">
      <span class="tip-icon">💡</span>
      <span class="tip-text">请仔细阅读药品说明书或在药师指导下购买和使用</span>
    </div>
  </div>
</template>

<script type="text/ecmascript-6">
  import appData from '../../../data.json';

  export default {
    data() {
      return {
        searchText: '',
        activeCategory: 0,
        categories: ['全部', '感冒发烧', '止痛镇痛', '肠胃用药', '维生素', '外用药'],
        quickItems: [
          { name: '感冒发烧', icon: '🤒' },
          { name: '头痛', icon: '😣' },
          { name: '肠胃不适', icon: '🤢' },
          { name: '过敏', icon: '😷' },
          { name: '失眠', icon: '😴' },
          { name: '维生素', icon: '💊' }
        ],
        medicines: appData.medicines
      };
    },
    computed: {
      filteredMedicines() {
        let result = [...this.medicines];

        if (this.activeCategory > 0) {
          const category = this.categories[this.activeCategory];
          result = result.filter(function(m) {
            return m.category === category;
          });
        }

        if (this.searchText) {
          const keyword = this.searchText.toLowerCase();
          result = result.filter(function(m) {
            return m.name.toLowerCase().includes(keyword) ||
              m.description.toLowerCase().includes(keyword) ||
              m.category.toLowerCase().includes(keyword);
          });
        }

        return result;
      }
    },
    methods: {
      goBack() {
        this.$router.go('/home');
      },
      selectCategory(index) {
        this.activeCategory = index;
      },
      searchByKeyword(item) {
        this.searchText = item.name;
      },
      addMedicine(medicine) {
        window.alert('已加入购物车：' + medicine.name + '\n价格：¥' + medicine.price);
      }
    }
  };
</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import '../../common/stylus/mixin.styl'

  .maiyao
    background #f5f7fa
    min-height 100vh
    padding-bottom 80px

    .header-bar
      background linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)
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

      .search-wrapper
        display flex
        align-items center
        background #f5f7fa
        border-radius 20px
        padding 10px 16px

        .search-input
          flex 1
          border none
          background transparent
          font-size 14px
          color #333
          outline none

          &::placeholder
            color #999

        .search-icon
          font-size 16px

    .quick-entrance
      background #fff
      padding 0 16px 16px 16px
      margin-top 10px

      .entrance-title
        font-size 14px
        font-weight 600
        color #333
        margin-bottom 12px

      .entrance-list
        display flex
        flex-wrap wrap

        .entrance-item
          width calc(16.666% - 8px)
          display flex
          flex-direction column
          align-items center
          margin-right 8px
          margin-bottom 8px
          cursor pointer
          transition transform 0.2s

          &:hover
            transform scale(1.05)

          .entrance-icon
            font-size 24px
            margin-bottom 6px

          .entrance-text
            font-size 12px
            color #666
            text-align center

    .category-bar
      background #fff
      display flex
      padding 12px 0
      margin-top 10px
      overflow-x auto
      box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

      .category-item
        flex-shrink 0
        padding 6px 16px
        font-size 14px
        color #666
        cursor pointer
        transition all 0.2s
        margin 0 4px
        border-radius 20px

        &.active
          color #fff
          background linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)
          font-weight 600

    .medicine-list
      padding 16px

      .medicine-card
        background #fff
        border-radius 12px
        margin-bottom 12px
        padding 12px
        display flex
        box-shadow 0 2px 8px rgba(0, 0, 0, 0.06)
        transition transform 0.2s, box-shadow 0.2s

        &:hover
          transform translateY(-2px)
          box-shadow 0 4px 16px rgba(67, 233, 123, 0.15)

        .medicine-img
          width 80px
          height 80px
          flex-shrink 0
          border-radius 8px
          overflow hidden
          margin-right 12px
          background #f5f7fa

          img
            width 100%
            height 100%
            object-fit cover

        .medicine-info
          flex 1
          display flex
          flex-direction column

          .medicine-name
            font-size 15px
            font-weight 600
            color #333
            margin-bottom 4px

          .medicine-category
            font-size 11px
            color #fff
            background linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)
            display inline-block
            padding 2px 8px
            border-radius 4px
            margin-bottom 6px
            align-self flex-start

          .medicine-desc
            font-size 12px
            color #666
            margin-bottom 6px
            line-height 1.4
            overflow hidden
            text-overflow ellipsis
            display -webkit-box
            -webkit-line-clamp 2
            -webkit-box-orient vertical

          .medicine-rating
            display flex
            align-items center
            margin-bottom auto

            .rating-star
              color #FF9800
              margin-right 4px

            .rating-score
              font-size 13px
              color #FF9800
              font-weight 500

          .medicine-bottom
            display flex
            justify-content space-between
            align-items center

            .medicine-price
              .current-price
                font-size 18px
                font-weight 600
                color #E53935

              .old-price
                font-size 12px
                color #999
                text-decoration line-through
                margin-left 6px

            .add-btn
              width 28px
              height 28px
              background linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)
              color #fff
              border-radius 50%
              display flex
              align-items center
              justify-content center
              font-size 20px
              font-weight 500
              cursor pointer
              transition transform 0.2s

              &:hover
                transform scale(1.1)

    .bottom-tip
      position fixed
      bottom 0
      left 0
      right 0
      background #fff
      padding 12px 16px
      display flex
      align-items center
      box-shadow 0 -2px 8px rgba(0, 0, 0, 0.06)

      .tip-icon
        font-size 16px
        margin-right 8px

      .tip-text
        font-size 11px
        color #999
        line-height 1.4
</style>
