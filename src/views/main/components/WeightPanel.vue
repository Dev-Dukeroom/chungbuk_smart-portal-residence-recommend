<template>
  <div class="dashboard-card weight-panel">
    <div class="dashboard-card__header">
      <div class="dashboard-card__title-row">
        <h3 class="dashboard-card__title">
          지표 가중치
        </h3>
      </div>
      <span class="weight-panel__scale">0 ~ 100</span>
    </div>
    <div class="weight-panel__sliders">
      <div
        v-for="indicator in indicators"
        :key="indicator.key"
        class="weight-slider"
      >
        <div class="weight-slider__top">
          <div class="weight-slider__name">
            <img
              :src="getIconSrc(indicator.icon)"
              :alt="indicator.label"
              class="weight-slider__icon"
            >
            <span>{{ indicator.label }}</span>
          </div>
          <span
            class="weight-slider__val"
            :style="{ color: indicator.color, backgroundColor: indicator.bg }"
          >{{ modelValue[indicator.key] }}</span>
        </div>
        <div
          class="weight-slider__track-wrap"
          :style="{ '--thumb-color': indicator.color }"
        >
          <progress-bar
            :value="modelValue[indicator.key]"
            :color="indicator.color"
            variant="slider"
            size="sm"
          />
          <input
            type="range"
            class="weight-slider__range"
            :value="modelValue[indicator.key]"
            min="0"
            max="100"
            @input="updateWeight(indicator.key, $event)"
          >
        </div>
      </div>
    </div>
    <p class="weight-panel__foot">
      가중치 조절 시 우측 <strong>지역 적합도 랭킹</strong>이 실시간으로 재계산됩니다.
    </p>
  </div>
</template>

<script setup>
import ProgressBar from '@/components/info/ProgressBar.vue'
import { INDICATORS } from '@/utils/indicators'

const props = defineProps({
	modelValue: {
		type: Object,
		default: () => ({}),
	},
})

const emit = defineEmits(['update:modelValue'])

const indicators = INDICATORS

function getIconSrc(icon) {
	return require(`@/assets/img/residence/${icon}`)
}

function updateWeight(key, e) {
	emit('update:modelValue', { ...props.modelValue, [key]: Number(e.target.value) })
}
</script>

<style lang="scss" scoped>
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

	&__title-row {
		display: flex;
		align-items: center;
		gap: 8px;
		line-height: 0;
	}
}

.weight-panel {
	&__scale {
		font-size: 11.5px;
		font-weight: 700;
		color: var(--meta-gray);
		margin-left: auto;
	}

	&__sliders {
		display: flex;
		flex-direction: column;
	}

	&__foot {
		padding: 9px 0 8px;
		border-top: 1px solid var(--border-row);
		font-size: var(--s12);
		color: var(--label-gray);
		line-height: 1.5;

		strong {
			color: var(--active);
			font-weight: 700;
		}
	}
}

.weight-slider {
	padding: 12px 0 19px;
	border-bottom: 1px solid var(--border-row);

	&:last-child {
		border-bottom: none;
	}

	&__top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 12px;
	}

	&__name {
		display: flex;
		align-items: center;
		gap: 9px;
		font-size: 13.5px;
		font-weight: 600;
		color: var(--font_des);
	}

	&__icon {
		width: 18px;
		height: 18px;
		object-fit: contain;
	}

	&__val {
		box-sizing: border-box;
		width: 38px;
		padding: 2px 0;
		border-radius: 7px;
		font-size: var(--s13);
		font-weight: 700;
		text-align: center;
	}

	&__track-wrap {
		position: relative;
		height: 18px;
		display: flex;
  		align-items: center;

		:deep(.progress-bar) {
			pointer-events: none;
			width: 100%;
		}
	}

	&__range {
		position: absolute;
		top: 50%;
		left: 0;
		transform: translateY(-50%);
		width: 100%;
		height: 18px;
		margin: 0;
		-webkit-appearance: none;
		appearance: none;
		background: transparent;
		cursor: pointer;
		z-index: 2;

		&::-webkit-slider-runnable-track {
			height: 6px;
			background: transparent;
		}

		&::-webkit-slider-thumb {
			-webkit-appearance: none;
			width: 18px;
			height: 18px;
			border-radius: 9px;
			background: #fff;
			border: 4px solid var(--thumb-color, var(--active));
			margin-top: -6px;
		}

		&::-moz-range-track {
			height: 6px;
			background: transparent;
			border: none;
		}

		&::-moz-range-thumb {
			width: 18px;
			height: 18px;
			border-radius: 9px;
			background: #fff;
			border: 4px solid var(--thumb-color, var(--active));
			box-sizing: border-box;
		}
	}
}
</style>
