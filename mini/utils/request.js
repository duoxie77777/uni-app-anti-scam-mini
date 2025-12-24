// 请求封装
const BASE_URL = 'http://localhost:3000/api'

// 请求拦截
const request = (options) => {
	return new Promise((resolve, reject) => {
		// 获取token
		const token = uni.getStorageSync('token')
		
		uni.request({
			url: BASE_URL + options.url,
			method: options.method || 'GET',
			data: options.data || {},
			header: {
				'Content-Type': 'application/json',
				'Authorization': token ? `Bearer ${token}` : ''
			},
			success: (res) => {
				if (res.statusCode === 200) {
					resolve(res.data)
				} else if (res.statusCode === 401) {
					// token过期，跳转登录
					uni.removeStorageSync('token')
					uni.removeStorageSync('userInfo')
					uni.showToast({
						title: '请重新登录',
						icon: 'none'
					})
					setTimeout(() => {
						uni.reLaunch({
							url: '/pages/login/login'
						})
					}, 1500)
					reject(res)
				} else {
					uni.showToast({
						title: res.data.message || '请求失败',
						icon: 'none'
					})
					reject(res)
				}
			},
			fail: (err) => {
				uni.showToast({
					title: '网络错误，请稍后重试',
					icon: 'none'
				})
				reject(err)
			}
		})
	})
}

// GET请求
export const get = (url, data) => {
	return request({ url, method: 'GET', data })
}

// POST请求
export const post = (url, data) => {
	return request({ url, method: 'POST', data })
}

// PUT请求
export const put = (url, data) => {
	return request({ url, method: 'PUT', data })
}

// DELETE请求
export const del = (url, data) => {
	return request({ url, method: 'DELETE', data })
}

export default request
