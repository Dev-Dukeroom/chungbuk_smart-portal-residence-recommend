<template>
  <div class="filter-bar__pills">
    <pill-button
      v-for="option in options"
      :key="option.value"
      :active="modelValue === option.value"
      @click="$emit('update:modelValue', option.value)"
    >
      {{ option.label }}
    </pill-button>
  </div>
</template>

<script setup>
import PillButton from '@/components/info/PillButton.vue'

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
