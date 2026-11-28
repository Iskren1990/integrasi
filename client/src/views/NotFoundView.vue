<template>
  <InnerPage :title="ui.notFoundTitle">
    <p>{{ ui.notFoundBody }}</p>
    <p><router-link :to="localePath('home')">{{ ui.backHome }}</router-link></p>
  </InnerPage>
</template>

<script>
import InnerPage from "../components/InnerPage.vue";

export default {
  name: "NotFoundView",
  components: { InnerPage },
};
</script>
