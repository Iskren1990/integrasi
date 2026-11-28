<template>
  <header class="site-header">
    <a class="skip-link" href="#content">{{ ui.skipToContent }}</a>
    <div class="header-inner">
      <router-link :to="localePath('home')" class="logo-link" :aria-label="site.companyName">
        <span class="logo-word" aria-hidden="true">
          <span>I</span><img src="/integrasi-mark-sm.svg?v=sm" alt="" class="logo-n" width="57" height="54" /><span>TEGRASI</span>
        </span>
      </router-link>
      <button
        class="nav-toggle"
        type="button"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-label="ui.toggleNav"
        @click="open = !open"
      >
        <span></span>
      </button>
      <div class="nav-backdrop" :class="{ 'is-open': open }" @click="open = false"></div>
      <nav
        class="site-nav"
        :class="{ 'is-open': open, 'dropdowns-closed': hideDropdowns }"
        :aria-label="ui.mainMenu"
        @mouseleave="hideDropdowns = false"
      >
        <ul class="nav-list">
          <li
            v-for="item in site.nav"
            :key="item.page"
            :class="{ 'has-children': item.children, 'is-current': isItemActive(item) }"
            @mouseleave="hideDropdowns = false"
          >
            <router-link
              :to="localePath(item.page)"
              active-class=""
              exact-active-class=""
              :class="{ 'is-current': isItemActive(item) }"
              @click="closeMenus"
            >
              {{ item.label }}
            </router-link>
            <ul v-if="item.children" class="dropdown">
              <li v-for="child in item.children" :key="child.page">
                <router-link
                  :to="localePath(child.page)"
                  active-class=""
                  exact-active-class=""
                  :class="{ 'is-current': pageKey === child.page }"
                  @click="closeMenus"
                >
                  {{ child.label }}
                </router-link>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
      <ul class="lang-switch" :aria-label="ui.language">
        <li v-for="loc in locales" :key="loc.code">
          <router-link
            :to="switchLocalePath(loc.code)"
            :class="{ 'is-active': locale === loc.code }"
            :hreflang="loc.html"
            :lang="loc.html"
            :aria-current="locale === loc.code ? 'true' : undefined"
          >{{ loc.short }}</router-link>
        </li>
      </ul>
    </div>
  </header>
</template>

<script>
export default {
  name: "AppHeader",
  data() {
    return { open: false, hideDropdowns: false };
  },
  computed: {
    pageKey() {
      return (this.$route.meta && this.$route.meta.pageKey) || "";
    },
  },
  watch: {
    open(value) {
      document.documentElement.classList.toggle("nav-open", value);
    },
    $route() {
      this.closeMenus();
    },
  },
  beforeUnmount() {
    document.documentElement.classList.remove("nav-open");
  },
  methods: {
    closeMenus() {
      this.open = false;
      this.hideDropdowns = true;
      const active = document.activeElement;
      if (active && typeof active.blur === "function") {
        active.blur();
      }
    },
    isItemActive(item) {
      if (item.page === this.pageKey) return true;
      return (item.children || []).some((child) => child.page === this.pageKey);
    },
  },
};
</script>
