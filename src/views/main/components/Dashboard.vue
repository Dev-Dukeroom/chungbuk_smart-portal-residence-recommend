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
          <div class="heatmap-card__placeholder">
            지도 영역 (Kakao Maps 연동 예정)
          </div>
        </div>
        <div class="heatmap-card__legend">
          <span>0</span>
          <div class="heatmap-card__legend-bar" />
          <span>Total Score</span>
          <span>100</span>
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
            <div class="infra-cell__chip">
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
        <div class="xai-reason">
          <div class="xai-reason__title">
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
            >
              <circle
                cx="7.5"
                cy="7.5"
                r="6"
                stroke="#724598"
                stroke-width="1.5"
              />
              <path
                d="M7.5 4.5V8"
                stroke="#724598"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <circle
                cx="7.5"
                cy="10.5"
                r="0.75"
                fill="#724598"
              />
            </svg>
            XAI 선정 이유
          </div>
          <p class="xai-reason__text">
            {{ reason }}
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
import { INFRA_TYPES, POPULATION_TABS } from '@/utils/define'
import { getIndicator } from '@/utils/indicators'

const props = defineProps({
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
	reason: {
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
		gap: 12px;
	}

	&__title {
		font-size: var(--s16);
		font-weight: 800;
		color: var(--font_main);
		letter-spacing: -0.4px;
	}

	&__meta {
		font-size: var(--s12);
		font-weight: 700;
		color: var(--active);
		white-space: nowrap;
	}

	&__unit {
		font-size: var(--s12);
		color: var(--meta-gray);
		white-space: nowrap;
	}

	&__title-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}
}

.heatmap-card {
	&__map {
		height: 420px;
		background: linear-gradient(135deg, #e8f4f8 0%, #d4e8d4 50%, #f0e8d4 100%);
		border-radius: 12px;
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
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		margin-top: 12px;
		font-size: 11px;
		color: var(--label-gray);
	}

	&__legend-bar {
		width: 120px;
		height: 8px;
		border-radius: 4px;
		background: linear-gradient(to right, #3e9e76, #ffb303, #e05a6a);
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
	padding: 17px 7px;
	background: var(--page-bg);
	border-radius: 12px;
	text-align: center;

	&__chip {
		width: 38px;
		height: 38px;
		border-radius: 10px;
		background: var(--card-bg);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 8px;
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
	gap: 16px;
	padding: 16px;
	background: var(--page-bg);
	border-radius: 12px;
	flex-wrap: wrap;

	&__label {
		font-size: var(--s14);
		font-weight: 700;
		color: var(--font_des);
	}

	&__meta {
		font-size: var(--s12);
		color: var(--label-gray);
		flex: 1;
	}

	&__value {
		font-size: var(--s32);
		font-weight: 800;
		color: var(--font_main);

		span {
			font-size: var(--s14);
			font-weight: 500;
			margin-left: 4px;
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
	border: 1px solid transparent;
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
		font-weight: 800;
		color: var(--label-gray);
		background: var(--page-bg);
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
		font-size: var(--s14);
		font-weight: 600;
		color: var(--font_main);
		margin-bottom: 6px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	&__score {
		font-size: var(--s22);
		font-weight: 800;
		color: var(--active);
		flex-shrink: 0;
	}
}

.profile-bar-row {
	display: flex;
	align-items: center;
	gap: 10px;
	margin-bottom: 12px;

	&__label {
		width: 66px;
		font-size: var(--s13);
		font-weight: 600;
		color: var(--font_des);
		flex-shrink: 0;
	}
}

.xai-reason {
	margin-top: 16px;
	padding: 17px;
	background: #f5eff9;
	border-radius: 12px;
	border: 1px solid var(--active_sub);

	&__title {
		display: flex;
		align-items: center;
		gap: 6px;
		font-size: var(--s13);
		font-weight: 700;
		color: var(--active);
		margin-bottom: 8px;
	}

	&__text {
		font-size: var(--s13);
		color: var(--font_des);
		line-height: 1.6;
	}
}

@media (max-width: 1440px) {
	.dashboard-panel {
		grid-template-columns: 1fr;
	}
}
</style>
