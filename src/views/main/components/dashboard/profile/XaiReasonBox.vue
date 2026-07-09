<template>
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
      {{ text }}
    </p>
  </div>
</template>

<script setup>
defineProps({
	text: {
		type: String,
		default: '',
	},
})
</script>
