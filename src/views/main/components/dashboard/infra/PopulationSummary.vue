<template>
  <div class="population-summary">
    <span class="population-summary__label">인구</span>
    <segmented-control
      :model-value="tab"
      :options="tabs"
      @update:model-value="$emit('update:tab', $event)"
    />
    <span class="population-summary__meta">{{ meta }}</span>
    <div class="population-summary__value">
      {{ formattedTotal }}<span>명</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import SegmentedControl from '@/components/info/SegmentedControl.vue'
import { POPULATION_TABS } from '@/utils/define'

const props = defineProps({
	tab: {
		type: String,
		default: 'registered',
	},
	total: {
		type: Number,
		default: 0,
	},
	meta: {
		type: String,
		default: '',
	},
})

defineEmits(['update:tab'])

const tabs = POPULATION_TABS

const formattedTotal = computed(() => props.total.toLocaleString())
</script>
