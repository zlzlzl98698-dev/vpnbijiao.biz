<script setup lang="ts">
defineProps<{
  title?: string;
  items: { title: string; href: string; desc?: string; tag?: string }[];
}>();
</script>

<template>
  <section class="vb-related">
    <h3>{{ title || '延伸阅读与决策入口' }}</h3>
    <div class="vb-related-grid">
      <a v-for="item in items" :key="item.href" :href="item.href" class="vb-related-card">
        <div class="vb-related-top">
          <span v-if="item.tag" class="vb-related-tag">{{ item.tag }}</span>
          <strong>{{ item.title }}</strong>
        </div>
        <p v-if="item.desc">{{ item.desc }}</p>
      </a>
    </div>
  </section>
</template>

<style scoped>
.vb-related {
  margin-top: 28px;
  padding-top: 18px;
  border-top: 1px solid #e4e7ec;
}
.vb-related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 12px;
  margin-top: 12px;
}
.vb-related-card {
  display: block;
  border: 1px solid #e4e7ec;
  background: #ffffff;
  border-radius: 10px;
  padding: 14px;
  text-decoration: none !important;
  color: #182230 !important;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.vb-related-card:hover {
  border-color: #175cd3;
  box-shadow: 0 2px 10px rgba(23, 92, 211, 0.08);
}
.vb-related-top {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.vb-related-tag {
  font-size: 11.5px;
  font-weight: 600;
  color: #087e8b;
}
.vb-related-card p {
  margin: 6px 0 0;
  font-size: 13px;
  color: #667085;
  line-height: 1.5;
}
</style>
