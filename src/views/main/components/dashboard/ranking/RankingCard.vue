<template>
  <dashboard-card>
    <div class="dashboard-card__header">
      <div class="dashboard-card__title-row">
        <ai-badge />
        <h3 class="dashboard-card__title">
          지역 적합도 랭킹
        </h3>
      </div>
    </div>
    <div class="ranking-list">
      <ranking-item
        v-for="item in list"
        :key="item.id"
        :item="item"
        :active="selectedId === item.id"
        @select="$emit('select', $event)"
      />
    </div>
  </dashboard-card>
</template>

<script setup>
import DashboardCard from '../../layout/DashboardCard.vue'
import AiBadge from '@/components/info/AiBadge.vue'
import RankingItem from './RankingItem.vue'

defineProps({
	list: {
		type: Array,
		default: () => [],
	},
	selectedId: {
		type: Number,
		default: 1,
	},
})

defineEmits(['select'])
</script>
