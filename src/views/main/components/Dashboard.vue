<template>
  <div class="dashboard-panel">
    <div class="dashboard-middle">
      <!-- Heatmap -->
      <div class="dashboard-card">
        <div class="dashboard-card__header">
          <div class="dashboard-card__title-row">
            <h3 class="dashboard-card__title">
              정주환경 히트맵 · GIS
            </h3>
          </div>
          <span class="dashboard-card__meta">{{ selectedRegion }}</span>
        </div>
        <div class="heatmap-card__map">
          <!-- 카카오맵 히트맵 -->
          <heatmap-map
            :rankings="rankings"
            :selected-id="selectedId"
            :scope="scope"
            @select="$emit('select', $event)"
          />
          <div class="heatmap-card__legend">
            <div class="heatmap-card__legend-top">
              <span>정주환경 종합점수</span>
              <span>단위 : 점</span>
            </div>
            <div class="heatmap-card__legend-bar" />
            <div class="heatmap-card__legend-scale">
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Infra -->
      <div class="dashboard-card">
        <div class="dashboard-card__header">
          <div class="dashboard-card__title-row">
            <h3 class="dashboard-card__title">
              인프라 현황
            </h3>
          </div>
          <span class="dashboard-card__unit">단위 : 개</span>
        </div>
        <div class="infra-grid">
          <div
            v-for="item in infraCells"
            :key="item.key"
            class="infra-cell"
          >
            <div
              class="infra-cell__chip"
              :style="{ backgroundColor: item.chipBg }"
            >
              <img
                :src="getIconSrc(item.icon)"
                :alt="item.label"
                class="infra-cell__icon"
              >
            </div>
            <div class="infra-cell__num">
              {{ item.count }}
            </div>
            <div class="infra-cell__lbl">
              {{ item.label }}
            </div>
          </div>
        </div>
        <div class="population-summary">
          <span class="population-summary__label">인구</span>
          <segmented-control
            :model-value="populationTab"
            :options="populationTabs"
            @update:model-value="$emit('update:populationTab', $event)"
          />
          <span class="population-summary__meta">{{ populationMeta }}</span>
          <div class="population-summary__value">
            {{ formattedPopulation }}<span>명</span>
          </div>
        </div>
      </div>
    </div>

    <div class="dashboard-right">
      <!-- Ranking -->
      <div class="dashboard-card">
        <div class="dashboard-card__header">
          <div class="dashboard-card__title-row">
            <ai-badge />
            <h3 class="dashboard-card__title">
              지역 적합도 랭킹
            </h3>
          </div>
        </div>
        <div class="ranking-list">
          <div
            v-for="item in rankings"
            :key="item.id"
            class="ranking-item"
            :class="{ 'ranking-item--active': selectedId === item.id }"
            @click="$emit('select', item.id)"
          >
            <div class="ranking-item__no">
              {{ item.rank }}
            </div>
            <div class="ranking-item__mid">
              <div class="ranking-item__name">
                {{ item.name }}
              </div>
              <progress-bar
                :value="item.score"
                variant="ranking"
                size="sm"
                :active="selectedId === item.id"
              />
            </div>
            <div class="ranking-item__score">
              {{ item.score }}
            </div>
          </div>
        </div>
      </div>

      <!-- Profile -->
      <div class="dashboard-card">
        <div class="dashboard-card__header">
          <div class="dashboard-card__title-row">
            <h3 class="dashboard-card__title">
              지표 프로파일
            </h3>
          </div>
          <span class="dashboard-card__meta">{{ selectedRegion }}</span>
        </div>
        <div class="profile-bar-list">
          <div
            v-for="row in profileRows"
            :key="row.key"
            class="profile-bar-row"
          >
            <span class="profile-bar-row__label">{{ row.label }}</span>
            <progress-bar
              :value="row.value"
              :color="row.color"
              variant="profile"
              size="md"
              show-value
            />
          </div>
        </div>
        <div class="xai-reason">
          <div class="xai-reason__title">
            <img
              :src="xaiIconSrc"
              alt=""
              class="xai-reason__icon"
            >
            XAI 선정 이유
          </div>
          <p class="xai-reason__text">
            <strong>{{ reasonHighlight }}</strong>{{ reasonBody }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import SegmentedControl from '@/components/info/SegmentedControl.vue'
import AiBadge from '@/components/info/AiBadge.vue'
import ProgressBar from '@/components/info/ProgressBar.vue'
import HeatmapMap from '@/components/map/HeatmapMap.vue'
import { INFRA_TYPES, POPULATION_TABS } from '@/utils/define'
import { getIndicator } from '@/utils/indicators'

const props = defineProps({
	scope: { // 필터 범위 → 지도 중심 연동
		type: String,
		default: 'cheongju',
	},
	selectedRegion: {
		type: String,
		default: '',
	},
	rankings: {
		type: Array,
		default: () => [],
	},
	selectedId: {
		type: Number,
		default: 1,
	},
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
	profile: {
		type: Array,
		default: () => [],
	},
	reasonHighlight: {
		type: String,
		default: '',
	},
	reasonBody: {
		type: String,
		default: '',
	},
})

defineEmits(['select', 'update:populationTab'])

const populationTabs = POPULATION_TABS

const infraCells = computed(() => {
	return INFRA_TYPES.map((type) => {
		const found = props.infra.find((item) => item.key === type.key)
		return {
			...type,
			count: found ? found.count : 0,
		}
	})
})

const populationMeta = computed(() => {
	return props.population[props.populationTab]?.meta || ''
})

const formattedPopulation = computed(() => {
	const total = props.population[props.populationTab]?.total || 0
	return total.toLocaleString()
})

const profileRows = computed(() => {
	return props.profile.map((item) => {
		const meta = getIndicator(item.key)
		return {
			key: item.key,
			label: meta ? meta.label : item.key,
			value: item.value,
			color: meta ? meta.color : 'var(--active)',
		}
	})
})

function getIconSrc(icon) {
	return require(`@/assets/img/residence/${icon}`)
}

const xaiIconSrc = require('@/assets/img/residence/icn_xai.svg')
</script>

<style lang="scss" scoped>
.dashboard-panel {
	display: grid;
	grid-template-columns: 720px 340px;
	gap: 20px;
	align-items: start;
}

.dashboard-middle,
.dashboard-right {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.dashboard-card {
	background: var(--card-bg);
	border-radius: var(--card-radius);
	padding: 24px;
	overflow: hidden;

	&__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 16px;
		min-height: 23px;
		gap: 12px;
	}

	&__title {
		margin: 0;
		font-size: var(--s16);
		font-weight: 700;
		line-height: 22.48px;
		color: var(--font_main);
		letter-spacing: -0.4px;
	}

	&__meta {
		font-size: var(--s12);
		font-weight: 600;
		color: var(--active);
		white-space: nowrap;
		line-height: 17.4px; 
	}

	&__unit {
		font-size: var(--s12);
		font-weight: 600;
		color: var(--meta-gray);
		white-space: nowrap;
		line-height: 17.4px; 
		letter-spacing: -0.3px;
	}

	&__title-row {
		display: flex;
		align-items: center;
		gap: 8px;
		line-height: 0;
	}
}

.heatmap-card {
	&__map {
		height: 420px;
		background: linear-gradient(135deg, #e8f4f8 0%, #d4e8d4 50%, #f0e8d4 100%);
		border: 1px solid var(--border-light);
		border-radius: 14px;
		position: relative;
		overflow: hidden;
	}

	&__placeholder {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--label-gray);
		font-size: var(--s14);
	}

	&__legend {
		position: absolute;
		bottom: 14px;
		left: 14px;
		right: 14px;
		z-index: 2;
		padding: 12px 15px;
		background: rgba(255, 255, 255, 0.92);
		backdrop-filter: blur(3px);
		border: 1px solid var(--border-light);
		border-radius: 11px;
		box-shadow: 0 4px 14px rgba(51, 30, 69, 0.12);
	}

	&__legend-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 5px;
		font-size: 11.5px;
		font-weight: 700;
		color: var(--pill-text);

		span:last-child {
			color: var(--meta-gray);
		}
	}

	&__legend-bar {
		width: 100%;
		height: 9px;
		border-radius: 99px;
		background: linear-gradient(to right, #e9def1, #9970ba, #5e3880);
		margin-bottom: 5px;
	}

	&__legend-scale {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 10.5px;
		font-weight: 700;
		color: var(--meta-gray);
	}
}

.infra-grid {
	display: grid;
	grid-template-columns: repeat(5, 1fr);
	gap: 12px;
	margin-bottom: 20px;
}

.infra-cell {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 17px 7px 15px;
	background: var(--card-bg);
	border: 1px solid var(--border-row);
	border-radius: 13px;
	text-align: center;

	&__chip {
		width: 38px;
		height: 38px;
		border-radius: 11px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 5px;
	}

	&__icon {
		width: 20px;
		height: 20px;
		object-fit: contain;
	}

	&__num {
		font-size: var(--s22);
		font-weight: 800;
		color: var(--font_main);
		margin-bottom: 4px;
	}

	&__lbl {
		font-size: var(--s12);
		font-weight: 700;
		color: var(--label-gray);
	}
}

.population-summary {
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 16px 17px;
	background: var(--card-bg);
	border: 1px solid var(--border-light);
	border-radius: 13px;
	flex-wrap: wrap;

	&__label {
		font-size: 13.5px;
		font-weight: 800;
		color: var(--font_main);
	}

	&__meta {
		font-size: var(--s12);
		font-weight: 200;
		color: var(--label-gray);
		flex: 1;
		line-height: 17.4px;
		letter-spacing: -0.3px;
	}

	&__value {
		font-size: 26px;
		font-weight: 800;
		color: var(--active_deep);
		margin-left: auto;

		span {
			font-size: var(--s14);
			font-weight: 600;
			color: var(--pill-text);
			margin-left: 4px;
			vertical-align: 0.2em;
		}
	}
}

.ranking-list {
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.ranking-item {
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 13px 15px;
	border-radius: 13px;
	border: 1px solid var(--border-light);
	cursor: pointer;
	transition: all 0.15s;

	&--active {
		background: #f5eff9;
		border-color: var(--active);
		box-shadow: 0 4px 7px rgba(114, 69, 152, 0.14);
	}

	&__no {
		width: 28px;
		height: 28px;
		border-radius: 9px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: var(--s13);
		font-weight: 700;
		color: var(--label-gray);
		background: var(--border-light);
		flex-shrink: 0;

		.ranking-item--active & {
			background: var(--active);
			color: #fff;
		}
	}

	&__mid {
		flex: 1;
		min-width: 0;
	}

	&__name {
		font-size: 13.5px;
		font-weight: 500;
		color: var(--font_main);
		margin-bottom: 8px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	&__score {
		font-size: 17px;
		font-weight: 800;
		color: var(--active_deep);
		flex-shrink: 0;
	}
}

.profile-bar-list {
	display: flex;
	flex-direction: column;
	gap: 12px;
}

.profile-bar-row {
	display: flex;
	align-items: center;
	gap: 10px;

	&__label {
		width: 66px;
		font-size: 12.5px;
		font-weight: 600;
		color: var(--pill-text);
		flex-shrink: 0;
	}
}

.xai-reason {
	margin-top: 16px;
	padding: 22px 16px 16px;
	background: #f5eff9;
	border-radius: 13px;
	border: 1px solid var(--xai-border);

	&__title {
		display: flex;
		align-items: center;
		gap: 6px;
		font-size: var(--s13);
		font-weight: 700;
		color: var(--active_deep);
		margin-bottom: 8px;
	}

	&__icon {
		width: 15px;
		height: 15px;
		flex-shrink: 0;
	}

	&__text {
		margin: 0;   
		font-size: 12.5px;
		color: var(--pill-text);
		line-height: 1.62;

		strong {
			font-weight: 700;
			color: var(--active_deep);
		}
	}
}

@media (max-width: 1440px) {
	.dashboard-panel {
		grid-template-columns: 1fr;
	}
}
</style>
