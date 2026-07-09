<template>
  <section class="filter-bar">
    <div class="filter-bar__scope-group">
      <span class="filter-bar__label">범위</span>
      <scope-select
        :model-value="scope"
        :options="scopeOptions"
        @update:model-value="$emit('update:scope', $event)"
      />
    </div>
    <div class="filter-bar__sep" />
    <div class="filter-bar__type-group">
      <span class="filter-bar__label">유형</span>
      <type-pill-group
        :model-value="type"
        :options="typeOptions"
        @update:model-value="$emit('update:type', $event)"
      />
    </div>
    <reanalyze-button @click="$emit('reanalyze')" />
  </section>
</template>

<script setup>
import ScopeSelect from './ScopeSelect.vue'
import TypePillGroup from './TypePillGroup.vue'
import ReanalyzeButton from './ReanalyzeButton.vue'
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

defineEmits(['update:scope', 'update:type', 'reanalyze'])

const scopeOptions = SCOPE_OPTIONS
const typeOptions = TYPE_OPTIONS
</script>
