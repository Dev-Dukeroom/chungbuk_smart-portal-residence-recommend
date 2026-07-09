<template>
  <div class="showcase-page">
    <header class="showcase-page__header">
      <h1>Component Showcase</h1>
      <p>정주 환경 추천 — dev 전용 컴포넌트 미리보기</p>
      <router-link to="/">
        ← 메인으로
      </router-link>
    </header>

    <div class="showcase-page__content">
      <!-- Info (공통 atom) -->
      <section class="showcase-section">
        <h2 class="showcase-section__title">
          Info — 공통 atom
        </h2>

        <div class="showcase-block">
          <h3>PillButton</h3>
          <div class="showcase-row">
            <pill-button>비활성</pill-button>
            <pill-button active>
              활성
            </pill-button>
          </div>
        </div>

        <div class="showcase-block">
          <h3>SegmentedControl</h3>
          <segmented-control
            v-model="populationTab"
            :options="populationTabs"
          />
        </div>

        <div class="showcase-block">
          <h3>AiBadge</h3>
          <ai-badge />
        </div>

        <div class="showcase-block">
          <h3>ProgressBar — slider</h3>
          <progress-bar
            :value="55"
            color="var(--indicator-population)"
            variant="slider"
            size="sm"
          />
        </div>

        <div class="showcase-block">
          <h3>ProgressBar — ranking</h3>
          <progress-bar
            :value="69"
            variant="ranking"
            size="sm"
            active
          />
        </div>

        <div class="showcase-block">
          <h3>ProgressBar — profile</h3>
          <profile-bar-row
            label="인구"
            :value="70"
            color="var(--indicator-population)"
          />
        </div>
      </section>

      <!-- Filter -->
      <section class="showcase-section">
        <h2 class="showcase-section__title">
          Filter
        </h2>

        <div class="showcase-block">
          <h3>ScopeSelect</h3>
          <scope-select
            v-model="scope"
            :options="scopeOptions"
          />
        </div>

        <div class="showcase-block">
          <h3>TypePillGroup</h3>
          <type-pill-group
            v-model="type"
            :options="typeOptions"
          />
        </div>

        <div class="showcase-block">
          <h3>ReanalyzeButton</h3>
          <reanalyze-button />
        </div>

        <div class="showcase-block">
          <h3>FilterBar</h3>
          <filter-bar
            v-model:scope="scope"
            v-model:type="type"
          />
        </div>
      </section>

      <!-- Layout -->
      <section class="showcase-section">
        <h2 class="showcase-section__title">
          Layout
        </h2>

        <div class="showcase-block">
          <h3>DashboardCard</h3>
          <dashboard-card
            title="카드 제목"
            meta="청주시 흥덕구 오송읍"
            unit="단위 : 개"
          >
            <p>카드 body slot 내용</p>
          </dashboard-card>
        </div>
      </section>

      <!-- Dashboard -->
      <section class="showcase-section">
        <h2 class="showcase-section__title">
          Dashboard
        </h2>

        <div class="showcase-block">
          <h3>WeightPanel</h3>
          <weight-panel v-model="weights" />
        </div>

        <div class="showcase-block">
          <h3>HeatmapCard</h3>
          <heatmap-card :region="selectedRegion" />
        </div>

        <div class="showcase-block">
          <h3>InfraStatusCard</h3>
          <infra-status-card
            :infra="infra"
            :population="population"
            :population-tab="populationTab"
            @update:population-tab="populationTab = $event"
          />
        </div>

        <div class="showcase-block">
          <h3>RankingCard</h3>
          <ranking-card
            :list="rankings"
            :selected-id="selectedId"
            @select="selectedId = $event"
          />
        </div>

        <div class="showcase-block">
          <h3>ProfileCard</h3>
          <profile-card
            :region="selectedRegion"
            :indicators="profile"
            :reason="xaiReason"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import PillButton from '@/components/info/PillButton.vue'
import SegmentedControl from '@/components/info/SegmentedControl.vue'
import AiBadge from '@/components/info/AiBadge.vue'
import ProgressBar from '@/components/info/ProgressBar.vue'
import ScopeSelect from '@/views/main/components/filter/ScopeSelect.vue'
import TypePillGroup from '@/views/main/components/filter/TypePillGroup.vue'
import ReanalyzeButton from '@/views/main/components/filter/ReanalyzeButton.vue'
import FilterBar from '@/views/main/components/filter/FilterBar.vue'
import DashboardCard from '@/views/main/components/layout/DashboardCard.vue'
import WeightPanel from '@/views/main/components/dashboard/weight/WeightPanel.vue'
import HeatmapCard from '@/views/main/components/dashboard/map/HeatmapCard.vue'
import InfraStatusCard from '@/views/main/components/dashboard/infra/InfraStatusCard.vue'
import RankingCard from '@/views/main/components/dashboard/ranking/RankingCard.vue'
import ProfileCard from '@/views/main/components/dashboard/profile/ProfileCard.vue'
import ProfileBarRow from '@/views/main/components/dashboard/profile/ProfileBarRow.vue'
import {
	SCOPE_OPTIONS,
	TYPE_OPTIONS,
	POPULATION_TABS,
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

const scopeOptions = SCOPE_OPTIONS
const typeOptions = TYPE_OPTIONS
const populationTabs = POPULATION_TABS
</script>

<style lang="scss" scoped>
.showcase-page {
	min-height: 100vh;
	background: var(--page-bg);
	padding: 32px 20px 56px;

	&__header {
		max-width: 1400px;
		margin: 0 auto 32px;

		h1 {
			font-size: var(--s28);
			font-weight: 800;
			color: var(--font_main);
			margin-bottom: 8px;
		}

		p {
			color: var(--label-gray);
			margin-bottom: 12px;
		}

		a {
			color: var(--active);
			font-weight: 600;
			text-decoration: none;

			&:hover {
				text-decoration: underline;
			}
		}
	}

	&__content {
		max-width: 1400px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 40px;
	}
}

.showcase-section {
	&__title {
		font-size: var(--s22);
		font-weight: 800;
		color: var(--active);
		margin-bottom: 20px;
		padding-bottom: 8px;
		border-bottom: 2px solid var(--active_sub);
	}
}

.showcase-block {
	margin-bottom: 24px;

	h3 {
		font-size: var(--s14);
		font-weight: 700;
		color: var(--label-gray);
		margin-bottom: 12px;
	}
}

.showcase-row {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	align-items: center;
}
</style>
