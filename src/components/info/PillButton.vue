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
