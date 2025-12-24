<template>
	<view class="recommend-page">
		<elder-navbar title="子女推荐" />
		
		<view class="recommend-content">
			<!-- 绑定的子女 -->
			<view class="family-card">
				<text class="family-title">👨‍👩‍👧 我的子女</text>
				<view class="family-list">
					<view class="family-item" v-for="item in familyList" :key="item.id">
						<text class="family-avatar">{{ item.avatar }}</text>
						<text class="family-name">{{ item.name }}</text>
					</view>
				</view>
			</view>
			
			<!-- 推荐文章列表 -->
			<view class="article-section">
				<view class="section-header">
					<text class="section-title">📚 推荐给我的文章</text>
				</view>
				
				<view class="article-list">
					<view 
						class="article-card" 
						v-for="article in articleList" 
						:key="article.id"
						:class="{ unread: !article.read }"
						@click="viewArticle(article)"
					>
						<view class="article-header">
							<view class="from-info">
								<text class="from-avatar">{{ article.fromAvatar }}</text>
								<text class="from-name">{{ article.fromName }}推荐</text>
							</view>
							<text class="article-time">{{ article.time }}</text>
						</view>
						
						<view class="article-body">
							<view class="article-cover">
								<text class="cover-icon">{{ article.icon }}</text>
							</view>
							<view class="article-info">
								<text class="article-title">{{ article.title }}</text>
								<text class="article-desc">{{ article.desc }}</text>
							</view>
						</view>
						
						<view class="article-footer">
							<view class="read-status" :class="article.read ? 'read' : 'unread'">
								<text class="status-icon">{{ article.read ? '✅' : '📩' }}</text>
								<text class="status-text">{{ article.read ? '已阅读' : '未阅读' }}</text>
							</view>
							<view class="read-btn" v-if="!article.read">
								<text>立即阅读</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 空状态 -->
			<view class="empty-state" v-if="articleList.length === 0">
				<text class="empty-icon">📭</text>
				<text class="empty-text">子女还没有给您推荐文章</text>
				<text class="empty-tip">告诉子女使用防诈卫士，让他们给您推荐防诈知识</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			familyList: [
				{ id: 1, name: '儿子', avatar: '👨' },
				{ id: 2, name: '女儿', avatar: '👩' }
			],
			articleList: [
				{
					id: 1,
					fromName: '儿子',
					fromAvatar: '👨',
					icon: '📱',
					title: '电话诈骗防范指南',
					desc: '识别各类电话诈骗的方法和技巧',
					time: '今天 14:30',
					read: false
				},
				{
					id: 2,
					fromName: '女儿',
					fromAvatar: '👩',
					icon: '💰',
					title: '投资理财诈骗揭秘',
					desc: '高收益背后的陷阱，老年人必读',
					time: '今天 10:20',
					read: false
				},
				{
					id: 3,
					fromName: '儿子',
					fromAvatar: '👨',
					icon: '🏥',
					title: '保健品诈骗套路',
					desc: '免费体检、神药推销的真相',
					time: '昨天 16:00',
					read: true
				},
				{
					id: 4,
					fromName: '女儿',
					fromAvatar: '👩',
					icon: '👮',
					title: '冒充公检法诈骗',
					desc: '真假警察如何分辨？',
					time: '昨天 09:30',
					read: true
				}
			]
		}
	},
	methods: {
		viewArticle(article) {
			article.read = true
			uni.navigateTo({
				url: '/pages/elder/knowledge/detail?id=' + article.id
			})
		}
	}
}
</script>

<style scoped>
.recommend-page {
	min-height: 100vh;
	background: #F5F5F5;
}

.recommend-content {
	padding: 24rpx 32rpx;
}

.family-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
}

.family-title {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 20rpx;
}

.family-list {
	display: flex;
	gap: 24rpx;
}

.family-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 16rpx 32rpx;
	background: #E3F2FD;
	border-radius: 16rpx;
}

.family-avatar {
	font-size: 40rpx;
	margin-bottom: 8rpx;
}

.family-name {
	font-size: 26rpx;
	color: #2196F3;
}

.article-section {
	margin-bottom: 24rpx;
}

.section-header {
	margin-bottom: 20rpx;
}

.section-title {
	font-size: 34rpx;
	font-weight: bold;
	color: #333333;
}

.article-list {
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.article-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 24rpx;
	border-left: 8rpx solid transparent;
}

.article-card.unread {
	border-left-color: #2196F3;
	background: #F8FBFF;
}

.article-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 16rpx;
}

.from-info {
	display: flex;
	align-items: center;
}

.from-avatar {
	font-size: 32rpx;
	margin-right: 12rpx;
}

.from-name {
	font-size: 28rpx;
	color: #2196F3;
}

.article-time {
	font-size: 24rpx;
	color: #CCCCCC;
}

.article-body {
	display: flex;
	align-items: center;
	margin-bottom: 16rpx;
}

.article-cover {
	width: 100rpx;
	height: 100rpx;
	background: #E3F2FD;
	border-radius: 16rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 20rpx;
}

.cover-icon {
	font-size: 48rpx;
}

.article-info {
	flex: 1;
}

.article-title {
	display: block;
	font-size: 32rpx;
	color: #333333;
	font-weight: 500;
	margin-bottom: 8rpx;
}

.article-desc {
	display: block;
	font-size: 26rpx;
	color: #999999;
}

.article-footer {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-top: 16rpx;
	border-top: 2rpx solid #F5F5F5;
}

.read-status {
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

.read-status.read .status-text {
	color: #4CAF50;
}

.read-status.unread .status-text {
	color: #FF9800;
}

.read-btn {
	padding: 12rpx 32rpx;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border-radius: 30rpx;
	color: #FFFFFF;
	font-size: 26rpx;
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
	font-size: 32rpx;
	color: #666666;
	margin-bottom: 12rpx;
}

.empty-tip {
	font-size: 26rpx;
	color: #999999;
	text-align: center;
	padding: 0 40rpx;
}
</style>
