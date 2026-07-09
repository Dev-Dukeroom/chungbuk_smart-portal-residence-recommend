<template>
  <div class="weight-slider">
    <div class="weight-slider__top">
      <div class="weight-slider__name">
        <img
          :src="iconSrc"
          :alt="indicator.label"
          class="weight-slider__icon"
        >
        <span>{{ indicator.label }}</span>
      </div>
      <span
        class="weight-slider__val"
        :style="{ color: indicator.color, backgroundColor: indicator.bg }"
      >{{ modelValue }}</span>
    </div>
    <div class="weight-slider__track-wrap">
      <progress-bar
        :value="modelValue"
        :color="indicator.color"
        variant="slider"
        size="sm"
      />
      <input
        type="range"
        class="weight-slider__range"
        :value="modelValue"
        min="0"
        max="100"
        @input="onInput"
      >
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ProgressBar from '@/components/info/ProgressBar.vue'

const props = defineProps({
	modelValue: {
		type: Number,
		default: 0,
	},
	indicator: {
		type: Object,
		required: true,
	},
})

const emit = defineEmits(['update:modelValue'])

const iconSrc = computed(() => require(`@/assets/img/residence/${props.indicator.icon}`))

function onInput(e) {
	emit('update:modelValue', Number(e.target.value))
}
</script>
