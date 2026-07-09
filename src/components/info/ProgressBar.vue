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

<style lang="scss" scoped>
.progress-bar {
	display: flex;
	align-items: center;
	gap: 10px;
	width: 100%;

	&__track {
		flex: 1;
		background: var(--border-light);
		border-radius: 99px;
		overflow: hidden;
		position: relative;
	}

	&__fill {
		height: 100%;
		border-radius: 99px;
		transition: width 0.2s ease;
	}

	&__value {
		font-size: var(--s13);
		font-weight: 700;
		color: var(--font_main);
		min-width: 30px;
		text-align: right;
		flex-shrink: 0;
	}

	&--sm .progress-bar__track {
		height: 6px;
	}

	&--md .progress-bar__track {
		height: 8px;
	}

	&--ranking {
		.progress-bar__fill {
			background: var(--active);
		}
	}

	&--profile {
		flex: 1;

		.progress-bar__track {
			background: var(--border-row);
		}
	}

	&--slider {
		pointer-events: none;
	}
}
</style>
