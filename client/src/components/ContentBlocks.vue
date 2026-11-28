<template>
  <div>
    <template v-for="(block, index) in blocks" :key="index">
      <h2 v-if="block.type === 'h2'">{{ block.text }}</h2>
      <p v-else-if="block.type === 'p'">{{ block.text }}</p>
      <ul v-else-if="block.type === 'ul'">
        <li v-for="item in block.items" :key="item">{{ item }}</li>
      </ul>
      <ol v-else-if="block.type === 'ol'">
        <li v-for="item in block.items" :key="item">{{ item }}</li>
      </ol>
    </template>
  </div>
</template>

<script>
export default {
  name: "ContentBlocks",
  props: {
    blocks: { type: Array, default: () => [] },
  },
};
</script>
