<template>
  <InnerPage :title="standards.h1">
    <ContentBlocks :blocks="standards.intro" />
    <section v-for="item in standards.items" :key="item.id">
      <h2 :id="item.id">{{ item.title }}</h2>
      <p><strong>{{ item.subtitle }}</strong></p>
      <p>{{ item.text }}</p>
    </section>
  </InnerPage>
</template>

<script>
import InnerPage from "../components/InnerPage.vue";
import ContentBlocks from "../components/ContentBlocks.vue";

export default {
  name: "StandardsView",
  components: { InnerPage, ContentBlocks },
};
</script>
