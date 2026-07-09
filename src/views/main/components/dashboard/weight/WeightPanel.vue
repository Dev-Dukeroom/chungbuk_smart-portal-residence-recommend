<template>
  <dashboard-card
    class="weight-panel"
    title="지표 가중치"
  >
    <template #header-right>
      <span class="weight-panel__scale">0 ~ 100</span>
    </template>
    <div class="weight-panel__sliders">
      <weight-slider
        v-for="indicator in indicators"
        :key="indicator.key"
        :indicator="indicator"
        :model-value="modelValue[indicator.key]"
        @update:model-value="updateWeight(indicator.key, $event)"
      />
    </div>
    <p class="weight-panel__foot">
      가중치 조절 시 우측 <strong>지역 적합도 랭킹</strong>이 실시간으로 재계산됩니다.
    </p>
  </dashboard-card>
</template>

<script setup>
import DashboardCard from '../../layout/DashboardCard.vue'
import WeightSlider from './WeightSlider.vue'
import { INDICATORS } from '@/utils/indicators'

const props = defineProps({
	modelValue: {
		type: Object,
		default: () => ({}),
	},
})

const emit = defineEmits(['update:modelValue'])

const indicators = INDICATORS

function updateWeight(key, value) {
	emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>
