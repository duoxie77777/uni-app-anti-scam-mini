<template>
	<view class="community-page">
		<!-- 顶部 -->
		<view class="header">
			<view class="header-bg"></view>
			<view class="header-content">
				<text class="header-title">社区管理</text>
				<view class="search-box">
					<text class="search-icon">🔍</text>
					<input class="search-input" placeholder="搜索社区名称" v-model="searchKey" />
				</view>
			</view>
		</view>

		<!-- 统计卡片 -->
		<view class="stats-card">
			<view class="stat-item">
				<text class="stat-value">{{ stats.total }}</text>
				<text class="stat-label">总社区数</text>
			</view>
			<view class="stat-item">
				<text class="stat-value">{{ stats.active }}</text>
				<text class="stat-label">活跃社区</text>
			</view>
			<view class="stat-item">
				<text class="stat-value">{{ stats.users }}</text>
				<text class="stat-label">覆盖用户</text>
			</view>
		</view>

		<!-- 社区列表 -->
		<view class="community-list">
			<view class="community-card" v-for="item in filteredList" :key="item.id">
				<view class="card-header">
					<text class="community-icon">{{ item.icon }}</text>
					<view class="community-info">
						<text class="community-name">{{ item.name }}</text>
						<text class="community-address">{{ item.address }}</text>
					</view>
					<view class="community-status" :class="item.status">
						{{ item.status === 'active' ? '活跃' : '普通' }}
					</view>
				</view>
				<view class="card-stats">
					<view class="stat">
						<text class="stat-num">{{ item.elderCount }}</text>
						<text class="stat-text">老年用户</text>
					</view>
					<view class="stat">
						<text class="stat-num">{{ item.familyCount }}</text>
						<text class="stat-text">子女用户</text>
					</view>
					<view class="stat">
						<text class="stat-num">{{ item.helpCount }}</text>
						<text class="stat-text">求助次数</text>
					</view>
				</view>
				<view class="card-actions">
					<button class="action-btn" @click="viewDetail(item)">查看详情</button>
					<button class="action-btn primary" @click="sendNotice(item)">发送通知</button>
				</view>
			</view>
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
			<view class="tabbar-item" @click="goPage('/pages/admin/settings/index')">
				<text class="tabbar-icon">⚙️</text>
				<text class="tabbar-text">设置</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			searchKey: '',
			stats: {
				total: 56,
				active: 42,
				users: 2148
			},
			communityList: [
				{
					id: 1,
					icon: '🏘️',
					name: '阳光花园社区',
					address: '朝阳区阳光花园小区1-5号楼',
					elderCount: 156,
					familyCount: 89,
					helpCount: 23,
					status: 'active'
				},
				{
					id: 2,
					icon: '🏢',
					name: '幸福里社区',
					address: '海淀区幸福里小区A-D座',
					elderCount: 203,
					familyCount: 124,
					helpCount: 31,
					status: 'active'
				},
				{
					id: 3,
					icon: '🏠',
					name: '和平家园社区',
					address: '西城区和平家园1-8号院',
					elderCount: 98,
					familyCount: 56,
					helpCount: 12,
					status: 'normal'
				},
				{
					id: 4,
					icon: '🏡',
					name: '翠苑社区',
					address: '东城区翠苑小区东西区',
					elderCount: 167,
					familyCount: 92,
					helpCount: 18,
					status: 'active'
				}
			]
		}
	},
	computed: {
		filteredList() {
			if (!this.searchKey) {
				return this.communityList
			}
			return this.communityList.filter(item => 
				item.name.includes(this.searchKey) || 
				item.address.includes(this.searchKey)
			)
		}
	},
	methods: {
		viewDetail(item) {
			uni.showModal({
				title: item.name,
				content: `地址：${item.address}\n老年用户：${item.elderCount}人\n子女用户：${item.familyCount}人\n求助次数：${item.helpCount}次`,
				showCancel: false
			})
		},
		sendNotice(item) {
			uni.showModal({
				title: '发送通知',
				content: `向${item.name}的所有用户发送防诈提醒通知？`,
				success: (res) => {
					if (res.confirm) {
						uni.showToast({ title: '通知已发送', icon: 'success' })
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
.community-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 160rpx;
}

.header {
	position: relative;
}

.header-bg {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	height: 300rpx;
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
	margin-bottom: 32rpx;
}

.search-box {
	display: flex;
	align-items: center;
	background: rgba(255, 255, 255, 0.2);
	border-radius: 40rpx;
	padding: 20rpx 32rpx;
}

.search-icon {
	font-size: 32rpx;
	margin-right: 16rpx;
}

.search-input {
	flex: 1;
	font-size: 28rpx;
	color: #FFFFFF;
}

.search-input::placeholder {
	color: rgba(255, 255, 255, 0.7);
}

.stats-card {
	display: flex;
	background: #FFFFFF;
	margin: -40rpx 32rpx 24rpx;
	border-radius: 24rpx;
	padding: 32rpx;
	box-shadow: 0 8rpx 40rpx rgba(0, 0, 0, 0.1);
	position: relative;
	z-index: 2;
}

.stat-item {
	flex: 1;
	text-align: center;
	border-right: 2rpx solid #F0F0F0;
}

.stat-item:last-child {
	border-right: none;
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

.community-list {
	padding: 0 32rpx;
}

.community-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 28rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.card-header {
	display: flex;
	align-items: center;
	margin-bottom: 24rpx;
}

.community-icon {
	width: 80rpx;
	height: 80rpx;
	background: #E3F2FD;
	border-radius: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 40rpx;
	margin-right: 20rpx;
}

.community-info {
	flex: 1;
}

.community-name {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
}

.community-address {
	display: block;
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.community-status {
	padding: 8rpx 20rpx;
	font-size: 24rpx;
	border-radius: 20rpx;
}

.community-status.active {
	background: #E8FFE8;
	color: #27AE60;
}

.community-status.normal {
	background: #F5F5F5;
	color: #999999;
}

.card-stats {
	display: flex;
	background: #F8FAFC;
	border-radius: 16rpx;
	padding: 20rpx;
	margin-bottom: 20rpx;
}

.stat {
	flex: 1;
	text-align: center;
}

.stat-num {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
}

.stat-text {
	display: block;
	font-size: 22rpx;
	color: #999999;
	margin-top: 4rpx;
}

.card-actions {
	display: flex;
	gap: 20rpx;
}

.action-btn {
	flex: 1;
	height: 72rpx;
	background: #F5F5F5;
	color: #666666;
	font-size: 28rpx;
	border-radius: 36rpx;
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
}

.action-btn.primary {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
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
