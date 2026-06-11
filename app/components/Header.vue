<template>
  <header class="fixed top-0 z-50 w-full bg-bg-header">
    <div class="navbar container mx-auto px-4 h-16">
      <div class="navbar-start">
        <div class="dropdown">
          <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabindex="-1"
            class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li v-for="nav in navItems" :key="nav.path"><nuxt-link :to="nav.path">{{ nav.name }}</nuxt-link></li>
          </ul>
        </div>
        <nuxt-link class="text-xl" to="/">
          <img src="./../assets/images/logo.png" class="w-10 h-auto" alt="">
        </nuxt-link>
      </div>
      <div class="navbar-center hidden lg:flex">
        <div role="tablist" class="tabs">
          <nuxt-link v-for="nav in navItems" :key="nav.path" role="tab" class="tab" :to="nav.path">{{ nav.name }}</nuxt-link>
        </div>
      </div>
      <div class="navbar-end">
        <theme-toggle />
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
// 定义导航菜单项
const navItems = [
  {
    path: '/',
    name: '首页'
  },
  {
    path: '/blog',
    name: '博客'
  },
  {
    path: '/projects',
    name: '项目'
  },
  {
    path: '/about',
    name: '关于我'
  },
  {
    path: '/tools',
    name: '工具箱'
  },
];
</script>