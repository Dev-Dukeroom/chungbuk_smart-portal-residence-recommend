<template>
  <dashboard-card
    title="정주환경 히트맵 · GIS"
    :meta="region"
  >
    <div class="heatmap-card__map">
      <div class="heatmap-card__placeholder">
        지도 영역 (Kakao Maps 연동 예정)
      </div>
    </div>
    <heatmap-legend />
  </dashboard-card>
</template>

<script setup>
import DashboardCard from '../../layout/DashboardCard.vue'
import HeatmapLegend from './HeatmapLegend.vue'

defineProps({
	region: {
		type: String,
		default: '',
	},
})
</script>
