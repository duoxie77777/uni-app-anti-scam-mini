<template>
	<view class="detail-page">
		<!-- 顶部 -->
		<view class="header">
			<view class="header-bg"></view>
			<view class="header-content">
				<view class="back-btn" @click="goBack">
					<text class="back-icon">‹</text>
				</view>
				<text class="header-title">家人详情</text>
			</view>
		</view>

		<!-- 用户信息 -->
		<view class="user-card">
			<view class="user-avatar">{{ elder.avatar }}</view>
			<view class="user-info">
				<text class="user-name">{{ elder.name }}</text>
				<text class="user-relation">{{ elder.relation }}</text>
			</view>
			<view class="user-status" :class="elder.status">
				<text class="status-dot"></text>
				<text class="status-text">{{ getStatusText(elder.status) }}</text>
			</view>
		</view>

		<!-- 联系方式 -->
		<view class="section">
			<text class="section-title">📞 联系方式</text>
			<view class="contact-card">
				<view class="contact-item">
					<text class="contact-label">手机号码</text>
					<text class="contact-value">{{ elder.phone }}</text>
					<button class="contact-btn" @click="callElder">拨打</button>
				</view>
				<view class="contact-item">
					<text class="contact-label">绑定时间</text>
					<text class="contact-value">{{ elder.bindTime }}</text>
				</view>
			</view>
		</view>

		<!-- 阅读记录 -->
		<view class="section">
			<text class="section-title">📖 阅读记录</text>
			<view class="record-list">
				<view class="record-item" v-for="item in readRecords" :key="item.id">
					<text class="record-icon">{{ item.icon }}</text>
					<view class="record-info">
						<text class="record-title">{{ item.title }}</text>
						<text class="record-time">{{ item.time }}</text>
					</view>
					<text class="record-status">{{ item.finished ? '已读完' : '阅读中' }}</text>
				</view>
			</view>
		</view>

		<!-- 测试记录 -->
		<view class="section">
			<text class="section-title">📝 测试记录</text>
			<view class="test-list">
				<view class="test-item" v-for="item in testRecords" :key="item.id">
					<view class="test-info">
						<text class="test-title">{{ item.title }}</text>
						<text class="test-time">{{ item.time }}</text>
					</view>
					<view class="test-score" :class="getScoreClass(item.score)">
						<text class="score-num">{{ item.score }}</text>
						<text class="score-text">分</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 操作按钮 -->
		<view class="action-section">
			<button class="action-btn primary" @click="recommendArticle">📤 推荐文章</button>
			<button class="action-btn" @click="unbindElder">解除绑定</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			elderId: '',
			elder: {
				id: 1,
				name: '爸爸',
				phone: '138****1234',
				avatar: '👴',
				status: 'safe',
				relation: '父亲',
				bindTime: '2024-01-15'
			},
			readRecords: [
				{ id: 1, icon: '📱', title: '电话诈骗防范指南', time: '今天 10:30', finished: true },
				{ id: 2, icon: '💰', title: '投资理财诈骗揭秘', time: '昨天 15:20', finished: true },
				{ id: 3, icon: '🏥', title: '保健品诈骗套路', time: '3天前', finished: false }
			],
			testRecords: [
				{ id: 1, title: '防诈知识测试', time: '今天 11:00', score: 85 },
				{ id: 2, title: '电话诈骗识别', time: '昨天 16:00', score: 90 },
				{ id: 3, title: '网络安全测试', time: '上周', score: 75 }
			]
		}
	},
	onLoad(options) {
		if (options.id) {
			this.elderId = options.id
			// 实际项目中这里应该根据id获取老人信息
		}
	},
	methods: {
		goBack() {
			uni.navigateBack()
		},
		getStatusText(status) {
			const map = {
				'safe': '状态正常',
				'warning': '需要关注',
				'danger': '可能遇险'
			}
			return map[status] || '状态正常'
		},
		getScoreClass(score) {
			if (score >= 80) return 'high'
			if (score >= 60) return 'medium'
			return 'low'
		},
		callElder() {
			uni.makePhoneCall({
				phoneNumber: this.elder.phone.replace(/\*/g, '0')
			})
		},
		recommendArticle() {
			uni.navigateTo({
				url: '/pages/family/recommend/select?elderId=' + this.elderId
			})
		},
		unbindElder() {
			uni.showModal({
				title: '解除绑定',
				content: `确定要解除与${this.elder.name}的绑定关系吗？`,
				confirmColor: '#FF4757',
				success: (res) => {
					if (res.confirm) {
						uni.showToast({ title: '已解除绑定', icon: 'success' })
						setTimeout(() => {
							uni.navigateBack()
						}, 1500)
					}
				}
			})
		}
	}
}
</script>

