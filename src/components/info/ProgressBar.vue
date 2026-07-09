<template>
  <div
    class="progress-bar"
    :class="[
      `progress-bar--${size}`,
      `progress-bar--${variant}`,
      { 'progress-bar--active': active },
    ]"
  >
    <div class="progress-bar__track">
      <div
        class="progress-bar__fill"
        :style="fillStyle"
      />
    </div>
    <span
      v-if="showValue"
      class="progress-bar__value"
    >{{ value }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
	value: {
		type: Number,
		default: 0,
	},
	color: {
		type: String,
		default: 'var(--active)',
	},
	variant: {
		type: String,
		default: 'default',
	},
	size: {
		type: String,
		default: 'sm',
	},
	showValue: {
		type: Boolean,
		default: false,
	},
	active: {
		type: Boolean,
		default: false,
	},
})

const fillStyle = computed(() => {
	if (props.variant === 'ranking') {
		return { width: `${props.value}%` }
	}
	return {
		width: `${props.value}%`,
		backgroundColor: props.color,
	}
})
</script>
