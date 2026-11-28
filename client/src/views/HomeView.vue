<template>
  <div>
    <h1 class="visually-hidden">{{ site.home.title }}</h1>
    <section class="hero">
      <div class="hero-stage">
        <img
          :src="site.assets.hero"
          alt=""
          class="hero-art"
          width="1024"
          height="791"
          fetchpriority="high"
          decoding="async"
        />
      </div>
      <div class="hero-actions">
        <router-link class="cta" :to="localePath('contact')">{{ site.home.quoteButton }}</router-link>
      </div>
    </section>
    <section class="container about-band">
      <h2>{{ site.home.aboutTitle }}</h2>
      <div class="about-copy">
        <p>{{ site.home.aboutText }}</p>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "HomeView",
};
</script>
