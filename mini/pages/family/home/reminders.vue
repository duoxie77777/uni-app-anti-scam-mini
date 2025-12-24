<template>
	<view class="reminders-page">
		<!-- 顶部 -->
		<view class="header">
			<view class="header-bg"></view>
			<view class="header-content">
				<view class="back-btn" @click="goBack">
					<text class="back-icon">‹</text>
				</view>
				<text class="header-title">防诈提醒</text>
			</view>
		</view>

		<!-- 筛选标签 -->
		<view class="filter-section">
			<scroll-view scroll-x class="filter-scroll">
				<view class="filter-tags">
					<text class="filter-tag" :class="{ active: currentFilter === 'all' }" @click="setFilter('all')">全部</text>
					<text class="filter-tag" :class="{ active: currentFilter === 'warning' }" @click="setFilter('warning')">⚠️ 风险提醒</text>
					<text class="filter-tag" :class="{ active: currentFilter === 'read' }" @click="setFilter('read')">📖 阅读动态</text>
					<text class="filter-tag" :class="{ active: currentFilter === 'test' }" @click="setFilter('test')">✅ 测试记录</text>
				</view>
			</scroll-view>
		</view>

		<!-- 提醒列表 -->
		<view class="reminder-list">
			<view class="reminder-card" v-for="item in filteredList" :key="item.id" :class="item.type">
				<view class="reminder-header">
					<text class="reminder-icon">{{ item.icon }}</text>
					<text class="reminder-time">{{ item.time }}</text>
				</view>
				<view class="reminder-body">
					<text class="reminder-title">{{ item.title }}</text>
					<text class="reminder-desc">{{ item.desc }}</text>
				</view>
				<view class="reminder-elder">
					<text class="elder-avatar">{{ item.elderAvatar }}</text>
					<text class="elder-name">{{ item.elderName }}</text>
				</view>
				<view class="reminder-actions" v-if="item.type === 'warning'">
					<button class="action-btn" @click="callElder(item)">📞 联系</button>
					<button class="action-btn primary" @click="markResolved(item)">标记已处理</button>
				</view>
			</view>
		</view>

		<!-- 空状态 -->
		<view class="empty-state" v-if="filteredList.length === 0">
			<text class="empty-icon">🔔</text>
			<text class="empty-text">暂无提醒消息</text>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			currentFilter: 'all',
			reminderList: [
				{
					id: 1,
					type: 'warning',
					icon: '⚠️',
					title: '收到可疑电话',
					desc: '来自陌生号码，已标记为疑似诈骗电话',
					elderName: '爸爸',
					elderAvatar: '👴',
					time: '10分钟前'
				},
				{
					id: 2,
					type: 'read',
					icon: '📖',
					title: '阅读了防诈文章',
					desc: '《如何识别冒充公检法诈骗》',
					elderName: '妈妈',
					elderAvatar: '👵',
					time: '1小时前'
				},
				{
					id: 3,
					type: 'test',
					icon: '✅',
					title: '完成防诈测试',
					desc: '得分85分，防诈意识良好',
					elderName: '爸爸',
					elderAvatar: '👴',
					time: '昨天'
				},
				{
					id: 4,
					type: 'warning',
					icon: '⚠️',
					title: '收到诈骗短信',
					desc: '中奖类短信，已自动拦截',
					elderName: '妈妈',
					elderAvatar: '👵',
					time: '昨天'
				},
				{
					id: 5,
					type: 'read',
					icon: '📖',
					title: '阅读了防诈文章',
					desc: '《电话诈骗防范指南》',
					elderName: '爸爸',
					elderAvatar: '👴',
					time: '2天前'
				},
				{
					id: 6,
					type: 'test',
					icon: '✅',
					title: '完成防诈测试',
					desc: '得分92分，防诈意识优秀',
					elderName: '妈妈',
					elderAvatar: '👵',
					time: '3天前'
				}
			]
		}
	},
	computed: {
		filteredList() {
			if (this.currentFilter === 'all') {
				return this.reminderList
			}
			return this.reminderList.filter(item => item.type === this.currentFilter)
		}
	},
	methods: {
		goBack() {
			uni.navigateBack()
		},
		setFilter(filter) {
			this.currentFilter = filter
		},
		callElder(item) {
			uni.showToast({ title: '正在拨打...', icon: 'none' })
		},
		markResolved(item) {
			uni.showModal({
				title: '标记已处理',
				content: '确定将此提醒标记为已处理？',
				success: (res) => {
					if (res.confirm) {
						const index = this.reminderList.findIndex(r => r.id === item.id)
						if (index > -1) {
							this.reminderList.splice(index, 1)
						}
						uni.showToast({ title: '已处理', icon: 'success' })
					}
				}
			})
		}
	}
}
</script>

<style scoped>
.reminders-page {
	min-height: 100vh;
	background: #F5F5F5;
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
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border-radius: 0 0 60rpx 60rpx;
}

.header-content {
	position: relative;
	z-index: 1;
	display: flex;
	align-items: center;
	padding: 60rpx 32rpx 32rpx;
}

.back-btn {
	width: 64rpx;
	height: 64rpx;
	background: rgba(255, 255, 255, 0.2);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 24rpx;
}

.back-icon {
	font-size: 48rpx;
	color: #FFFFFF;
}

.header-title {
	font-size: 40rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.filter-section {
	padding: 24rpx 32rpx;
}

.filter-scroll {
	white-space: nowrap;
}

.filter-tags {
	display: inline-flex;
	gap: 16rpx;
}

.filter-tag {
	display: inline-block;
	padding: 16rpx 28rpx;
	background: #FFFFFF;
	border-radius: 32rpx;
	font-size: 26rpx;
	color: #666666;
}

.filter-tag.active {
	background: #2196F3;
	color: #FFFFFF;
}

.reminder-list {
	padding: 0 32rpx 32rpx;
}

.reminder-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 28rpx;
	margin-bottom: 20rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.reminder-card.warning {
	border-left: 8rpx solid #FF9800;
}

.reminder-card.read {
	border-left: 8rpx solid #2196F3;
}

.reminder-card.test {
	border-left: 8rpx solid #4CAF50;
}

.reminder-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 16rpx;
}

.reminder-icon {
	font-size: 36rpx;
}

.reminder-time {
	font-size: 24rpx;
	color: #999999;
}

.reminder-body {
	margin-bottom: 16rpx;
}

.reminder-title {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 8rpx;
}

.reminder-desc {
	display: block;
	font-size: 26rpx;
	color: #666666;
	line-height: 1.5;
}

.reminder-elder {
	display: flex;
	align-items: center;
	padding: 16rpx 0;
	border-top: 2rpx solid #F5F5F5;
}

.elder-avatar {
	font-size: 32rpx;
	margin-right: 12rpx;
}

.elder-name {
	font-size: 26rpx;
	color: #999999;
}

.reminder-actions {
	display: flex;
	gap: 16rpx;
	margin-top: 16rpx;
}

.action-btn {
	flex: 1;
	height: 68rpx;
	background: #F5F5F5;
	color: #666666;
	font-size: 26rpx;
	border-radius: 34rpx;
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
}

.action-btn.primary {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
}

.empty-state {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 120rpx 0;
}

.empty-icon {
	font-size: 100rpx;
	margin-bottom: 24rpx;
}

.empty-text {
	font-size: 30rpx;
	color: #999999;
}
</style>
