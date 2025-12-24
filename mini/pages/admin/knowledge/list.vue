<template>
	<view class="knowledge-page">
		<!-- 顶部 -->
		<view class="header">
			<view class="header-bg"></view>
			<view class="header-content">
				<text class="header-title">知识审核</text>
				<view class="filter-tabs">
					<text class="tab-item" :class="{ active: currentTab === 'all' }" @click="switchTab('all')">全部</text>
					<text class="tab-item" :class="{ active: currentTab === 'pending' }" @click="switchTab('pending')">待审核</text>
					<text class="tab-item" :class="{ active: currentTab === 'approved' }" @click="switchTab('approved')">已通过</text>
				</view>
			</view>
		</view>

		<!-- 知识列表 -->
		<view class="knowledge-list">
			<view class="knowledge-card" v-for="item in filteredList" :key="item.id">
				<view class="card-header">
					<view class="status-tag" :class="item.status">
						{{ getStatusText(item.status) }}
					</view>
					<text class="card-time">{{ item.time }}</text>
				</view>
				<view class="card-body">
					<text class="card-icon">{{ item.icon }}</text>
					<view class="card-info">
						<text class="card-title">{{ item.title }}</text>
						<text class="card-desc">{{ item.desc }}</text>
						<view class="card-meta">
							<text class="meta-item">👁️ {{ item.views }}</text>
							<text class="meta-item">👍 {{ item.likes }}</text>
						</view>
					</view>
				</view>
				<view class="card-actions" v-if="item.status === 'pending'">
					<button class="action-btn reject" @click="rejectItem(item)">驳回</button>
					<button class="action-btn approve" @click="approveItem(item)">通过</button>
				</view>
			</view>
		</view>

		<!-- 添加按钮 -->
		<view class="add-btn" @click="addKnowledge">
			<text class="add-icon">+</text>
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
			currentTab: 'all',
			knowledgeList: [
				{
					id: 1,
					icon: '📱',
					title: '电话诈骗防范指南',
					desc: '详细介绍各类电话诈骗的识别方法和防范技巧',
					views: 1256,
					likes: 89,
					time: '今天 10:30',
					status: 'pending'
				},
				{
					id: 2,
					icon: '💰',
					title: '投资理财诈骗揭秘',
					desc: '揭露高收益投资背后的骗局，保护老年人财产安全',
					views: 2341,
					likes: 156,
					time: '昨天 15:20',
					status: 'approved'
				},
				{
					id: 3,
					icon: '🏥',
					title: '保健品诈骗套路大全',
					desc: '免费体检、神药推销的真相，教您识别虚假保健品',
					views: 1892,
					likes: 123,
					time: '3天前',
					status: 'approved'
				},
				{
					id: 4,
					icon: '👮',
					title: '冒充公检法诈骗识别',
					desc: '公检法机关绝不会电话办案，教您识别冒充诈骗',
					views: 0,
					likes: 0,
					time: '今天 09:15',
					status: 'pending'
				}
			]
		}
	},
	computed: {
		filteredList() {
			if (this.currentTab === 'all') {
				return this.knowledgeList
			}
			return this.knowledgeList.filter(item => item.status === this.currentTab)
		}
	},
	methods: {
		switchTab(tab) {
			this.currentTab = tab
		},
		getStatusText(status) {
			const map = {
				'pending': '待审核',
				'approved': '已通过',
				'rejected': '已驳回'
			}
			return map[status] || status
		},
		approveItem(item) {
			uni.showModal({
				title: '审核通过',
				content: `确定通过《${item.title}》的审核？`,
				success: (res) => {
					if (res.confirm) {
						item.status = 'approved'
						uni.showToast({ title: '审核通过', icon: 'success' })
					}
				}
			})
		},
		rejectItem(item) {
			uni.showModal({
				title: '驳回文章',
				content: `确定驳回《${item.title}》？`,
				success: (res) => {
					if (res.confirm) {
						item.status = 'rejected'
						uni.showToast({ title: '已驳回', icon: 'none' })
					}
				}
			})
		},
		addKnowledge() {
			uni.showToast({ title: '功能开发中', icon: 'none' })
		},
		goPage(url) {
			uni.redirectTo({ url })
		}
	}
}
</script>

<style scoped>
.knowledge-page {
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

.knowledge-list {
	padding: 32rpx;
}

.knowledge-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 28rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.card-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20rpx;
}

.status-tag {
	padding: 8rpx 20rpx;
	font-size: 24rpx;
	border-radius: 20rpx;
}

.status-tag.pending {
	background: #FFF4E8;
	color: #F39C12;
}

.status-tag.approved {
	background: #E8FFE8;
	color: #27AE60;
}

.status-tag.rejected {
	background: #FFE8E8;
	color: #FF4757;
}

.card-time {
	font-size: 24rpx;
	color: #999999;
}

.card-body {
	display: flex;
}

.card-icon {
	width: 100rpx;
	height: 100rpx;
	background: #E3F2FD;
	border-radius: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 48rpx;
	margin-right: 24rpx;
}

.card-info {
	flex: 1;
}

.card-title {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 8rpx;
}

.card-desc {
	display: block;
	font-size: 26rpx;
	color: #666666;
	line-height: 1.5;
	margin-bottom: 12rpx;
}

.card-meta {
	display: flex;
	gap: 24rpx;
}

.meta-item {
	font-size: 24rpx;
	color: #999999;
}

.card-actions {
	display: flex;
	gap: 20rpx;
	margin-top: 20rpx;
	padding-top: 20rpx;
	border-top: 2rpx solid #F5F5F5;
}

.action-btn {
	flex: 1;
	height: 72rpx;
	font-size: 28rpx;
	border-radius: 36rpx;
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
}

.action-btn.approve {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
}

.action-btn.reject {
	background: #F5F5F5;
	color: #666666;
}

.add-btn {
	position: fixed;
	right: 40rpx;
	bottom: 200rpx;
	width: 100rpx;
	height: 100rpx;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 8rpx 30rpx rgba(33, 150, 243, 0.4);
}

.add-icon {
	font-size: 56rpx;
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
