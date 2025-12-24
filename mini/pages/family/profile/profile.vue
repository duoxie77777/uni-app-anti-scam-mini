<template>
	<view class="profile-page">
		<elder-navbar title="我的" />
		
		<view class="profile-content">
			<!-- 用户卡片 -->
			<view class="user-card">
				<view class="user-avatar">👨‍👩‍👧</view>
				<view class="user-info">
					<text class="user-name">{{ userInfo.name || '子女用户' }}</text>
					<text class="user-phone">{{ userInfo.phone || '未登录' }}</text>
				</view>
				<view class="edit-btn" @click="editProfile">
					<text>编辑</text>
				</view>
			</view>
			
			<!-- 统计数据 -->
			<view class="stats-card">
				<view class="stat-item">
					<text class="stat-value">{{ stats.elderCount }}</text>
					<text class="stat-label">绑定家人</text>
				</view>
				<view class="stat-item">
					<text class="stat-value">{{ stats.recommendCount }}</text>
					<text class="stat-label">推荐文章</text>
				</view>
				<view class="stat-item">
					<text class="stat-value">{{ stats.readCount }}</text>
					<text class="stat-label">家人已读</text>
				</view>
			</view>
			
			<!-- 功能菜单 -->
			<view class="menu-card">
				<view class="menu-item" @click="goElders">
					<text class="menu-icon">👴</text>
					<text class="menu-text">我的家人</text>
					<text class="menu-arrow">></text>
				</view>
				<view class="menu-item" @click="goRecommendHistory">
					<text class="menu-icon">📤</text>
					<text class="menu-text">推荐记录</text>
					<text class="menu-arrow">></text>
				</view>
				<view class="menu-item" @click="goReminders">
					<text class="menu-icon">🔔</text>
					<text class="menu-text">消息通知</text>
					<view class="menu-badge" v-if="unreadCount > 0">{{ unreadCount }}</view>
					<text class="menu-arrow">></text>
				</view>
			</view>
			
			<view class="menu-card">
				<view class="menu-item" @click="goSettings">
					<text class="menu-icon">⚙️</text>
					<text class="menu-text">设置</text>
					<text class="menu-arrow">></text>
				</view>
				<view class="menu-item" @click="goHelp">
					<text class="menu-icon">❓</text>
					<text class="menu-text">帮助与反馈</text>
					<text class="menu-arrow">></text>
				</view>
				<view class="menu-item" @click="goAbout">
					<text class="menu-icon">ℹ️</text>
					<text class="menu-text">关于我们</text>
					<text class="menu-arrow">></text>
				</view>
			</view>
			
			<!-- 退出登录 -->
			<button class="logout-btn" @click="handleLogout">退出登录</button>
		</view>
	</view>
</template>

<script>
import { getUserInfo, logout } from '@/utils/auth.js'

export default {
	data() {
		return {
			userInfo: {},
			stats: {
				elderCount: 2,
				recommendCount: 27,
				readCount: 45
			},
			unreadCount: 3
		}
	},
	onLoad() {
		this.userInfo = getUserInfo() || {}
	},
	methods: {
		editProfile() {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		
		goElders() {
			uni.navigateTo({
				url: '/pages/family/elders/list'
			})
		},
		
		goRecommendHistory() {
			uni.navigateTo({
				url: '/pages/family/recommend/history'
			})
		},
		
		goReminders() {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		
		goSettings() {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		
		goHelp() {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		
		goAbout() {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		
		handleLogout() {
			uni.showModal({
				title: '提示',
				content: '确定要退出登录吗？',
				confirmColor: '#2196F3',
				success: (res) => {
					if (res.confirm) {
						logout()
					}
				}
			})
		}
	}
}
</script>

<style scoped>
.profile-page {
	min-height: 100vh;
	background: #F5F5F5;
}

.profile-content {
	padding: 24rpx 32rpx;
}

.user-card {
	display: flex;
	align-items: center;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border-radius: 24rpx;
	padding: 40rpx 32rpx;
	margin-bottom: 24rpx;
}

.user-avatar {
	width: 120rpx;
	height: 120rpx;
	background: rgba(255, 255, 255, 0.3);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 60rpx;
	margin-right: 24rpx;
}

.user-info {
	flex: 1;
}

.user-name {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.user-phone {
	display: block;
	font-size: 28rpx;
	color: rgba(255, 255, 255, 0.8);
	margin-top: 8rpx;
}

.edit-btn {
	padding: 12rpx 24rpx;
	background: rgba(255, 255, 255, 0.2);
	border-radius: 30rpx;
	color: #FFFFFF;
	font-size: 26rpx;
}

.stats-card {
	display: flex;
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
}

.stat-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.stat-value {
	font-size: 44rpx;
	font-weight: bold;
	color: #2196F3;
}

.stat-label {
	font-size: 26rpx;
	color: #999999;
	margin-top: 8rpx;
}

.menu-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
	overflow: hidden;
}

.menu-item {
	display: flex;
	align-items: center;
	padding: 32rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.menu-item:last-child {
	border-bottom: none;
}

.menu-icon {
	font-size: 40rpx;
	margin-right: 20rpx;
}

.menu-text {
	flex: 1;
	font-size: 32rpx;
	color: #333333;
}

.menu-badge {
	min-width: 40rpx;
	height: 40rpx;
	background: #F44336;
	color: #FFFFFF;
	font-size: 24rpx;
	border-radius: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 0 12rpx;
	margin-right: 16rpx;
}

.menu-arrow {
	font-size: 28rpx;
	color: #CCCCCC;
}

.logout-btn {
	width: 100%;
	height: 100rpx;
	background: #FFFFFF;
	border: 2rpx solid #2196F3;
	border-radius: 50rpx;
	color: #2196F3;
	font-size: 36rpx;
	font-weight: bold;
	margin-top: 40rpx;
}
</style>
