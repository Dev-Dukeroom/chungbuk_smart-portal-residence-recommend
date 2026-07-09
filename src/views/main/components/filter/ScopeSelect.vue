<template>
  <div class="scope-select">
    <select
      class="scope-select__native"
      :value="modelValue"
      @change="onChange"
    >
      <option
        v-for="opt in options"
        :key="opt.value"
        :value="opt.value"
      >
        {{ opt.label }}
      </option>
    </select>
    <svg
      class="scope-select__arrow"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 5L7 9L11 5"
        stroke="#7a8194"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </svg>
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

const emit = defineEmits(['update:modelValue'])

function onChange(e) {
	emit('update:modelValue', e.target.value)
}
</script>

<style lang="scss" scoped>
.scope-select {
	position: relative;

	&__native {
		appearance: none;
		width: 100%;
		height: 40px;
		padding: 0 36px 0 15px;
		background: var(--card-bg);
		border: 1px solid var(--label-gray);
		border-radius: 10px;
		font-size: var(--s14);
		color: var(--font_main);
		font-family: inherit;
		cursor: pointer;
		min-width: 106px;
	}

	&__arrow {
		position: absolute;
		right: 12px;
		top: 50%;
		transform: translateY(-50%);
		width: 14px;
		height: 14px;
		pointer-events: none;
	}
}
</style>
