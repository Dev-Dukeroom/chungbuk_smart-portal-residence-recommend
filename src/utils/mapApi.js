// 지도 API stub — mock 반환, 추후 실 API로 교체
import { MOCK_RANKINGS, MOCK_REGION_DETAILS } from '@/utils/define'

// 재분석 시 히트맵 랭킹·마커 데이터 조회
export async function fetchHeatmap({ scope, type, weights }) {
	void scope
	void type
	void weights
	return {
		rankings: MOCK_RANKINGS.map((item) => ({ ...item })),
	}
}

// 지역 선택 시 프로파일·인프라·XAI 상세 조회
export async function fetchRegionDetail({ id, scope, type, weights }) {
	void scope
	void type
	void weights
	const detail = MOCK_REGION_DETAILS[id]
	if (!detail) {
		return MOCK_REGION_DETAILS[1]
	}
	return {
		profile: detail.profile.map((item) => ({ ...item })),
		infra: detail.infra.map((item) => ({ ...item })),
		population: {
			registered: { ...detail.population.registered },
			living: { ...detail.population.living },
		},
		xaiHighlight: detail.xaiHighlight,
		xaiBody: detail.xaiBody,
	}
}
