export const INDICATORS = [
	{
		key: 'population',
		label: '인구',
		icon: 'icn_population.svg',
		color: 'var(--indicator-population)',
		bg: 'var(--indicator-population-bg)',
	},
	{
		key: 'economy',
		label: '경제',
		icon: 'icn_economy.svg',
		color: 'var(--indicator-economy)',
		bg: 'var(--indicator-economy-bg)',
	},
	{
		key: 'housing',
		label: '주거',
		icon: 'icn_housing.svg',
		color: 'var(--indicator-housing)',
		bg: 'var(--indicator-housing-bg)',
	},
	{
		key: 'land',
		label: '토지',
		icon: 'icn_land.svg',
		color: 'var(--indicator-land)',
		bg: 'var(--indicator-land-bg)',
	},
	{
		key: 'traffic',
		label: '교통 인프라',
		icon: 'icn_traffic.svg',
		color: 'var(--indicator-traffic)',
		bg: 'var(--indicator-traffic-bg)',
	},
	{
		key: 'education',
		label: '교육 인프라',
		icon: 'icn_education.svg',
		color: 'var(--indicator-education)',
		bg: 'var(--indicator-education-bg)',
	},
	{
		key: 'health',
		label: '보건·의료',
		icon: 'icn_health.svg',
		color: 'var(--indicator-health)',
		bg: 'var(--indicator-health-bg)',
	},
	{
		key: 'nature',
		label: '자연·건강',
		icon: 'icn_nature.svg',
		color: 'var(--indicator-nature)',
		bg: 'var(--indicator-nature-bg)',
	},
]

export function getIndicator(key) {
	return INDICATORS.find((item) => item.key === key)
}
