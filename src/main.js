import Vue from 'vue';
import VueRouter from 'vue-router';
import VueResource from 'vue-resource';
import App from './App';
import goods from 'components/goods/goods';
import seller from 'components/seller/seller';
import ratings from 'components/ratings/ratings';
import home from 'components/home/home';
import waimai from 'components/waimai/waimai';
import tuangou from 'components/tuangou/tuangou';
import jiudian from 'components/jiudian/jiudian';
import maiyao from 'components/maiyao/maiyao';
import sellerdetail from 'components/sellerdetail/sellerdetail';

import 'common/stylus/index.styl';

Vue.use(VueRouter);
Vue.use(VueResource);

let app = Vue.extend(App);

let router = new VueRouter({
  linkActiveClass: 'active'
});

router.map({
  '/': {
    component: home
  },
  '/home': {
    component: home
  },
  '/waimai': {
    component: waimai
  },
  '/tuangou': {
    component: tuangou
  },
  '/jiudian': {
    component: jiudian
  },
  '/maiyao': {
    component: maiyao
  },
  '/sellerdetail': {
    component: sellerdetail,
    subRoutes: {
      '/': {
        component: goods
      },
      '/goods': {
        component: goods
      },
      '/ratings': {
        component: ratings
      },
      '/seller': {
        component: seller
      }
    }
  }
});

router.start(app, '#app');

router.go('/home');
