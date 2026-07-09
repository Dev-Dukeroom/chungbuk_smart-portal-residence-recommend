export const SCOPE_OPTIONS = [
	{ value: 'cheongju', label: '청주시' },
	{ value: 'chungju', label: '충주시' },
	{ value: 'jecheon', label: '제천시' },
]

export const TYPE_OPTIONS = [
	{ value: 'industry', label: '첨단산업 직주근접형' },
	{ value: 'childcare', label: '영유아·학생 양육형' },
	{ value: 'silver', label: '실버 의료·복지 밀착형' },
	{ value: 'rural', label: '귀농·귀촌 희망형' },
	{ value: 'vitality', label: '생활인구 활력형' },
	{ value: 'balanced', label: '정주여건 종합 균형형' },
]

// 필터 범위(시)별 지도 초기 중심·줌
export const SCOPE_CENTERS = {
	cheongju: { lat: 36.642, lng: 127.489, level: 8 },
	chungju: { lat: 36.991, lng: 127.926, level: 8 },
	jecheon: { lat: 37.132, lng: 128.212, level: 8 },
}

export const INFRA_TYPES = [
	{ key: 'hospital', label: '병원·의원', icon: 'icn_hospital.svg', chipBg: '#fcece7' },
	{ key: 'park', label: '공원', icon: 'icn_park.svg', chipBg: '#e4f4ed' },
	{ key: 'bus', label: '버스정류장', icon: 'icn_bus.svg', chipBg: '#e0f5f7' },
	{ key: 'gym', label: '체육시설', icon: 'icn_gym.svg', chipBg: '#fcf4e0' },
	{ key: 'school', label: '교육 인프라', icon: 'icn_school.svg', chipBg: '#e0eef3' },
]

export const POPULATION_TABS = [
	{ value: 'registered', label: '주민등록' },
	{ value: 'living', label: '생활인구' },
]

// lat/lng: 지도 마커 좌표
export const MOCK_RANKINGS = [
	{ id: 1, rank: 1, name: '청주시 흥덕구 오송읍', score: 69, lat: 36.623, lng: 127.327 },
	{ id: 2, rank: 2, name: '청주시 흥덕구 복대동', score: 68, lat: 36.635, lng: 127.431 },
	{ id: 3, rank: 3, name: '옥천군 옥천읍', score: 58, lat: 36.301, lng: 127.572 },
	{ id: 4, rank: 4, name: '충주시 연수동', score: 58, lat: 36.97, lng: 127.928 },
	{ id: 5, rank: 5, name: '제천시 신백동', score: 51, lat: 37.113, lng: 128.178 },
	{ id: 6, rank: 6, name: '청주시 상당구 남성면', score: 49, lat: 36.578, lng: 127.589 },
]

export const MOCK_INFRA = [
	{ key: 'hospital', count: 15 },
	{ key: 'park', count: 2 },
	{ key: 'bus', count: 10 },
	{ key: 'gym', count: 3 },
	{ key: 'school', count: 2 },
]

export const MOCK_POPULATION = {
	registered: { total: 30124, meta: '주민등록인구 총계 · 2024.12' },
	living: { total: 45200, meta: '생활인구 총계 · 2024.12' },
}

export const MOCK_PROFILE = [
	{ key: 'population', value: 70 },
	{ key: 'economy', value: 88 },
	{ key: 'housing', value: 55 },
	{ key: 'land', value: 45 },
	{ key: 'traffic', value: 82 },
	{ key: 'education', value: 60 },
	{ key: 'health', value: 78 },
	{ key: 'nature', value: 40 },
]

export const MOCK_WEIGHTS = {
	population: 55,
	economy: 90,
	housing: 60,
	land: 50,
	traffic: 85,
	education: 40,
	health: 35,
	nature: 30,
}

export const MOCK_XAI_HIGHLIGHT = '오송읍'
export const MOCK_XAI_BODY =
	"은 첨단의료복합단지 및 다수의 산업단지와 인접해 '직주근접' 항목에서 도내 최고 평가를 받았습니다. KTX·SRT 오송역 중심의 광역 교통망이 우수하며, 대규모 아파트 조성으로 생활 인프라가 빠르게 확충되고 있습니다."

export const SELECTED_REGION = '청주시 흥덕구 오송읍'

