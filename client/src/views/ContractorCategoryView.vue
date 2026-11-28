<template>
  <NotFoundView v-if="!category" />
  <InnerPage v-else :title="category.label">
    <p>{{ ui.emptyCategory }}</p>
    <p>
      <router-link :to="localePath('contractors')">{{ ui.backToContractors }}</router-link>
    </p>
  </InnerPage>
</template>

<script>
import InnerPage from "../components/InnerPage.vue";
import NotFoundView from "./NotFoundView.vue";

export default {
  name: "ContractorCategoryView",
  components: { InnerPage, NotFoundView },
  computed: {
    category() {
      return this.site.contractorCategories.find(
        (item) => item.slug === this.$route.params.slug
      );
    },
  },
};
</script>
