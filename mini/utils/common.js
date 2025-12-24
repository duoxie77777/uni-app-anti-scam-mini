// 通用工具函数

// 格式化日期
export const formatDate = (date, format = 'YYYY-MM-DD') => {
	if (!date) return ''
	const d = new Date(date)
	const year = d.getFullYear()
	const month = String(d.getMonth() + 1).padStart(2, '0')
	const day = String(d.getDate()).padStart(2, '0')
	const hour = String(d.getHours()).padStart(2, '0')
	const minute = String(d.getMinutes()).padStart(2, '0')
	const second = String(d.getSeconds()).padStart(2, '0')
	
	return format
		.replace('YYYY', year)
		.replace('MM', month)
		.replace('DD', day)
		.replace('HH', hour)
		.replace('mm', minute)
		.replace('ss', second)
}

// 格式化时间为相对时间
export const formatRelativeTime = (date) => {
	if (!date) return ''
	const now = new Date()
	const d = new Date(date)
	const diff = now - d
	
	const minute = 60 * 1000
	const hour = 60 * minute
	const day = 24 * hour
	
	if (diff < minute) {
		return '刚刚'
	} else if (diff < hour) {
		return Math.floor(diff / minute) + '分钟前'
	} else if (diff < day) {
		return Math.floor(diff / hour) + '小时前'
	} else if (diff < 7 * day) {
		return Math.floor(diff / day) + '天前'
	} else {
		return formatDate(date)
	}
}

// 手机号脱敏
export const maskPhone = (phone) => {
	if (!phone || phone.length !== 11) return phone
	return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

// 验证手机号
export const isValidPhone = (phone) => {
	return /^1[3-9]\d{9}$/.test(phone)
}

// 防抖函数
export const debounce = (fn, delay = 300) => {
	let timer = null
	return function(...args) {
		if (timer) clearTimeout(timer)
		timer = setTimeout(() => {
			fn.apply(this, args)
		}, delay)
	}
}

// 节流函数
export const throttle = (fn, delay = 300) => {
	let last = 0
	return function(...args) {
		const now = Date.now()
		if (now - last >= delay) {
			last = now
			fn.apply(this, args)
		}
	}
}

// 一键拨号
export const makePhoneCall = (phoneNumber) => {
	if (!phoneNumber) {
		uni.showToast({
			title: '电话号码无效',
			icon: 'none'
		})
		return
	}
	uni.makePhoneCall({
		phoneNumber: phoneNumber,
		fail: () => {
			uni.showToast({
				title: '拨号失败',
				icon: 'none'
			})
		}
	})
}

// 复制到剪贴板
export const copyToClipboard = (text) => {
	uni.setClipboardData({
		data: text,
		success: () => {
			uni.showToast({
				title: '已复制',
				icon: 'success'
			})
		}
	})
}

// 显示加载中
export const showLoading = (title = '加载中...') => {
	uni.showLoading({
		title,
		mask: true
	})
}

// 隐藏加载中
export const hideLoading = () => {
	uni.hideLoading()
}

// 显示成功提示
export const showSuccess = (title) => {
	uni.showToast({
		title,
		icon: 'success'
	})
}

// 显示错误提示
export const showError = (title) => {
	uni.showToast({
		title,
		icon: 'none'
	})
}

// 确认弹窗
export const showConfirm = (content, title = '提示') => {
	return new Promise((resolve) => {
		uni.showModal({
			title,
			content,
			success: (res) => {
				resolve(res.confirm)
			}
		})
	})
}
