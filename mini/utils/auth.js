// 用户认证相关工具函数

// 角色类型
export const ROLES = {
	ELDER: 'elder',           // 老年用户
	FAMILY: 'family',         // 子女用户
	ADMIN: 'admin'            // 管理员
}

// 角色名称映射
export const ROLE_NAMES = {
	[ROLES.ELDER]: '老年用户',
	[ROLES.FAMILY]: '子女用户',
	[ROLES.ADMIN]: '管理员'
}

// 获取用户信息
export const getUserInfo = () => {
	try {
		const userInfo = uni.getStorageSync('userInfo')
		return userInfo ? JSON.parse(userInfo) : null
	} catch (e) {
		return null
	}
}

// 设置用户信息
export const setUserInfo = (userInfo) => {
	uni.setStorageSync('userInfo', JSON.stringify(userInfo))
}

// 获取用户角色
export const getUserRole = () => {
	const userInfo = getUserInfo()
	return userInfo ? userInfo.role : null
}

// 检查是否登录
export const isLoggedIn = () => {
	const token = uni.getStorageSync('token')
	return !!token
}

// 登出
export const logout = () => {
	uni.removeStorageSync('token')
	uni.removeStorageSync('userInfo')
	uni.reLaunch({
		url: '/pages/login/login'
	})
}

// 检查权限
export const checkPermission = (allowedRoles) => {
	const role = getUserRole()
	if (!role) return false
	return allowedRoles.includes(role)
}

// 根据角色获取首页路径
export const getHomePageByRole = (role) => {
	switch (role) {
		case ROLES.ELDER:
			return '/pages/elder/home/home'
		case ROLES.FAMILY:
			return '/pages/family/home/home'
		case ROLES.ADMIN:
			return '/pages/admin/dashboard/dashboard'
		default:
			return '/pages/login/login'
	}
}
