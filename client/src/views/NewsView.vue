<template>
  <InnerPage :title="news.h1">
    <article v-for="item in news.items" :key="item.slug">
      <h2>{{ item.title }}</h2>
      <p>{{ item.date }}</p>
      <p>{{ item.excerpt }}</p>
      <p>{{ item.body }}</p>
    </article>
  </InnerPage>
</template>

<script>
import InnerPage from "../components/InnerPage.vue";

export default {
  name: "NewsView",
  components: { InnerPage },
};
</script>
