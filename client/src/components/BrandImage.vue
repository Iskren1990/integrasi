<template>
  <img
    v-if="current"
    :src="current"
    :alt="alt"
    :class="imgClass"
    @error="current = ''"
  />
  <slot v-else />
</template>

<script>
export default {
  name: "BrandImage",
  props: {
    src: { type: String, default: "" },
    alt: { type: String, default: "" },
    imgClass: { type: String, default: "" },
  },
  data() {
    return { current: "" };
  },
  mounted() {
    this.probe();
  },
  methods: {
    async probe() {
      if (!this.src) return;
      try {
        const res = await fetch(this.src, { method: "HEAD" });
        if (res.ok) this.current = this.src;
      } catch {
        this.current = "";
      }
    },
  },
};
</script>
