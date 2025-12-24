<template>
	<view class="elders-page">
		<elder-navbar title="我的家人" />
		
		<view class="elders-content">
			<!-- 添加按钮 -->
			<view class="add-section" @click="goBindElder">
				<text class="add-icon">➕</text>
				<text class="add-text">绑定新的家人</text>
			</view>
			
			<!-- 老人列表 -->
			<view class="elder-list">
				<view class="elder-card" v-for="elder in elders" :key="elder.id">
					<view class="elder-header">
						<view class="elder-avatar">{{ elder.avatar }}</view>
						<view class="elder-info">
							<text class="elder-name">{{ elder.nickname }}</text>
							<text class="elder-relation">{{ elder.relation }}</text>
						</view>
						<view class="elder-status" :class="elder.status">
							{{ getStatusText(elder.status) }}
						</view>
					</view>
					
					<view class="elder-detail">
						<view class="detail-item">
							<text class="detail-label">手机号</text>
							<text class="detail-value">{{ elder.phone }}</text>
						</view>
						<view class="detail-item">
							<text class="detail-label">绑定时间</text>
							<text class="detail-value">{{ elder.bindTime }}</text>
						</view>
						<view class="detail-item">
							<text class="detail-label">最近活跃</text>
							<text class="detail-value">{{ elder.lastActive }}</text>
						</view>
					</view>
					
					<view class="elder-stats">
						<view class="stat-item">
							<text class="stat-value">{{ elder.readCount }}</text>
							<text class="stat-label">已读文章</text>
						</view>
						<view class="stat-item">
							<text class="stat-value">{{ elder.testScore }}</text>
							<text class="stat-label">测试得分</text>
						</view>
						<view class="stat-item">
							<text class="stat-value">{{ elder.recommendCount }}</text>
							<text class="stat-label">收到推荐</text>
						</view>
					</view>
					
					<view class="elder-actions">
						<button class="action-btn" @click="callElder(elder)">
							<text class="btn-icon">📞</text>
							<text class="btn-text">拨打电话</text>
						</button>
						<button class="action-btn primary" @click="recommendArticle(elder)">
							<text class="btn-icon">📤</text>
							<text class="btn-text">推荐文章</text>
						</button>
						<button class="action-btn" @click="viewDetail(elder)">
							<text class="btn-icon">📊</text>
							<text class="btn-text">查看详情</text>
						</button>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			elders: [
				{
					id: 1,
					nickname: '爸爸',
					relation: '父亲',
					phone: '138****1234',
					avatar: '👴',
					status: 'safe',
					bindTime: '2024-01-15',
					lastActive: '10分钟前',
					readCount: 28,
					testScore: 85,
					recommendCount: 12
				},
				{
					id: 2,
					nickname: '妈妈',
					relation: '母亲',
					phone: '139****5678',
					avatar: '👵',
					status: 'safe',
					bindTime: '2024-01-15',
					lastActive: '1小时前',
					readCount: 35,
					testScore: 90,
					recommendCount: 15
				}
			]
		}
	},
	methods: {
		getStatusText(status) {
			const statusMap = {
				'safe': '状态正常',
				'warning': '需要关注',
				'danger': '可能遇险'
			}
			return statusMap[status] || '状态正常'
		},
		
		goBindElder() {
			uni.navigateTo({
				url: '/pages/family/elders/bind'
			})
		},
		
		callElder(elder) {
			uni.makePhoneCall({
				phoneNumber: elder.phone.replace(/\*/g, '0')
			})
		},
		
		recommendArticle(elder) {
			uni.navigateTo({
				url: '/pages/family/recommend/select?elderId=' + elder.id
			})
		},
		
		viewDetail(elder) {
			uni.navigateTo({
				url: '/pages/family/elders/detail?id=' + elder.id
			})
		}
	}
}
</script>

<style scoped>
.elders-page {
	min-height: 100vh;
	background: #F5F5F5;
}

.elders-content {
	padding: 24rpx 32rpx;
}

.add-section {
	display: flex;
	align-items: center;
	justify-content: center;
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
	border: 2rpx dashed #2196F3;
}

.add-icon {
	font-size: 36rpx;
	margin-right: 12rpx;
}

.add-text {
	font-size: 32rpx;
	color: #2196F3;
	font-weight: 500;
}

.elder-list {
	display: flex;
	flex-direction: column;
	gap: 24rpx;
}

.elder-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
}

.elder-header {
	display: flex;
	align-items: center;
	margin-bottom: 24rpx;
	padding-bottom: 24rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.elder-avatar {
	width: 100rpx;
	height: 100rpx;
	background: #E3F2FD;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 50rpx;
	margin-right: 20rpx;
}

.elder-info {
	flex: 1;
}

.elder-name {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
}

.elder-relation {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 4rpx;
}

.elder-status {
	padding: 8rpx 20rpx;
	border-radius: 20rpx;
	font-size: 24rpx;
}

.elder-status.safe {
	background: #E8F5E9;
	color: #4CAF50;
}

.elder-status.warning {
	background: #FFF3E0;
	color: #FF9800;
}

.elder-status.danger {
	background: #FFEBEE;
	color: #F44336;
}

.elder-detail {
	display: flex;
	flex-direction: column;
	gap: 12rpx;
	margin-bottom: 24rpx;
}

.detail-item {
	display: flex;
	justify-content: space-between;
}

.detail-label {
	font-size: 28rpx;
	color: #999999;
}

.detail-value {
	font-size: 28rpx;
	color: #333333;
}

.elder-stats {
	display: flex;
	justify-content: space-around;
	padding: 24rpx 0;
	margin-bottom: 24rpx;
	background: #F8FAFC;
	border-radius: 16rpx;
}

.stat-item {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.stat-value {
	font-size: 40rpx;
	font-weight: bold;
	color: #2196F3;
}

.stat-label {
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.elder-actions {
	display: flex;
	gap: 16rpx;
}

.action-btn {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 20rpx 0;
	background: #F5F5F5;
	border-radius: 16rpx;
	border: none;
}

.action-btn.primary {
	background: #E3F2FD;
}

.btn-icon {
	font-size: 36rpx;
	margin-bottom: 8rpx;
}

.btn-text {
	font-size: 24rpx;
	color: #666666;
}

.action-btn.primary .btn-text {
	color: #2196F3;
}
</style>
