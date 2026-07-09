<template>
  <div class="dashboard-card">
    <div
      v-if="title || meta || unit"
      class="dashboard-card__header"
    >
      <div class="dashboard-card__title-row">
        <slot name="title-prefix" />
        <h3
          v-if="title"
          class="dashboard-card__title"
        >
          {{ title }}
        </h3>
      </div>
      <span
        v-if="meta"
        class="dashboard-card__meta"
      >{{ meta }}</span>
      <span
        v-if="unit"
        class="dashboard-card__unit"
      >{{ unit }}</span>
      <slot name="header-right" />
    </div>
    <slot />
  </div>
</template>

<script setup>
defineProps({
	title: {
		type: String,
		default: '',
	},
	meta: {
		type: String,
		default: '',
	},
	unit: {
		type: String,
		default: '',
	},
})
</script>
