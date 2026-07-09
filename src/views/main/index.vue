<template>
  <div class="residence-page">
    <div class="residence-wrap">
      <filter-bar
        v-model:scope="scope"
        v-model:type="type"
        @reanalyze="onReanalyze"
      />
      <div class="dashboard-grid">
        <weight-panel v-model="weights" />
        <dashboard-panel
          :scope="scope"
          :selected-region="selectedRegion"
          :rankings="rankings"
          :selected-id="selectedId"
          :infra="infra"
          :population="population"
          :population-tab="populationTab"
          :profile="profile"
          :reason-highlight="xaiHighlight"
          :reason-body="xaiBody"
          @select="onSelectRegion"
          @update:population-tab="populationTab = $event"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FilterBar from './components/Filter.vue'
import WeightPanel from './components/WeightPanel.vue'
import DashboardPanel from './components/Dashboard.vue'
import { fetchHeatmap, fetchRegionDetail } from '@/utils/mapApi' // 지도 mock API
import {
	MOCK_RANKINGS,
	MOCK_INFRA,
	MOCK_POPULATION,
	MOCK_PROFILE,
	MOCK_WEIGHTS,
	MOCK_XAI_HIGHLIGHT,
	MOCK_XAI_BODY,
	SELECTED_REGION,
} from '@/utils/define'

const scope = ref('cheongju')
const type = ref('industry')
const weights = ref({ ...MOCK_WEIGHTS })
const selectedId = ref(1)
const selectedRegion = ref(SELECTED_REGION)
const populationTab = ref('registered')
const rankings = ref([...MOCK_RANKINGS])
const infra = ref([...MOCK_INFRA])
const population = ref({ ...MOCK_POPULATION })
const profile = ref([...MOCK_PROFILE])
const xaiHighlight = ref(MOCK_XAI_HIGHLIGHT)
const xaiBody = ref(MOCK_XAI_BODY)

// 재분석 — 히트맵 랭킹 갱신 후 선택 지역 상세 재로드
async function onReanalyze() {
	const result = await fetchHeatmap({
		scope: scope.value,
		type: type.value,
		weights: weights.value,
	})
	rankings.value = result.rankings
	await onSelectRegion(selectedId.value)
}

// 랭킹·지도 공용 — 선택 지역 상세(프로파일·인프라·XAI) 갱신
async function onSelectRegion(id) {
	selectedId.value = id
	const found = rankings.value.find((item) => item.id === id)
	if (found) {
		selectedRegion.value = found.name
	}

	const detail = await fetchRegionDetail({
		id,
		scope: scope.value,
		type: type.value,
		weights: weights.value,
	})
	profile.value = detail.profile
	infra.value = detail.infra
	population.value = detail.population
	xaiHighlight.value = detail.xaiHighlight
	xaiBody.value = detail.xaiBody
}
</script>

<style lang="scss" scoped>
.residence-page {
	background: var(--page-bg);
	min-height: 100vh;
	padding: 28px 0 56px;
}

.residence-wrap {
	max-width: 1400px;
	margin: 0 auto;
	padding: 0 20px;
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.dashboard-grid {
	display: grid;
	grid-template-columns: 300px 1fr;
	gap: 20px;
	align-items: start;
}

@media (max-width: 1440px) {
	.dashboard-grid {
		grid-template-columns: 1fr;
	}
}
</style>
