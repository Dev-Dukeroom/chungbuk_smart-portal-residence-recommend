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

export const MOCK_RANKINGS = [
	{ id: 1, rank: 1, name: '청주시 흥덕구 오송읍', score: 69 },
	{ id: 2, rank: 2, name: '청주시 흥덕구 복대동', score: 68 },
	{ id: 3, rank: 3, name: '옥천군 옥천읍', score: 58 },
	{ id: 4, rank: 4, name: '충주시 연수동', score: 58 },
	{ id: 5, rank: 5, name: '제천시 신백동', score: 51 },
	{ id: 6, rank: 6, name: '청주시 상당구 남성면', score: 49 },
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
