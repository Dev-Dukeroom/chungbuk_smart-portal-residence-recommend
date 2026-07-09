<template>
  <dashboard-card
    title="지표 프로파일"
    :meta="region"
  >
    <profile-bar-row
      v-for="item in rows"
      :key="item.key"
      :label="item.label"
      :value="item.value"
      :color="item.color"
    />
    <xai-reason-box :text="reason" />
  </dashboard-card>
</template>

<script setup>
import { computed } from 'vue'
import DashboardCard from '../../layout/DashboardCard.vue'
import ProfileBarRow from './ProfileBarRow.vue'
import XaiReasonBox from './XaiReasonBox.vue'
import { getIndicator } from '@/utils/indicators'

const props = defineProps({
	region: {
		type: String,
		default: '',
	},
	indicators: {
		type: Array,
		default: () => [],
	},
	reason: {
		type: String,
		default: '',
	},
})

const rows = computed(() => {
	return props.indicators.map((item) => {
		const meta = getIndicator(item.key)
		return {
			key: item.key,
			label: meta ? meta.label : item.key,
			value: item.value,
			color: meta ? meta.color : 'var(--active)',
		}
	})
})
</script>
