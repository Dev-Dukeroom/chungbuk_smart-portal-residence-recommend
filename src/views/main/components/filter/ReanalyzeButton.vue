<template>
  <button
    type="button"
    class="reanalyze-button"
    @click="$emit('click')"
  >
    재분석
  </button>
</template>

<script setup>
defineEmits(['click'])
</script>
