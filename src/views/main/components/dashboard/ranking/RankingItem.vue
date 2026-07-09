<template>
  <div
    class="ranking-item"
    :class="{ 'ranking-item--active': active }"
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
        :active="active"
      />
    </div>
    <div class="ranking-item__score">
      {{ item.score }}
    </div>
  </div>
</template>

<script setup>
import ProgressBar from '@/components/info/ProgressBar.vue'

defineProps({
	item: {
		type: Object,
		required: true,
	},
	active: {
		type: Boolean,
		default: false,
	},
})

defineEmits(['select'])
</script>
