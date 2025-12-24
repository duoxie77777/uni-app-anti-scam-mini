<template>
	<view class="family-home">
		<!-- 顶部背景 -->
		<view class="header-bg"></view>
		
		<!-- 用户信息 -->
		<view class="user-section">
			<view class="user-info">
				<view class="avatar">
					<view class="avatar-icon-family"></view>
				</view>
				<view class="user-detail">
					<text class="user-name">{{ userInfo.name || '子女用户' }}</text>
					<text class="user-role">守护家人 · 远离诈骗</text>
				</view>
			</view>
		</view>
		
		<!-- 绑定的老人 -->
		<view class="section">
			<view class="section-header">
				<text class="section-title">我的家人</text>
				<text class="section-more" @click="goBindElder">+ 绑定老人</text>
			</view>
			
			<view class="elder-list" v-if="elders.length > 0">
				<view class="elder-card" v-for="elder in elders" :key="elder.id" @click="viewElderDetail(elder)">
					<view class="elder-avatar">{{ elder.avatarText || '长' }}</view>
					<view class="elder-info">
						<text class="elder-name">{{ elder.name }}</text>
						<text class="elder-phone">{{ elder.phone }}</text>
						<view class="elder-status" :class="elder.status">
							<text class="status-dot"></text>
							<text class="status-text">{{ getStatusText(elder.status) }}</text>
						</view>
					</view>
					<view class="elder-actions">
						<view class="action-btn" @click.stop="callElder(elder)">
							<view class="action-icon-box icon-call"></view>
							<text class="action-text">拨打</text>
						</view>
						<view class="action-btn primary" @click.stop="recommendArticle(elder)">
							<view class="action-icon-box icon-send"></view>
							<text class="action-text">推荐</text>
						</view>
					</view>
				</view>
			</view>
			
			<view class="empty-tip" v-else>
				<view class="empty-icon-box"></view>
				<text class="empty-text">还没有绑定家人</text>
				<button class="bind-btn" @click="goBindElder">立即绑定老人</button>
			</view>
		</view>
		
		<!-- 防诈提醒 -->
		<view class="section">
			<view class="section-header">
				<text class="section-title">防诈提醒</text>
				<text class="section-more" @click="goReminders">查看全部 ></text>
			</view>
			
			<view class="reminder-list">
				<view class="reminder-item" v-for="reminder in reminders" :key="reminder.id">
					<view class="reminder-icon-box" :class="reminder.type"></view>
					<view class="reminder-content">
						<text class="reminder-title">{{ reminder.title }}</text>
						<text class="reminder-desc">{{ reminder.desc }}</text>
					</view>
					<text class="reminder-time">{{ reminder.time }}</text>
				</view>
			</view>
		</view>
		
		<!-- 热门防诈知识 -->
		<view class="section">
			<view class="section-header">
				<text class="section-title">热门知识</text>
				<text class="section-more" @click="goKnowledge">更多 ></text>
			</view>
			
			<view class="knowledge-list">
				<view class="knowledge-card" v-for="item in knowledgeList" :key="item.id" @click="viewKnowledge(item)">
					<view class="knowledge-cover" :class="'cover-' + item.type"></view>
					<view class="knowledge-info">
						<text class="knowledge-title">{{ item.title }}</text>
						<text class="knowledge-desc">{{ item.desc }}</text>
					</view>
					<button class="recommend-btn" @click.stop="recommendToAll(item)">推荐</button>
				</view>
			</view>
		</view>
		
		<!-- 底部TabBar -->
		<view class="tabbar">
			<view class="tabbar-item active">
				<view class="tabbar-icon-box icon-home"></view>
				<text class="tabbar-text">首页</text>
			</view>
			<view class="tabbar-item" @click="goElders">
				<view class="tabbar-icon-box icon-elder"></view>
				<text class="tabbar-text">家人</text>
			</view>
			<view class="tabbar-item" @click="goRecommend">
				<view class="tabbar-icon-box icon-recommend"></view>
				<text class="tabbar-text">推荐</text>
			</view>
			<view class="tabbar-item" @click="goProfile">
				<view class="tabbar-icon-box icon-user"></view>
				<text class="tabbar-text">我的</text>
			</view>
		</view>
	</view>
