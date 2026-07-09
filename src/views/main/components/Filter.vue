<template>
  <section class="filter-bar">
    <div class="filter-bar__scope-group">
      <span class="filter-bar__label">범위</span>
      <div class="scope-select">
        <select
          class="scope-select__native"
          :value="scope"
          @change="onScopeChange"
        >
          <option
            v-for="opt in scopeOptions"
            :key="opt.value"
            :value="opt.value"
          >
            {{ opt.label }}
          </option>
        </select>
        <svg
          class="scope-select__arrow"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 5L7 9L11 5"
            stroke="#7a8194"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </div>
    </div>
    <div class="filter-bar__sep" />
    <div class="filter-bar__type-group">
      <span class="filter-bar__label">유형</span>
      <div class="filter-bar__pills">
        <pill-button
          v-for="option in typeOptions"
          :key="option.value"
          :active="type === option.value"
          @click="$emit('update:type', option.value)"
        >
          {{ option.label }}
        </pill-button>
      </div>
    </div>
    <button
      type="button"
      class="reanalyze-button"
      @click="$emit('reanalyze')"
    >
      재분석
    </button>
  </section>
</template>

<script setup>
import PillButton from '@/components/info/PillButton.vue'
import { SCOPE_OPTIONS, TYPE_OPTIONS } from '@/utils/define'

defineProps({
	scope: {
		type: String,
		default: 'cheongju',
	},
	type: {
		type: String,
		default: 'industry',
	},
})

const emit = defineEmits(['update:scope', 'update:type', 'reanalyze'])

const scopeOptions = SCOPE_OPTIONS
const typeOptions = TYPE_OPTIONS

function onScopeChange(e) {
	emit('update:scope', e.target.value)
}
</script>

<style lang="scss" scoped>
.filter-bar {
	display: flex;
	align-items: flex-end;
	gap: 21px;
	padding: 20px 21px;
	background: var(--card-bg);
	border-radius: var(--card-radius);
	width: 100%;

	&__label {
		font-size: var(--s13);
		font-weight: 600;
		color: var(--label-gray);
		letter-spacing: -0.325px;
		white-space: nowrap;
	}

	&__sep {
		width: 1px;
		height: 26px;
		background: var(--border-light);
		flex-shrink: 0;
	}

	&__scope-group,
	&__type-group {
		display: flex;
		align-items: center;
		gap: 18px;
	}

	&__pills {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
}

.scope-select {
	position: relative;

	&__native {
		appearance: none;
		width: 100%;
		height: 40px;
		padding: 0 36px 0 15px;
		background: var(--card-bg);
		border: 1px solid var(--label-gray);
		border-radius: 10px;
		font-size: var(--s14);
		font-weight: 500;
		color: var(--font_main);
		font-family: inherit;
		letter-spacing: -0.35px;
		cursor: pointer;
		min-width: 106px;
	}

	&__arrow {
		position: absolute;
		right: 12px;
		top: 50%;
		transform: translateY(-50%);
		width: 14px;
		height: 14px;
		pointer-events: none;
	}
}

.reanalyze-button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 82px;
	height: 36px;
	background: var(--btn-dark);
	color: #fff;
	border: none;
	border-radius: 5px;
	font-size: var(--s14);
	font-weight: 400;
	letter-spacing: -0.35px;
	cursor: pointer;
	flex-shrink: 0;

	&:hover {
		opacity: 0.9;
	}
}
</style>
