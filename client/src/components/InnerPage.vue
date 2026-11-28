<template>
  <article class="page">
    <div class="container">
      <nav v-if="crumbs.length > 1" class="breadcrumb" :aria-label="ui.breadcrumb">
        <ol>
          <li v-for="(crumb, index) in crumbs" :key="crumb.path">
            <router-link
              v-if="index < crumbs.length - 1"
              :to="crumb.path"
            >{{ crumb.name }}</router-link>
            <span v-else aria-current="page">{{ crumb.name }}</span>
          </li>
        </ol>
      </nav>
      <h1>{{ title }}</h1>
      <div class="prose">
        <slot />
      </div>
    </div>
  </article>
</template>

<script>
import { breadcrumbsFor } from "../config/seo";

export default {
  name: "InnerPage",
  props: {
    title: { type: String, required: true },
  },
  computed: {
    crumbs() {
      return breadcrumbsFor(this.$route.path, this.locale);
    },
  },
};
</script>
