<template>
  <div
    ref="mapContainer"
    class="heatmap-map"
  />
</template>

<script setup>
// 카카오맵 히트맵 — 랭킹 마커·지역명 태그·양방향 선택 연동
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { loadKakaoSdk } from '@/utils/kakaoLoader'
import { scoreToColor } from '@/utils/mapColors'
import { SCOPE_CENTERS } from '@/utils/define'

const props = defineProps({
	rankings: {
		type: Array,
		default: () => [],
	},
	selectedId: {
		type: Number,
		default: 1,
	},
	scope: {
		type: String,
		default: 'cheongju',
	},
})

const emit = defineEmits(['select'])

const mapContainer = ref(null)
let map = null
let kakao = null
let markers = []
let overlays = []
let isReady = false

function getShortName(fullName) {
	const parts = fullName.split(' ')
	return parts[parts.length - 1] || fullName
}

// 점수 색상 원형 마커 이미지 생성
function createMarkerImage(color, selected) {
	const size = selected ? 18 : 14
	const border = selected ? 3 : 2
	const canvas = document.createElement('canvas')
	const total = size + border * 2
	canvas.width = total
	canvas.height = total
	const ctx = canvas.getContext('2d')
	const center = total / 2
	ctx.beginPath()
	ctx.arc(center, center, size / 2, 0, Math.PI * 2)
	ctx.fillStyle = color
	ctx.fill()
	ctx.strokeStyle = selected ? '#5e3880' : '#ffffff'
	ctx.lineWidth = border
	ctx.stroke()
	return canvas.toDataURL()
}

function clearMarkers() {
	markers.forEach((marker) => marker.setMap(null))
	overlays.forEach((overlay) => overlay.setMap(null))
	markers = []
	overlays = []
}

// 랭킹 6개 마커 + 지역명 태그 렌더
function renderMarkers() {
	if (!map || !kakao) return

	clearMarkers()

	props.rankings.forEach((region) => {
		if (region.lat == null || region.lng == null) return

		const selected = region.id === props.selectedId
		const color = scoreToColor(region.score)
		const position = new kakao.maps.LatLng(region.lat, region.lng)
		const size = selected ? 24 : 18
		const imageSrc = createMarkerImage(color, selected)
		const imageSize = new kakao.maps.Size(size, size)
		const markerImage = new kakao.maps.MarkerImage(
			imageSrc,
			imageSize,
			{ offset: new kakao.maps.Point(size / 2, size / 2) },
		)

		const marker = new kakao.maps.Marker({
			map,
			position,
			image: markerImage,
			zIndex: selected ? 10 : 1,
		})

		kakao.maps.event.addListener(marker, 'click', () => {
			emit('select', region.id)
		})
		markers.push(marker)

		const content = document.createElement('div')
		content.className = `heatmap-map__tag${selected ? ' heatmap-map__tag--active' : ''}`
		content.textContent = getShortName(region.name)
		content.addEventListener('click', (event) => {
			event.stopPropagation()
			emit('select', region.id)
		})

		const overlay = new kakao.maps.CustomOverlay({
			map,
			position,
			content,
			yAnchor: 2.2,
			xAnchor: 0.5,
			zIndex: selected ? 11 : 2,
		})
		overlays.push(overlay)
	})
}

// 필터 scope 변경 시 지도 중심 이동
function applyScope() {
	if (!map || !kakao) return
	const center = SCOPE_CENTERS[props.scope] || SCOPE_CENTERS.cheongju
	map.setCenter(new kakao.maps.LatLng(center.lat, center.lng))
	map.setLevel(center.level)
}

// 선택 지역 마커 강조 + 줌인
function focusSelected(shouldZoom = true) {
	if (!map || !kakao) return

	renderMarkers()

	if (!shouldZoom) return

	const region = props.rankings.find((item) => item.id === props.selectedId)
	if (!region?.lat || region.lng == null) return

	map.panTo(new kakao.maps.LatLng(region.lat, region.lng))
	map.setLevel(5)
}

async function initMap() {
	kakao = await loadKakaoSdk()
	const center = SCOPE_CENTERS[props.scope] || SCOPE_CENTERS.cheongju

	map = new kakao.maps.Map(mapContainer.value, {
		center: new kakao.maps.LatLng(center.lat, center.lng),
		level: center.level,
		draggable: true,
		scrollwheel: true,
	})

	renderMarkers()
	focusSelected(true)
	isReady = true

	setTimeout(() => {
		map.relayout()
	}, 0)
}

onMounted(() => {
	initMap().catch((error) => {
		console.error(error)
	})
})

onBeforeUnmount(() => {
	clearMarkers()
	map = null
	kakao = null
	isReady = false
})

watch(
	() => props.scope,
	() => {
		if (!isReady) return
		applyScope()
	},
)

watch(
	() => props.rankings,
	() => {
		if (!isReady) return
		renderMarkers()
	},
	{ deep: true },
)

watch(
	() => props.selectedId,
	() => {
		if (!isReady) return
		focusSelected(true)
	},
)
</script>

<style lang="scss">
.heatmap-map {
	position: absolute;
	inset: 0;
	border-radius: 14px;
	overflow: hidden;
}

.heatmap-map__tag {
	padding: 4px 8px;
	border-radius: 6px;
	background: rgba(255, 255, 255, 0.95);
	border: 1px solid #e9eaf1;
	box-shadow: 0 2px 8px rgba(51, 30, 69, 0.1);
	font-size: 11px;
	font-weight: 700;
	color: #5e3880;
	white-space: nowrap;
	cursor: pointer;
	font-family: 's-dream', -apple-system, BlinkMacSystemFont, sans-serif;
}

.heatmap-map__tag--active {
	border-color: #5e3880;
	background: #f5eff9;
}
</style>
