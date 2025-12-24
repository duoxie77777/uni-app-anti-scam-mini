<template>
	<view class="help-page">
		<!-- 顶部 -->
		<view class="header">
			<view class="header-bg"></view>
			<view class="header-content">
				<text class="header-title">求助管理</text>
				<view class="filter-tabs">
					<text class="tab-item" :class="{ active: currentTab === 'all' }" @click="switchTab('all')">全部</text>
					<text class="tab-item" :class="{ active: currentTab === 'pending' }" @click="switchTab('pending')">待处理</text>
					<text class="tab-item" :class="{ active: currentTab === 'resolved' }" @click="switchTab('resolved')">已处理</text>
				</view>
			</view>
		</view>

		<!-- 求助列表 -->
		<view class="help-list">
			<view class="help-card" v-for="item in filteredList" :key="item.id" @click="viewDetail(item)">
				<view class="help-header">
					<view class="help-status" :class="item.status">
						{{ item.status === 'pending' ? '待处理' : '已处理' }}
					</view>
					<text class="help-time">{{ item.time }}</text>
				</view>
				<view class="help-body">
					<view class="user-info">
						<text class="user-avatar">{{ item.avatar }}</text>
						<view class="user-detail">
							<text class="user-name">{{ item.name }}</text>
							<text class="user-phone">{{ item.phone }}</text>
						</view>
					</view>
					<text class="help-content">{{ item.content }}</text>
					<view class="help-type">
						<text class="type-tag">{{ item.type }}</text>
					</view>
				</view>
				<view class="help-actions" v-if="item.status === 'pending'">
					<button class="action-btn" @click.stop="handleHelp(item)">立即处理</button>
					<button class="action-btn call" @click.stop="callUser(item)">📞 回拨</button>
				</view>
			</view>
		</view>

		<!-- 空状态 -->
		<view class="empty-state" v-if="filteredList.length === 0">
			<text class="empty-icon">📭</text>
			<text class="empty-text">暂无求助记录</text>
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
			<view class="tabbar-item active">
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
			currentTab: 'all',
			helpList: [
				{
					id: 1,
					name: '张阿姨',
					phone: '138****1234',
					avatar: '👵',
					content: '接到自称银行工作人员的电话，说我银行卡有异常，让我转账到安全账户',
					type: '电话诈骗',
					time: '10分钟前',
					status: 'pending'
				},
				{
					id: 2,
					name: '李大爷',
					phone: '139****5678',
					avatar: '👴',
					content: '收到中奖短信，说中了100万，需要先交税才能领奖',
					type: '短信诈骗',
					time: '30分钟前',
					status: 'pending'
				},
				{
					id: 3,
					name: '王奶奶',
					phone: '137****9012',
					avatar: '👵',
					content: '有人上门推销保健品，说能治百病',
					type: '推销诈骗',
					time: '1小时前',
					status: 'resolved'
				},
				{
					id: 4,
					name: '赵大爷',
					phone: '136****3456',
					avatar: '👴',
					content: '接到电话说孙子出车祸了，需要立即汇款',
					type: '冒充亲友',
					time: '2小时前',
					status: 'resolved'
				}
			]
		}
	},
	computed: {
		filteredList() {
			if (this.currentTab === 'all') {
				return this.helpList
			}
			return this.helpList.filter(item => item.status === this.currentTab)
		}
	},
	methods: {
		switchTab(tab) {
			this.currentTab = tab
		},
		viewDetail(item) {
			uni.showModal({
				title: '求助详情',
				content: `${item.name}（${item.phone}）\n\n${item.content}\n\n类型：${item.type}\n时间：${item.time}`,
				showCancel: false
			})
		},
		handleHelp(item) {
			uni.showModal({
				title: '处理求助',
				content: `确定将${item.name}的求助标记为已处理？`,
				success: (res) => {
					if (res.confirm) {
						item.status = 'resolved'
						uni.showToast({ title: '处理成功', icon: 'success' })
					}
				}
			})
		},
		callUser(item) {
			uni.makePhoneCall({
				phoneNumber: item.phone.replace(/\*/g, '0')
			})
		},
		goPage(url) {
			uni.redirectTo({ url })
		}
	}
}
</script>

<style scoped>
.help-page {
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
	height: 280rpx;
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

.filter-tabs {
	display: flex;
	background: rgba(255, 255, 255, 0.2);
	border-radius: 40rpx;
	padding: 8rpx;
}

.tab-item {
	flex: 1;
	text-align: center;
	padding: 20rpx;
	font-size: 28rpx;
	color: rgba(255, 255, 255, 0.8);
	border-radius: 32rpx;
}

.tab-item.active {
	background: #FFFFFF;
	color: #2196F3;
	font-weight: bold;
}

.help-list {
	padding: 32rpx;
}

.help-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 28rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.help-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20rpx;
}

.help-status {
	padding: 8rpx 20rpx;
	font-size: 24rpx;
	border-radius: 20rpx;
}

.help-status.pending {
	background: #FFE8E8;
	color: #FF4757;
}

.help-status.resolved {
	background: #E8FFE8;
	color: #27AE60;
}

.help-time {
	font-size: 24rpx;
	color: #999999;
}

.user-info {
	display: flex;
	align-items: center;
	margin-bottom: 16rpx;
}

.user-avatar {
	width: 80rpx;
	height: 80rpx;
	background: #E3F2FD;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 40rpx;
	margin-right: 20rpx;
}

.user-name {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
}

.user-phone {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 4rpx;
}

.help-content {
	display: block;
	font-size: 28rpx;
	color: #666666;
	line-height: 1.6;
	margin-bottom: 16rpx;
}

.type-tag {
	display: inline-block;
	padding: 8rpx 20rpx;
	background: #E3F2FD;
	color: #2196F3;
	font-size: 24rpx;
	border-radius: 20rpx;
}

.help-actions {
	display: flex;
	gap: 20rpx;
	margin-top: 20rpx;
	padding-top: 20rpx;
	border-top: 2rpx solid #F5F5F5;
}

.action-btn {
	flex: 1;
	height: 72rpx;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
	font-size: 28rpx;
	border-radius: 36rpx;
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
}

.action-btn.call {
	background: #FFFFFF;
	color: #2196F3;
	border: 2rpx solid #2196F3;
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
