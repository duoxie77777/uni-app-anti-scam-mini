<template>
	<view class="settings-page">
		<!-- 顶部 -->
		<view class="header">
			<view class="header-bg"></view>
			<view class="header-content">
				<text class="header-title">系统设置</text>
			</view>
		</view>

		<!-- 设置列表 -->
		<view class="settings-section">
			<text class="section-title">基础设置</text>
			<view class="settings-card">
				<view class="setting-item" @click="editSetting('appName')">
					<text class="setting-icon">📱</text>
					<view class="setting-info">
						<text class="setting-label">应用名称</text>
						<text class="setting-value">防诈卫士</text>
					</view>
					<text class="setting-arrow">›</text>
				</view>
				<view class="setting-item" @click="editSetting('hotline')">
					<text class="setting-icon">📞</text>
					<view class="setting-info">
						<text class="setting-label">求助热线</text>
						<text class="setting-value">110</text>
					</view>
					<text class="setting-arrow">›</text>
				</view>
				<view class="setting-item">
					<text class="setting-icon">🔔</text>
					<view class="setting-info">
						<text class="setting-label">推送通知</text>
					</view>
					<switch :checked="settings.pushEnabled" @change="togglePush" color="#2196F3" />
				</view>
			</view>
		</view>

		<view class="settings-section">
			<text class="section-title">内容管理</text>
			<view class="settings-card">
				<view class="setting-item" @click="goPage('/pages/admin/knowledge/list')">
					<text class="setting-icon">📚</text>
					<view class="setting-info">
						<text class="setting-label">知识文章管理</text>
						<text class="setting-desc">管理防诈知识内容</text>
					</view>
					<text class="setting-arrow">›</text>
				</view>
				<view class="setting-item" @click="manageCases">
					<text class="setting-icon">📋</text>
					<view class="setting-info">
						<text class="setting-label">案例管理</text>
						<text class="setting-desc">管理诈骗案例库</text>
					</view>
					<text class="setting-arrow">›</text>
				</view>
				<view class="setting-item" @click="managePhones">
					<text class="setting-icon">☎️</text>
					<view class="setting-info">
						<text class="setting-label">常用电话管理</text>
						<text class="setting-desc">管理常用求助电话</text>
					</view>
					<text class="setting-arrow">›</text>
				</view>
			</view>
		</view>

		<view class="settings-section">
			<text class="section-title">系统维护</text>
			<view class="settings-card">
				<view class="setting-item" @click="viewLogs">
					<text class="setting-icon">📝</text>
					<view class="setting-info">
						<text class="setting-label">操作日志</text>
						<text class="setting-desc">查看系统操作记录</text>
					</view>
					<text class="setting-arrow">›</text>
				</view>
				<view class="setting-item" @click="clearCache">
					<text class="setting-icon">🗑️</text>
					<view class="setting-info">
						<text class="setting-label">清除缓存</text>
						<text class="setting-desc">当前缓存：{{ cacheSize }}</text>
					</view>
					<text class="setting-arrow">›</text>
				</view>
				<view class="setting-item">
					<text class="setting-icon">ℹ️</text>
					<view class="setting-info">
						<text class="setting-label">版本信息</text>
						<text class="setting-value">v1.0.0</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 退出登录 -->
		<view class="logout-section">
			<button class="logout-btn" @click="handleLogout">退出登录</button>
		</view>

		<!-- 底部导航 -->
		<view class="tabbar">
			<view class="tabbar-item" @click="goPage('/pages/admin/dashboard/dashboard')">
				<text class="tabbar-icon">📊</text>
				<text class="tabbar-text">概览</text>
			</view>
			<view class="tabbar-item" @click="goPage('/pages/admin/users/list')">
				<text class="tabbar-icon">👥</text>
				<text class="tabbar-text">用户</text>
			</view>
			<view class="tabbar-item" @click="goPage('/pages/admin/help/list')">
				<text class="tabbar-icon">🆘</text>
				<text class="tabbar-text">求助</text>
			</view>
			<view class="tabbar-item active">
				<text class="tabbar-icon">⚙️</text>
				<text class="tabbar-text">设置</text>
			</view>
		</view>
	</view>
</template>

<script>
import { logout } from '@/utils/auth.js'

export default {
	data() {
		return {
			settings: {
				pushEnabled: true
			},
			cacheSize: '12.5 MB'
		}
	},
	methods: {
		editSetting(key) {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		togglePush(e) {
			this.settings.pushEnabled = e.detail.value
			uni.showToast({ 
				title: this.settings.pushEnabled ? '已开启推送' : '已关闭推送', 
				icon: 'none' 
			})
		},
		manageCases() {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		managePhones() {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		viewLogs() {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		clearCache() {
			uni.showModal({
				title: '清除缓存',
				content: '确定要清除所有缓存数据吗？',
				success: (res) => {
					if (res.confirm) {
						uni.showLoading({ title: '清除中...' })
						setTimeout(() => {
							uni.hideLoading()
							this.cacheSize = '0 MB'
							uni.showToast({ title: '清除成功', icon: 'success' })
						}, 1000)
					}
				}
			})
		},
		handleLogout() {
			uni.showModal({
				title: '退出登录',
				content: '确定要退出登录吗？',
				success: (res) => {
					if (res.confirm) {
						logout()
					}
				}
			})
		},
		goPage(url) {
			uni.redirectTo({ url })
		}
	}
}
</script>

<style scoped>
.settings-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 200rpx;
}

.header {
	position: relative;
}

.header-bg {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	height: 200rpx;
	background: linear-gradient(135deg, #1565C0, #2196F3);
	border-radius: 0 0 60rpx 60rpx;
}

.header-content {
	position: relative;
	z-index: 1;
	padding: 60rpx 32rpx 32rpx;
}

.header-title {
	display: block;
	font-size: 44rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.settings-section {
	padding: 24rpx 32rpx 0;
}

.section-title {
	display: block;
	font-size: 28rpx;
	color: #999999;
	margin-bottom: 16rpx;
	padding-left: 8rpx;
}

.settings-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	overflow: hidden;
}

.setting-item {
	display: flex;
	align-items: center;
	padding: 32rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.setting-item:last-child {
	border-bottom: none;
}

.setting-icon {
	font-size: 40rpx;
	margin-right: 24rpx;
}

.setting-info {
	flex: 1;
}

.setting-label {
	display: block;
	font-size: 32rpx;
	color: #333333;
}

.setting-desc {
	display: block;
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.setting-value {
	font-size: 28rpx;
	color: #999999;
}

.setting-arrow {
	font-size: 36rpx;
	color: #CCCCCC;
	margin-left: 16rpx;
}

.logout-section {
	padding: 48rpx 32rpx;
}

.logout-btn {
	width: 100%;
	height: 96rpx;
	background: #FFFFFF;
	color: #FF4757;
	font-size: 32rpx;
	border-radius: 48rpx;
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
}

.tabbar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	background: #FFFFFF;
	padding: 16rpx 0;
	padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
	z-index: 999;
}

.tabbar-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.tabbar-icon {
	font-size: 44rpx;
}

.tabbar-text {
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.tabbar-item.active .tabbar-text {
	color: #1565C0;
	font-weight: bold;
}
</style>