<style scoped>
.detail-page {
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

.user-card {
	display: flex;
	align-items: center;
	background: #FFFFFF;
	margin: -40rpx 32rpx 24rpx;
	padding: 32rpx;
	border-radius: 24rpx;
	box-shadow: 0 8rpx 40rpx rgba(0, 0, 0, 0.1);
	position: relative;
	z-index: 2;
}

.user-avatar {
	width: 100rpx;
	height: 100rpx;
	background: #E3F2FD;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 50rpx;
	margin-right: 24rpx;
}

.user-info {
	flex: 1;
}

.user-name {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
}

.user-relation {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 4rpx;
}

.user-status {
	display: flex;
	align-items: center;
	padding: 12rpx 20rpx;
	border-radius: 20rpx;
}

.user-status.safe {
	background: #E8FFE8;
}

.user-status.warning {
	background: #FFF4E8;
}

.user-status.danger {
	background: #FFE8E8;
}

.status-dot {
	width: 12rpx;
	height: 12rpx;
	border-radius: 50%;
	margin-right: 8rpx;
}

.user-status.safe .status-dot {
	background: #27AE60;
}

.user-status.warning .status-dot {
	background: #F39C12;
}

.user-status.danger .status-dot {
	background: #FF4757;
}

.status-text {
	font-size: 24rpx;
	color: #666666;
}

.section {
	padding: 0 32rpx 24rpx;
}

.section-title {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 16rpx;
}

.contact-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 8rpx 0;
}

.contact-item {
	display: flex;
	align-items: center;
	padding: 24rpx 28rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.contact-item:last-child {
	border-bottom: none;
}

.contact-label {
	font-size: 28rpx;
	color: #999999;
	width: 160rpx;
}

.contact-value {
	flex: 1;
	font-size: 30rpx;
	color: #333333;
}

.contact-btn {
	padding: 12rpx 32rpx;
	background: #2196F3;
	color: #FFFFFF;
	font-size: 26rpx;
	border-radius: 30rpx;
	border: none;
}

.record-list {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 8rpx 0;
}

.record-item {
	display: flex;
	align-items: center;
	padding: 24rpx 28rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.record-item:last-child {
	border-bottom: none;
}

.record-icon {
	font-size: 36rpx;
	margin-right: 20rpx;
}

.record-info {
	flex: 1;
}

.record-title {
	display: block;
	font-size: 28rpx;
	color: #333333;
}

.record-time {
	display: block;
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.record-status {
	font-size: 24rpx;
	color: #27AE60;
}

.test-list {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 8rpx 0;
}

.test-item {
	display: flex;
	align-items: center;
	padding: 24rpx 28rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.test-item:last-child {
	border-bottom: none;
}

.test-info {
	flex: 1;
}

.test-title {
	display: block;
	font-size: 28rpx;
	color: #333333;
}

.test-time {
	display: block;
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.test-score {
	display: flex;
	align-items: baseline;
	padding: 12rpx 20rpx;
	border-radius: 16rpx;
}

.test-score.high {
	background: #E8FFE8;
}

.test-score.medium {
	background: #FFF4E8;
}

.test-score.low {
	background: #FFE8E8;
}

.score-num {
	font-size: 36rpx;
	font-weight: bold;
}

.test-score.high .score-num {
	color: #27AE60;
}

.test-score.medium .score-num {
	color: #F39C12;
}

.test-score.low .score-num {
	color: #FF4757;
}

.score-text {
	font-size: 22rpx;
	color: #999999;
	margin-left: 4rpx;
}

.action-section {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	gap: 20rpx;
	padding: 24rpx 32rpx;
	padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
	background: #FFFFFF;
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.action-btn {
	flex: 1;
	height: 88rpx;
	background: #F5F5F5;
	color: #666666;
	font-size: 30rpx;
	border-radius: 44rpx;
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
}

.action-btn.primary {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
}
</style>
