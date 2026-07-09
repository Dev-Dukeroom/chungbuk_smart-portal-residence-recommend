<template>
  <div class="profile-bar-row">
    <span class="profile-bar-row__label">{{ label }}</span>
    <progress-bar
      :value="value"
      :color="color"
      variant="profile"
      size="md"
      show-value
    />
  </div>
</template>

<script setup>
import ProgressBar from '@/components/info/ProgressBar.vue'

defineProps({
	label: {
		type: String,
		default: '',
	},
	value: {
		type: Number,
		default: 0,
	},
	color: {
		type: String,
		default: 'var(--active)',
	},
})
</script>
