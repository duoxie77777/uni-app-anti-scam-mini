<template>
	<view class="history-page">
		<elder-navbar title="推荐记录" />
		
		<view class="history-content">
			<!-- 筛选 -->
			<view class="filter-bar">
				<view 
					class="filter-item" 
					v-for="item in filters" 
					:key="item.value"
					:class="{ active: currentFilter === item.value }"
					@click="currentFilter = item.value"
				>
					{{ item.label }}
				</view>
			</view>
			
			<!-- 记录列表 -->
			<view class="record-list">
				<view class="record-card" v-for="record in recordList" :key="record.id">
					<view class="record-header">
						<view class="record-target">
							<text class="target-avatar">{{ record.elderAvatar }}</text>
							<text class="target-name">推荐给 {{ record.elderName }}</text>
						</view>
						<text class="record-time">{{ record.time }}</text>
					</view>
					
					<view class="record-article" @click="viewArticle(record)">
						<view class="article-cover">
							<text class="cover-icon">{{ record.articleIcon }}</text>
						</view>
						<view class="article-info">
							<text class="article-title">{{ record.articleTitle }}</text>
							<text class="article-desc">{{ record.articleDesc }}</text>
						</view>
					</view>
					
					<view class="record-status">
						<view class="status-item" :class="record.isRead ? 'read' : 'unread'">
							<text class="status-icon">{{ record.isRead ? '✅' : '⏳' }}</text>
							<text class="status-text">{{ record.isRead ? '已阅读' : '未阅读' }}</text>
						</view>
						<text class="read-time" v-if="record.isRead">{{ record.readTime }} 阅读</text>
					</view>
				</view>
			</view>
			
			<!-- 空状态 -->
			<view class="empty-state" v-if="recordList.length === 0">
				<text class="empty-icon">📭</text>
				<text class="empty-text">暂无推荐记录</text>
				<button class="recommend-btn" @click="goRecommend">去推荐文章</button>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			currentFilter: 'all',
			filters: [
				{ value: 'all', label: '全部' },
				{ value: 'read', label: '已读' },
				{ value: 'unread', label: '未读' }
			],
			recordList: [
				{
					id: 1,
					elderName: '爸爸',
					elderAvatar: '👴',
					articleIcon: '📱',
					articleTitle: '电话诈骗防范指南',
					articleDesc: '识别各类电话诈骗的方法和技巧',
					time: '今天 14:30',
					isRead: true,
					readTime: '14:45'
				},
				{
					id: 2,
					elderName: '妈妈',
					elderAvatar: '👵',
					articleIcon: '💰',
					articleTitle: '投资理财诈骗揭秘',
					articleDesc: '高收益背后的陷阱，老年人必读',
					time: '今天 10:20',
					isRead: true,
					readTime: '11:05'
				},
				{
					id: 3,
					elderName: '爸爸',
					elderAvatar: '👴',
					articleIcon: '🏥',
					articleTitle: '保健品诈骗套路',
					articleDesc: '免费体检、神药推销的真相',
					time: '昨天 16:00',
					isRead: false,
					readTime: ''
				},
				{
					id: 4,
					elderName: '妈妈',
					elderAvatar: '👵',
					articleIcon: '👮',
					articleTitle: '冒充公检法诈骗',
					articleDesc: '真假警察如何分辨？',
					time: '昨天 09:30',
					isRead: true,
					readTime: '10:15'
				}
			]
		}
	},
	methods: {
		viewArticle(record) {
			uni.navigateTo({
				url: '/pages/elder/knowledge/detail?id=' + record.id
			})
		},
		
		goRecommend() {
			uni.navigateTo({
				url: '/pages/family/recommend/select'
			})
		}
	}
}
</script>

<style scoped>
.history-page {
	min-height: 100vh;
	background: #F5F5F5;
}

.history-content {
	padding: 24rpx 32rpx;
}

.filter-bar {
	display: flex;
	gap: 20rpx;
	margin-bottom: 24rpx;
}

.filter-item {
	padding: 16rpx 32rpx;
	background: #FFFFFF;
	border-radius: 30rpx;
	font-size: 28rpx;
	color: #666666;
}

.filter-item.active {
	background: #2196F3;
	color: #FFFFFF;
}

.record-list {
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.record-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 24rpx;
}

.record-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20rpx;
}

.record-target {
	display: flex;
	align-items: center;
}

.target-avatar {
	font-size: 32rpx;
	margin-right: 12rpx;
}

.target-name {
	font-size: 28rpx;
	color: #666666;
}

.record-time {
	font-size: 24rpx;
	color: #CCCCCC;
}

.record-article {
	display: flex;
	align-items: center;
	padding: 20rpx;
	background: #F8FAFC;
	border-radius: 16rpx;
	margin-bottom: 16rpx;
}

.article-cover {
	width: 80rpx;
	height: 80rpx;
	background: #E3F2FD;
	border-radius: 12rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 20rpx;
}

.cover-icon {
	font-size: 40rpx;
}

.article-info {
	flex: 1;
}

.article-title {
	display: block;
	font-size: 30rpx;
	color: #333333;
	font-weight: 500;
}

.article-desc {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 4rpx;
}

.record-status {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.status-item {
	display: flex;
	align-items: center;
}

.status-icon {
	font-size: 28rpx;
	margin-right: 8rpx;
}

.status-text {
	font-size: 26rpx;
}

.status-item.read .status-text {
	color: #4CAF50;
}

.status-item.unread .status-text {
	color: #FF9800;
}

.read-time {
	font-size: 24rpx;
	color: #CCCCCC;
}

.empty-state {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 100rpx 0;
}

.empty-icon {
	font-size: 100rpx;
	margin-bottom: 24rpx;
}

.empty-text {
	font-size: 30rpx;
	color: #999999;
	margin-bottom: 32rpx;
}

.recommend-btn {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
	font-size: 30rpx;
	padding: 20rpx 60rpx;
	border-radius: 40rpx;
	border: none;
}
</style>
