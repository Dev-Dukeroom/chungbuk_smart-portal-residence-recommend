<template>
  <button
    type="button"
    class="pill-button"
    :class="{ 'pill-button--active': active }"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
defineProps({
	active: {
		type: Boolean,
		default: false,
	},
})

defineEmits(['click'])
</script>

<style lang="scss" scoped>
.pill-button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	height: 38px;
	padding: 0 16px;
	border-radius: 999px;
	border: 1px solid var(--border-light);
	background: var(--card-bg);
	color: var(--pill-text);
	font-size: 13.5px;
	font-weight: 500;
	letter-spacing: -0.3375px;
	cursor: pointer;
	white-space: nowrap;
	transition: all 0.15s;

	&--active {
		background: var(--active);
		border-color: var(--active);
		color: #fff;
		font-weight: 600;
	}
}
</style>
