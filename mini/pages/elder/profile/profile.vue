<template>
	<view class="profile-page">
		<elder-navbar title="我的" :showBack="false" />
		
		<!-- 用户信息卡片 -->
		<view class="user-card">
			<view class="user-avatar">
				<text class="avatar-icon">👴</text>
			</view>
			<view class="user-info">
				<text class="user-name">{{ userInfo.name || '未登录' }}</text>
				<text class="user-phone">{{ maskPhone(userInfo.phone) }}</text>
			</view>
			<view class="edit-btn" @click="goEditProfile">
				<text>编辑</text>
			</view>
		</view>

		<!-- 防诈统计 -->
		<view class="stats-card">
			<view class="stats-title">📊 我的防诈学习</view>
			<view class="stats-grid">
				<view class="stat-item">
					<text class="stat-value">{{ stats.learnDays }}</text>
					<text class="stat-label">学习天数</text>
				</view>
				<view class="stat-item">
					<text class="stat-value">{{ stats.readCount }}</text>
					<text class="stat-label">阅读文章</text>
				</view>
				<view class="stat-item">
					<text class="stat-value">{{ stats.testScore }}</text>
					<text class="stat-label">最高分数</text>
				</view>
				<view class="stat-item">
					<text class="stat-value">{{ stats.shareCount }}</text>
					<text class="stat-label">分享次数</text>
				</view>
			</view>
		</view>

		<!-- 功能菜单 -->
		<view class="menu-section">
			<view class="menu-group">
				<view class="menu-item" @click="goPage('/pages/elder/test/test')">
					<text class="menu-icon">✍️</text>
					<text class="menu-text">防诈自测</text>
					<text class="menu-arrow">›</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/elder/phones/phones')">
					<text class="menu-icon">📞</text>
					<text class="menu-text">常用电话</text>
					<text class="menu-arrow">›</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/elder/history/history')">
					<text class="menu-icon">📖</text>
					<text class="menu-text">浏览记录</text>
					<text class="menu-arrow">›</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/elder/collect/collect')">
					<text class="menu-icon">⭐</text>
					<text class="menu-text">我的收藏</text>
					<text class="menu-arrow">›</text>
				</view>
			</view>

			<view class="menu-group">
				<view class="menu-item" @click="goPage('/pages/elder/family/family')">
					<text class="menu-icon">👨‍👩‍👧</text>
					<text class="menu-text">紧急联系人</text>
					<text class="menu-arrow">›</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/elder/help/help')">
					<text class="menu-icon">🆘</text>
					<text class="menu-text">求助记录</text>
					<text class="menu-arrow">›</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/elder/remind/remind')">
					<text class="menu-icon">🔔</text>
					<text class="menu-text">防诈提醒</text>
					<view class="menu-badge" v-if="unreadCount > 0">{{ unreadCount }}</view>
					<text class="menu-arrow">›</text>
				</view>
			</view>

			<view class="menu-group">
				<view class="menu-item" @click="goPage('/pages/elder/settings/settings')">
					<text class="menu-icon">⚙️</text>
					<text class="menu-text">设置</text>
					<text class="menu-arrow">›</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/elder/feedback/feedback')">
					<text class="menu-icon">💬</text>
					<text class="menu-text">意见反馈</text>
					<text class="menu-arrow">›</text>
				</view>
				<view class="menu-item" @click="showAbout">
					<text class="menu-icon">ℹ️</text>
					<text class="menu-text">关于我们</text>
					<text class="menu-arrow">›</text>
				</view>
			</view>
		</view>

		<!-- 退出登录 -->
		<view class="logout-section">
			<button class="logout-btn" @click="handleLogout">退出登录</button>
		</view>

		<!-- 底部安全提示 -->
		<view class="safety-tip">
			<text class="tip-icon">🛡️</text>
			<text class="tip-text">防诈卫士，守护您的财产安全</text>
		</view>

		<elder-tabbar :tabs="tabList" :currentIndex="3" />
	</view>
