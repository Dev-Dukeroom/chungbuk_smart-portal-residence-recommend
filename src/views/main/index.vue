<template>
  <div class="residence-page">
    <div class="residence-wrap">
      <filter-bar
        v-model:scope="scope"
        v-model:type="type"
        @reanalyze="onReanalyze"
      />
      <dashboard-grid>
        <template #left>
          <weight-panel v-model="weights" />
        </template>
        <template #middle>
          <div class="dashboard-middle">
            <heatmap-card :region="selectedRegion" />
            <infra-status-card
              :infra="infra"
              :population="population"
              :population-tab="populationTab"
              @update:population-tab="populationTab = $event"
            />
          </div>
        </template>
        <template #right>
          <div class="dashboard-right">
            <ranking-card
              :list="rankings"
              :selected-id="selectedId"
              @select="onSelectRegion"
            />
            <profile-card
              :region="selectedRegion"
              :indicators="profile"
              :reason="xaiReason"
            />
          </div>
        </template>
      </dashboard-grid>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FilterBar from './components/filter/FilterBar.vue'
import DashboardGrid from './components/dashboard/DashboardGrid.vue'
import WeightPanel from './components/dashboard/weight/WeightPanel.vue'
import HeatmapCard from './components/dashboard/map/HeatmapCard.vue'
import InfraStatusCard from './components/dashboard/infra/InfraStatusCard.vue'
import RankingCard from './components/dashboard/ranking/RankingCard.vue'
import ProfileCard from './components/dashboard/profile/ProfileCard.vue'
import {
	MOCK_RANKINGS,
	MOCK_INFRA,
	MOCK_POPULATION,
	MOCK_PROFILE,
	MOCK_WEIGHTS,
	MOCK_XAI_REASON,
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
const xaiReason = ref(MOCK_XAI_REASON)

function onReanalyze() {
	// mock: no-op until API connected
}

function onSelectRegion(id) {
	selectedId.value = id
	const found = rankings.value.find((item) => item.id === id)
	if (found) {
		selectedRegion.value = found.name
	}
}
</script>
