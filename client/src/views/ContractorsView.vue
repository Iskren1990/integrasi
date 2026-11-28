<template>
  <InnerPage :title="site.contractorIntro.h1">
    <p>{{ site.contractorIntro.lead }}</p>
    <ul>
      <li v-for="point in site.contractorIntro.points" :key="point">{{ point }}</li>
    </ul>
    <p>{{ site.contractorIntro.closing }}</p>
    <h2>{{ ui.categories }}</h2>
    <ul class="category-list">
      <li v-for="cat in site.contractorCategories" :key="cat.slug">
        <router-link :to="localePath('contractor-category', { slug: cat.slug })">
          {{ cat.label }}
        </router-link>
      </li>
    </ul>
  </InnerPage>
</template>

<script>
import InnerPage from "../components/InnerPage.vue";

export default {
  name: "ContractorsView",
  components: { InnerPage },
};
</script>