</template>

<script>
import { getUserInfo, logout } from '@/utils/auth.js'
import { maskPhone, showConfirm } from '@/utils/common.js'

export default {
	data() {
		return {
			userInfo: {},
			stats: {
				learnDays: 15,
				readCount: 28,
				testScore: 85,
				shareCount: 12
			},
			unreadCount: 3,
			tabList: [
				{ icon: '🏠', text: '首页', url: '/pages/elder/home/home' },
				{ icon: '📚', text: '知识', url: '/pages/elder/knowledge/knowledge' },
				{ icon: '📋', text: '案例', url: '/pages/elder/cases/cases' },
				{ icon: '👤', text: '我的', url: '/pages/elder/profile/profile' }
			]
		}
	},
	onShow() {
		const info = getUserInfo()
		if (info) {
			this.userInfo = info
		}
	},
	methods: {
		maskPhone,
		goPage(url) {
			uni.navigateTo({ url })
		},
		goEditProfile() {
			uni.navigateTo({
				url: '/pages/elder/profile/edit'
			})
		},
		showAbout() {
			uni.showModal({
				title: '关于防诈卫士',
				content: '防诈卫士小程序\n版本：1.0.0\n\n致力于为老年朋友提供防诈骗知识学习、案例分享、一键求助等服务，守护您的财产安全。',
				showCancel: false
			})
		},
		async handleLogout() {
			const confirmed = await showConfirm('确定要退出登录吗？')
			if (confirmed) {
				logout()
			}
		}
	}
}
</script>

<style scoped>
.profile-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 180rpx;
}

.user-card {
	display: flex;
	align-items: center;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	margin: 24rpx 32rpx;
	padding: 40rpx 32rpx;
	border-radius: 24rpx;
}

.user-avatar {
	width: 120rpx;
	height: 120rpx;
	background: rgba(255, 255, 255, 0.3);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 28rpx;
}

.avatar-icon {
	font-size: 64rpx;
}

.user-info {
	flex: 1;
}

.user-name {
	display: block;
	font-size: 40rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.user-phone {
	display: block;
	font-size: 28rpx;
	color: rgba(255, 255, 255, 0.9);
	margin-top: 8rpx;
}

.edit-btn {
	padding: 16rpx 32rpx;
	background: rgba(255, 255, 255, 0.3);
	border-radius: 30rpx;
	font-size: 28rpx;
	color: #FFFFFF;
}

.stats-card {
	background: #FFFFFF;
	margin: 0 32rpx 24rpx;
	padding: 32rpx;
	border-radius: 24rpx;
}

.stats-title {
	font-size: 34rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 28rpx;
}

.stats-grid {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 16rpx;
}

.stat-item {
	text-align: center;
}

.stat-value {
	display: block;
	font-size: 44rpx;
	font-weight: bold;
	color: #2196F3;
}

.stat-label {
	display: block;
	font-size: 24rpx;
	color: #999999;
	margin-top: 8rpx;
}

.menu-section {
	padding: 0 32rpx;
}

.menu-group {
	background: #FFFFFF;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
	overflow: hidden;
}

.menu-item {
	display: flex;
	align-items: center;
	padding: 36rpx 32rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.menu-item:last-child {
	border-bottom: none;
}

.menu-icon {
	font-size: 44rpx;
	margin-right: 24rpx;
}

.menu-text {
	flex: 1;
	font-size: 34rpx;
	color: #333333;
}

.menu-badge {
	min-width: 40rpx;
	height: 40rpx;
	background: #2196F3;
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
	font-size: 36rpx;
	color: #CCCCCC;
}

.logout-section {
	padding: 32rpx;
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
}

.safety-tip {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24rpx;
}

.tip-icon {
	font-size: 32rpx;
	margin-right: 12rpx;
}

.tip-text {
	font-size: 28rpx;
	color: #999999;
}
</style>
