<template>
  <div class="segmented-control">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="segmented-control__btn"
      :class="{ 'segmented-control__btn--active': modelValue === option.value }"
      @click="$emit('update:modelValue', option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
	modelValue: {
		type: String,
		default: '',
	},
	options: {
		type: Array,
		default: () => [],
	},
})

defineEmits(['update:modelValue'])
</script>

<style lang="scss" scoped>
.segmented-control {
	display: inline-flex;
	padding: 3px;
	background: var(--page-bg);
	border-radius: 7px;
	gap: 0;

	&__btn {
		height: 30px;
		padding: 0 12px;
		border: none;
		border-radius: 7px;
		background: transparent;
		color: var(--label-gray);
		font-size: 12.5px;
		font-weight: 700;
		cursor: pointer;
		white-space: nowrap;

		&--active {
			background: var(--active);
			color: #fff;
			box-shadow: 0 2px 3px rgba(114, 69, 152, 0.3);
		}
	}
}
</style>
