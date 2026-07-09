<template>
  <div
    id="main"
    class="page main-page"
  >
    <section class="main-content">
      <h1>정주 환경 추천</h1>
      <p>충청북도 정주 환경 추천 서비스를 준비 중입니다.</p>
    </section>
  </div>
</template>

<script setup>
</script>

<style lang="scss" scoped>
.main-page {
	min-height: 100vh;
	display: flex;
	align-items: center;
	justify-content: center;
}

.main-content {
	text-align: center;
	padding: 48px 24px;

	h1 {
		font-size: var(--s36);
		color: var(--active);
		margin-bottom: 16px;
	}

	p {
		font-size: var(--s18);
		color: var(--font_sub);
	}
}
</style>
