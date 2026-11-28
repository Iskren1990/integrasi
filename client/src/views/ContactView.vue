<template>
  <article class="page">
    <div class="container">
      <nav class="breadcrumb" :aria-label="ui.breadcrumb">
        <ol>
          <li>
            <router-link :to="localePath('home')">{{ ui.homeCrumb }}</router-link>
          </li>
          <li>
            <span aria-current="page">{{ site.contact.h1 }}</span>
          </li>
        </ol>
      </nav>
      <h1>{{ site.contact.h1 }}</h1>
      <div class="contact-grid">
        <form @submit.prevent="onSubmit">
          <div class="field">
            <label for="name">{{ site.contact.form.name }} *</label>
            <input id="name" v-model="form.name" :placeholder="site.contact.form.name" required />
          </div>
          <div class="field">
            <label for="email">{{ site.contact.form.email }} *</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              :placeholder="site.contact.form.email"
              required
            />
          </div>
          <div class="field">
            <label for="message">{{ site.contact.form.message }} *</label>
            <textarea
              id="message"
              v-model="form.message"
              :placeholder="site.contact.form.message"
              required
            />
          </div>
          <button class="cta" type="submit" :disabled="sending">
            {{ site.contact.form.submit }}
          </button>
          <p v-if="status" class="form-status">{{ status }}</p>
        </form>
        <aside class="contact-aside">
          <div class="icon-block">
            <BrandImage :src="site.assets.phone" alt="">
              <p>☎</p>
            </BrandImage>
            <p><strong>{{ site.contact.phonesLabel }}</strong></p>
            <p v-for="phone in site.phones" :key="phone">
              <a :href="telHref(phone)">{{ phone }}</a>
            </p>
          </div>
          <div class="icon-block">
            <BrandImage :src="site.assets.email" alt="">
              <p>✉</p>
            </BrandImage>
            <p>
              <strong>{{ site.contact.emailLabel }}</strong>
              {{ site.email }}
            </p>
          </div>
          <div class="icon-block">
            <p><strong>{{ site.contact.addressLabel }}</strong></p>
            <p v-for="line in site.addressLines" :key="line">{{ line }}</p>
          </div>
        </aside>
      </div>
      <section v-if="mapsEmbedSrc" class="contact-map" :aria-label="site.contact.mapHeading">
        <h2>{{ site.contact.mapHeading }}</h2>
        <iframe
          :src="mapsEmbedSrc"
          :title="site.contact.mapTitle"
          width="780"
          height="380"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        />
        <p class="contact-map-caption">
          <a :href="mapsSearchUrl" rel="noopener noreferrer" target="_blank">{{
            site.contact.openMaps
          }}</a>
        </p>
      </section>
    </div>
  </article>
</template>

<script>
import { sendContact } from "../services/contact";
import BrandImage from "../components/BrandImage.vue";

export default {
  name: "ContactView",
  components: { BrandImage },
  data() {
    return {
      sending: false,
      status: "",
      form: { name: "", email: "", message: "" },
    };
  },
  methods: {
    async onSubmit() {
      this.sending = true;
      this.status = "";
      try {
        await sendContact(this.form);
        this.status = this.site.contact.form.success;
        this.form = { name: "", email: "", message: "" };
      } catch (err) {
        this.status = err.message || this.site.contact.form.error;
      } finally {
        this.sending = false;
      }
    },
  },
};
</script>