</template>

<script>
import { getUserInfo } from '@/utils/auth.js'

export default {
	data() {
		return {
			userInfo: {},
			elders: [
				{
					id: 1,
					name: '爸爸',
					phone: '138****1234',
					avatarText: '父',
					status: 'safe',
					relation: '父亲'
				},
				{
					id: 2,
					name: '妈妈',
					phone: '139****5678',
					avatarText: '母',
					status: 'safe',
					relation: '母亲'
				}
			],
			reminders: [
				{
					id: 1,
					type: 'warning',
					title: '爸爸收到可疑电话',
					desc: '来自陌生号码，已标记为疑似诈骗',
					time: '10分钟前'
				},
				{
					id: 2,
					type: 'read',
					title: '妈妈阅读了防诈文章',
					desc: '《如何识别冒充公检法诈骗》',
					time: '1小时前'
				},
				{
					id: 3,
					type: 'success',
					title: '爸爸完成防诈测试',
					desc: '得分85分，防诈意识良好',
					time: '昨天'
				}
			],
			knowledgeList: [
				{
					id: 1,
					type: 'phone',
					title: '电话诈骗防范指南',
					desc: '识别各类电话诈骗的方法和技巧'
				},
				{
					id: 2,
					type: 'money',
					title: '投资理财诈骗揭秘',
					desc: '高收益背后的陷阱，老年人必读'
				},
				{
					id: 3,
					type: 'health',
					title: '保健品诈骗套路',
					desc: '免费体检、神药推销的真相'
				}
			]
		}
	},
	onLoad() {
		this.userInfo = getUserInfo() || {}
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
		
		viewElderDetail(elder) {
			uni.navigateTo({
				url: '/pages/family/elders/detail?id=' + elder.id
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
		
		recommendToAll(item) {
			uni.showModal({
				title: '推荐给家人',
				content: `确定要将《${item.title}》推荐给所有绑定的家人吗？`,
				confirmText: '确定推荐',
				confirmColor: '#2196F3',
				success: (res) => {
					if (res.confirm) {
						uni.showToast({
							title: '推荐成功',
							icon: 'success'
						})
					}
				}
			})
		},
		
		goReminders() {
			uni.navigateTo({
				url: '/pages/family/home/reminders'
			})
		},
		
		goKnowledge() {
			uni.navigateTo({
				url: '/pages/elder/knowledge/knowledge'
			})
		},
		
		viewKnowledge(item) {
			uni.navigateTo({
				url: '/pages/elder/knowledge/detail?id=' + item.id
			})
		},
		
		goElders() {
			uni.navigateTo({
				url: '/pages/family/elders/list'
			})
		},
		
		goRecommend() {
			uni.navigateTo({
				url: '/pages/family/recommend/history'
			})
		},
		
		goProfile() {
			uni.navigateTo({
				url: '/pages/family/profile/profile'
			})
		}
	}
}
</script>

<style scoped>
.family-home {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 180rpx;
}

.header-bg {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	height: 320rpx;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border-radius: 0 0 60rpx 60rpx;
}

.user-section {
	position: relative;
	z-index: 1;
	padding: 60rpx 32rpx 32rpx;
}

.user-info {
	display: flex;
	align-items: center;
}

.avatar {
	width: 120rpx;
	height: 120rpx;
	background: rgba(255, 255, 255, 0.3);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 24rpx;
}

.avatar-icon-family {
	width: 60rpx;
	height: 60rpx;
	position: relative;
}

.avatar-icon-family::before {
	content: '';
	position: absolute;
	top: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 20rpx;
	height: 20rpx;
	background: #fff;
	border-radius: 50%;
}

.avatar-icon-family::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 50rpx;
	height: 30rpx;
	background: #fff;
	border-radius: 25rpx 25rpx 0 0;
}

.user-detail {
	display: flex;
	flex-direction: column;
}

.user-name {
	font-size: 40rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.user-role {
	font-size: 26rpx;
	color: rgba(255, 255, 255, 0.9);
	margin-top: 8rpx;
}

.section {
	margin: 24rpx 32rpx;
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
}

.section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 24rpx;
}

.section-title {
	font-size: 34rpx;
	font-weight: bold;
	color: #333333;
}

.section-more {
	font-size: 28rpx;
	color: #2196F3;
}

.elder-list {
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.elder-card {
	display: flex;
	align-items: center;
	padding: 24rpx;
	background: #F8FAFC;
	border-radius: 16rpx;
}

.elder-avatar {
	width: 80rpx;
	height: 80rpx;
	background: #E3F2FD;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
	font-weight: bold;
	color: #2196F3;
	margin-right: 20rpx;
}

.elder-info {
	flex: 1;
}

.elder-name {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
}

.elder-phone {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 4rpx;
}

.elder-status {
	display: flex;
	align-items: center;
	margin-top: 8rpx;
}

.status-dot {
	width: 12rpx;
	height: 12rpx;
	border-radius: 50%;
	margin-right: 8rpx;
}

.elder-status.safe .status-dot {
	background: #4CAF50;
}

.elder-status.warning .status-dot {
	background: #FF9800;
}

.elder-status.danger .status-dot {
	background: #F44336;
}

.status-text {
	font-size: 24rpx;
	color: #666666;
}

.elder-actions {
	display: flex;
	gap: 16rpx;
}

.action-btn {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 12rpx 20rpx;
	background: #F0F0F0;
	border-radius: 12rpx;
}

.action-btn.primary {
	background: #E3F2FD;
}

.action-icon-box {
	width: 32rpx;
	height: 32rpx;
	position: relative;
}

.icon-call::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%) rotate(-30deg);
	width: 24rpx;
	height: 24rpx;
	border: 3rpx solid #666;
	border-radius: 6rpx 6rpx 12rpx 6rpx;
}

.icon-send::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 0;
	height: 0;
	border-left: 12rpx solid #2196F3;
	border-top: 8rpx solid transparent;
	border-bottom: 8rpx solid transparent;
}

