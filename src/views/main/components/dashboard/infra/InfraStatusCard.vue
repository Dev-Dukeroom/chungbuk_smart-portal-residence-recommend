<template>
  <dashboard-card
    title="인프라 현황"
    unit="단위 : 개"
  >
    <div class="infra-grid">
      <infra-cell
        v-for="item in cells"
        :key="item.key"
        :icon="item.icon"
        :label="item.label"
        :count="item.count"
      />
    </div>
    <population-summary
      :tab="populationTab"
      :total="populationTotal"
      :meta="populationMeta"
      @update:tab="$emit('update:populationTab', $event)"
    />
  </dashboard-card>
</template>

<script setup>
import { computed } from 'vue'
import DashboardCard from '../../layout/DashboardCard.vue'
import InfraCell from './InfraCell.vue'
import PopulationSummary from './PopulationSummary.vue'
import { INFRA_TYPES } from '@/utils/define'

const props = defineProps({
	infra: {
		type: Array,
		default: () => [],
	},
	population: {
		type: Object,
		default: () => ({}),
	},
	populationTab: {
		type: String,
		default: 'registered',
	},
})

defineEmits(['update:populationTab'])

const cells = computed(() => {
	return INFRA_TYPES.map((type) => {
		const found = props.infra.find((item) => item.key === type.key)
		return {
			...type,
			count: found ? found.count : 0,
		}
	})
})

const populationTotal = computed(() => {
	return props.population[props.populationTab]?.total || 0
})

const populationMeta = computed(() => {
	return props.population[props.populationTab]?.meta || ''
})
</script>
