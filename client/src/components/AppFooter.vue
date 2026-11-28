<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <h3>{{ ui.address }}</h3>
        <p>{{ site.legalName }}</p>
        <p v-for="line in site.addressLines" :key="line">{{ line }}</p>
      </div>
      <div>
        <h3>{{ ui.contacts }}</h3>
        <p>
          {{ ui.phone }}
          <a :href="telHref(site.phones[0])">{{ site.phones[0] }}</a>
        </p>
        <p>{{ ui.email }} {{ site.email }}</p>
        <p>{{ ui.web }} {{ site.web }}</p>
      </div>
      <div>
        <ul>
          <li v-for="link in site.footerLinks" :key="link.page">
            <router-link :to="localePath(link.page)">{{ link.label }}</router-link>
          </li>
        </ul>
      </div>
      <div>
        <h3>{{ ui.followUs }}</h3>
        <a :href="site.facebookUrl" class="social-icon" aria-label="Facebook">
          <BrandImage :src="site.assets.facebook" alt="">
            <span>f</span>
          </BrandImage>
        </a>
      </div>
    </div>
    <p class="footer-copy">{{ site.copyright }}</p>
  </footer>
</template>

<script>
import BrandImage from "./BrandImage.vue";

export default {
  name: "AppFooter",
  components: { BrandImage },
};
</script>
