// 범례 그라데이션 색상 구간 (0 → 50 → 100)
const STOPS = [
	{ pos: 0, r: 0xe9, g: 0xde, b: 0xf1 },
	{ pos: 0.5, r: 0x99, g: 0x70, b: 0xba },
	{ pos: 1, r: 0x5e, g: 0x38, b: 0x80 },
]

function interpolateChannel(t, channel) {
	if (t <= STOPS[0].pos) return STOPS[0][channel]
	if (t >= STOPS[STOPS.length - 1].pos) return STOPS[STOPS.length - 1][channel]

	for (let i = 0; i < STOPS.length - 1; i += 1) {
		const start = STOPS[i]
		const end = STOPS[i + 1]
		if (t >= start.pos && t <= end.pos) {
			const ratio = (t - start.pos) / (end.pos - start.pos)
			return Math.round(start[channel] + (end[channel] - start[channel]) * ratio)
		}
	}

	return STOPS[STOPS.length - 1][channel]
}

function toHex(value) {
	return value.toString(16).padStart(2, '0')
}

// 점수(0–100)를 마커 색상 hex로 변환
export function scoreToColor(score) {
	const t = Math.max(0, Math.min(100, score)) / 100
	const r = interpolateChannel(t, 'r')
	const g = interpolateChannel(t, 'g')
	const b = interpolateChannel(t, 'b')
	return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}
