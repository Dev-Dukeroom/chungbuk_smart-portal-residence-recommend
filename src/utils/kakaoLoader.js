// 카카오맵 SDK 동적 로드 (VUE_APP_KAKAO_MAP_KEY)
let loadPromise = null

// SDK script 삽입 후 kakao 객체 반환
export function loadKakaoSdk() {
	if (window.kakao?.maps) {
		return Promise.resolve(window.kakao)
	}

	if (loadPromise) {
		return loadPromise
	}

	loadPromise = new Promise((resolve, reject) => {
		const key = process.env.VUE_APP_KAKAO_MAP_KEY
		if (!key) {
			reject(new Error('VUE_APP_KAKAO_MAP_KEY is not set'))
			return
		}

		const script = document.createElement('script')
		script.src = `//dapi.kakao.com/v2/maps/sdk.js?autoload=false&appkey=${key}`
		script.onload = () => {
			window.kakao.maps.load(() => resolve(window.kakao))
		}
		script.onerror = () => reject(new Error('Failed to load Kakao Maps SDK'))
		document.head.appendChild(script)
	})

	return loadPromise
}
