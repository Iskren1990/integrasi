<template>
  <div class="app-shell">
    <AppHeader />
    <main id="content">
      <router-view />
    </main>
    <AppFooter />
    <CallFab />
  </div>
</template>

<script>
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";
import CallFab from "./components/CallFab.vue";

export default {
  name: "App",
  components: { AppHeader, AppFooter, CallFab },
};
</script>
