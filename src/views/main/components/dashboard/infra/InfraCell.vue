<template>
  <div class="infra-cell">
    <div class="infra-cell__chip">
      <img
        :src="iconSrc"
        :alt="label"
        class="infra-cell__icon"
      >
    </div>
    <div class="infra-cell__num">
      {{ count }}
    </div>
    <div class="infra-cell__lbl">
      {{ label }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
	icon: {
		type: String,
		default: '',
	},
	label: {
		type: String,
		default: '',
	},
	count: {
		type: Number,
		default: 0,
	},
})

const iconSrc = computed(() => require(`@/assets/img/residence/${props.icon}`))
</script>