.icon-send::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 4rpx;
	transform: translateY(-50%);
	width: 12rpx;
	height: 3rpx;
	background: #2196F3;
}

.action-text {
	font-size: 22rpx;
	color: #666666;
	margin-top: 4rpx;
}

.action-btn.primary .action-text {
	color: #2196F3;
}

.empty-tip {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 40rpx 0;
}

.empty-icon-box {
	width: 120rpx;
	height: 120rpx;
	border: 4rpx dashed #ccc;
	border-radius: 50%;
	margin-bottom: 16rpx;
	position: relative;
}

.empty-icon-box::before {
	content: '+';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	font-size: 60rpx;
	color: #ccc;
}

.empty-text {
	font-size: 28rpx;
	color: #999999;
	margin-bottom: 24rpx;
}

.bind-btn {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
	font-size: 30rpx;
	padding: 20rpx 60rpx;
	border-radius: 40rpx;
	border: none;
}

.reminder-list {
	display: flex;
	flex-direction: column;
	gap: 16rpx;
}

.reminder-item {
	display: flex;
	align-items: center;
	padding: 20rpx;
	background: #F8FAFC;
	border-radius: 12rpx;
}

.reminder-icon-box {
	width: 36rpx;
	height: 36rpx;
	margin-right: 16rpx;
	border-radius: 50%;
	position: relative;
}

.reminder-icon-box.warning {
	background: #FFF3E0;
}

.reminder-icon-box.warning::before {
	content: '!';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	font-size: 24rpx;
	font-weight: bold;
	color: #FF9800;
}

.reminder-icon-box.read {
	background: #E3F2FD;
}

.reminder-icon-box.read::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 16rpx;
	height: 20rpx;
	border: 3rpx solid #2196F3;
	border-radius: 2rpx;
}

.reminder-icon-box.success {
	background: #E8F5E9;
}

.reminder-icon-box.success::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-60%, -50%) rotate(-45deg);
	width: 14rpx;
	height: 8rpx;
	border-left: 3rpx solid #4CAF50;
	border-bottom: 3rpx solid #4CAF50;
}

.reminder-content {
	flex: 1;
}

.reminder-title {
	display: block;
	font-size: 28rpx;
	color: #333333;
	font-weight: 500;
}