// 지역 id별 상세 mock (프로파일·인프라·인구·XAI)
export const MOCK_REGION_DETAILS = {
	1: {
		profile: [
			{ key: 'population', value: 70 },
			{ key: 'economy', value: 88 },
			{ key: 'housing', value: 55 },
			{ key: 'land', value: 45 },
			{ key: 'traffic', value: 82 },
			{ key: 'education', value: 60 },
			{ key: 'health', value: 78 },
			{ key: 'nature', value: 40 },
		],
		infra: [
			{ key: 'hospital', count: 15 },
			{ key: 'park', count: 2 },
			{ key: 'bus', count: 10 },
			{ key: 'gym', count: 3 },
			{ key: 'school', count: 2 },
		],
		population: {
			registered: { total: 30124, meta: '주민등록인구 총계 · 2024.12' },
			living: { total: 45200, meta: '생활인구 총계 · 2024.12' },
		},
		xaiHighlight: '오송읍',
		xaiBody:
			"은 첨단의료복합단지 및 다수의 산업단지와 인접해 '직주근접' 항목에서 도내 최고 평가를 받았습니다. KTX·SRT 오송역 중심의 광역 교통망이 우수하며, 대규모 아파트 조성으로 생활 인프라가 빠르게 확충되고 있습니다.",
	},
	2: {
		profile: [
			{ key: 'population', value: 75 },
			{ key: 'economy', value: 72 },
			{ key: 'housing', value: 68 },
			{ key: 'land', value: 50 },
			{ key: 'traffic', value: 78 },
			{ key: 'education', value: 70 },
			{ key: 'health', value: 65 },
			{ key: 'nature', value: 42 },
		],
		infra: [
			{ key: 'hospital', count: 22 },
			{ key: 'park', count: 5 },
			{ key: 'bus', count: 18 },
			{ key: 'gym', count: 4 },
			{ key: 'school', count: 6 },
		],
		population: {
			registered: { total: 42850, meta: '주민등록인구 총계 · 2024.12' },
			living: { total: 51200, meta: '생활인구 총계 · 2024.12' },
		},
		xaiHighlight: '복대동',
		xaiBody:
			'은 충북대·청주시청 인접으로 교육·행정 접근성이 뛰어나며, 상업·주거 인프라가 균형 있게 갖춰져 있습니다. 대중교통 노선이 촘촘해 생활 편의성이 높습니다.',
	},
	3: {
		profile: [
			{ key: 'population', value: 48 },
			{ key: 'economy', value: 55 },
			{ key: 'housing', value: 62 },
			{ key: 'land', value: 70 },
			{ key: 'traffic', value: 45 },
			{ key: 'education', value: 52 },
			{ key: 'health', value: 50 },
			{ key: 'nature', value: 72 },
		],
		infra: [
			{ key: 'hospital', count: 8 },
			{ key: 'park', count: 4 },
			{ key: 'bus', count: 6 },
			{ key: 'gym', count: 2 },
			{ key: 'school', count: 3 },
		],
		population: {
			registered: { total: 12480, meta: '주민등록인구 총계 · 2024.12' },
			living: { total: 15800, meta: '생활인구 총계 · 2024.12' },
		},
		xaiHighlight: '옥천읍',
		xaiBody:
			'은 자연환경과 주거 여건이 양호해 귀농·귀촌 희망형에 적합합니다. 넓은 토지 확보가 용이하고 생활권 인프라가 단계적으로 확충되고 있습니다.',
	},
	4: {
		profile: [
			{ key: 'population', value: 62 },
			{ key: 'economy', value: 58 },
			{ key: 'housing', value: 60 },
			{ key: 'land', value: 55 },
			{ key: 'traffic', value: 65 },
			{ key: 'education', value: 58 },
			{ key: 'health', value: 62 },
			{ key: 'nature', value: 55 },
		],
		infra: [
			{ key: 'hospital', count: 12 },
			{ key: 'park', count: 3 },
			{ key: 'bus', count: 14 },
			{ key: 'gym', count: 3 },
			{ key: 'school', count: 4 },
		],
		population: {
			registered: { total: 18920, meta: '주민등록인구 총계 · 2024.12' },
			living: { total: 22100, meta: '생활인구 총계 · 2024.12' },
		},
		xaiHighlight: '연수동',
		xaiBody:
			'은 충주시 도심권 접근성이 좋고 생활 인프라가 안정적입니다. 교통·의료·교육 시설이 고르게 분포해 종합 균형형 정주에 적합합니다.',
	},
	5: {
		profile: [
			{ key: 'population', value: 52 },
			{ key: 'economy', value: 48 },
			{ key: 'housing', value: 58 },
			{ key: 'land', value: 62 },
			{ key: 'traffic', value: 50 },
			{ key: 'education', value: 55 },
			{ key: 'health', value: 68 },
			{ key: 'nature', value: 65 },
		],
		infra: [
			{ key: 'hospital', count: 9 },
			{ key: 'park', count: 5 },
			{ key: 'bus', count: 8 },
			{ key: 'gym', count: 2 },
			{ key: 'school', count: 3 },
		],
		population: {
			registered: { total: 14230, meta: '주민등록인구 총계 · 2024.12' },
			living: { total: 17600, meta: '생활인구 총계 · 2024.12' },
		},
		xaiHighlight: '신백동',
		xaiBody:
			'은 의료·복지 시설 접근성이 양호하고 자연환경이 우수합니다. 실버 세대 정주와 휴양형 생활을 병행하기에 적합한 지역입니다.',
	},
	6: {
		profile: [
			{ key: 'population', value: 38 },
			{ key: 'economy', value: 42 },
			{ key: 'housing', value: 50 },
			{ key: 'land', value: 78 },
			{ key: 'traffic', value: 40 },
			{ key: 'education', value: 45 },
			{ key: 'health', value: 48 },
			{ key: 'nature', value: 80 },
		],
		infra: [
			{ key: 'hospital', count: 4 },
			{ key: 'park', count: 6 },
			{ key: 'bus', count: 3 },
			{ key: 'gym', count: 1 },
			{ key: 'school', count: 2 },
		],
		population: {
			registered: { total: 5680, meta: '주민등록인구 총계 · 2024.12' },
			living: { total: 7200, meta: '생활인구 총계 · 2024.12' },
		},
		xaiHighlight: '남성면',
		xaiBody:
			'은 넓은 토지와 자연환경이 뛰어나 귀농·귀촌 희망형에 적합합니다. 도심 접근성은 다소 낮으나 주거비 부담이 적고 생활 공간 확보가 용이합니다.',
	},
}
