<template>
  <InnerPage v-if="page" :title="page.h1">
    <ContentBlocks :blocks="page.blocks" />
  </InnerPage>
</template>

<script>
import InnerPage from "../components/InnerPage.vue";
import ContentBlocks from "../components/ContentBlocks.vue";

export default {
  name: "ContentView",
  components: { InnerPage, ContentBlocks },
  props: {
    pageKey: { type: String, required: true },
  },
  computed: {
    page() {
      return this.pages[this.pageKey];
    },
  },
};
</script>