.reminder-desc {
	display: block;
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.reminder-time {
	font-size: 24rpx;
	color: #CCCCCC;
}

.knowledge-list {
	display: flex;
	flex-direction: column;
	gap: 16rpx;
}

.knowledge-card {
	display: flex;
	align-items: center;
	padding: 20rpx;
	background: #F8FAFC;
	border-radius: 12rpx;
}

.knowledge-cover {
	width: 80rpx;
	height: 80rpx;
	border-radius: 12rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 20rpx;
	position: relative;
}

.cover-phone {
	background: #E3F2FD;
}

.cover-phone::before {
	content: '';
	width: 28rpx;
	height: 44rpx;
	border: 3rpx solid #2196F3;
	border-radius: 6rpx;
}

.cover-money {
	background: #FFF3E0;
}

.cover-money::before {
	content: '¥';
	font-size: 32rpx;
	font-weight: bold;
	color: #FF9800;
}

.cover-health {
	background: #FCE4EC;
}

.cover-health::before {
	content: '+';
	font-size: 36rpx;
	font-weight: bold;
	color: #E91E63;
}

.knowledge-info {
	flex: 1;
}

.knowledge-title {
	display: block;
	font-size: 28rpx;
	color: #333333;
	font-weight: 500;
}

.knowledge-desc {
	display: block;
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.recommend-btn {
	background: #2196F3;
	color: #FFFFFF;
	font-size: 24rpx;
	padding: 12rpx 24rpx;
	border-radius: 20rpx;
	border: none;
}

/* TabBar */
.tabbar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	height: 120rpx;
	background: #FFFFFF;
	display: flex;
	align-items: center;
	justify-content: space-around;
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
	padding-bottom: env(safe-area-inset-bottom);
}

.tabbar-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 16rpx 32rpx;
}

.tabbar-icon-box {
	width: 44rpx;
	height: 44rpx;
	margin-bottom: 4rpx;
	position: relative;
}

/* 首页图标 */
.icon-home::before {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 32rpx;
	height: 20rpx;
	border: 3rpx solid #999;
	border-top: none;
}

.icon-home::after {
	content: '';
	position: absolute;
	top: 4rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 0;
	height: 0;
	border-left: 20rpx solid transparent;
	border-right: 20rpx solid transparent;
	border-bottom: 16rpx solid #999;
}

.tabbar-item.active .icon-home::before {
	border-color: #2196F3;
}

.tabbar-item.active .icon-home::after {
	border-bottom-color: #2196F3;
}

/* 家人图标 */
.icon-elder::before {
	content: '';
	position: absolute;
	top: 4rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 18rpx;
	height: 18rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.icon-elder::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 32rpx;
	height: 16rpx;
	border: 3rpx solid #999;
	border-bottom: none;
	border-radius: 16rpx 16rpx 0 0;
}

.tabbar-item.active .icon-elder::before,
.tabbar-item.active .icon-elder::after {
	border-color: #2196F3;
}

/* 推荐图标 */
.icon-recommend::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 0;
	height: 0;
	border-left: 16rpx solid #999;
	border-top: 10rpx solid transparent;
	border-bottom: 10rpx solid transparent;
}

.icon-recommend::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 6rpx;
	transform: translateY(-50%);
	width: 16rpx;
	height: 4rpx;
	background: #999;
}

.tabbar-item.active .icon-recommend::before {
	border-left-color: #2196F3;
}

.tabbar-item.active .icon-recommend::after {
	background: #2196F3;
}

/* 我的图标 */
.icon-user::before {
	content: '';
	position: absolute;
	top: 4rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 16rpx;
	height: 16rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.icon-user::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 30rpx;
	height: 14rpx;
	border: 3rpx solid #999;
	border-bottom: none;
	border-radius: 15rpx 15rpx 0 0;
}

.tabbar-item.active .icon-user::before,
.tabbar-item.active .icon-user::after {
	border-color: #2196F3;
}

.tabbar-text {
	font-size: 24rpx;
	color: #999999;
}

.tabbar-item.active .tabbar-text {
	color: #2196F3;
	font-weight: bold;
}
</style>
