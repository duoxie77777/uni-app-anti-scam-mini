<template>
	<view class="elder-home">
		<!-- 顶部问候 -->
		<view class="home-header">
			<view class="header-bg"></view>
			<view class="header-content">
				<view class="greeting">
					<text class="greeting-text">{{ greeting }}，{{ userName }}</text>
					<text class="greeting-tip">今天也要提高警惕哦~</text>
				</view>
				<view class="header-right" @click="goProfile">
					<view class="avatar-icon"></view>
				</view>
			</view>
		</view>

		<!-- 一键求助按钮 -->
		<view class="sos-section">
			<view class="sos-card">
				<view class="sos-info">
					<text class="sos-title">遇到诈骗？</text>
					<text class="sos-desc">点击右侧按钮立即求助</text>
				</view>
				<sos-button @sos="handleSOS" />
			</view>
		</view>

		<!-- 快捷功能 -->
		<view class="quick-actions">
		<view class="action-item" @click="goKnowledge">
			<view class="action-icon-wrapper" style="background: #E3F2FD;">
				<view class="action-icon icon-book"></view>
			</view>
			<text class="action-text">防诈知识</text>
		</view>
		<view class="action-item" @click="goFamilyRecommend">
			<view class="action-icon-wrapper" style="background: #E8F5E9;">
				<view class="action-icon icon-heart"></view>
			</view>
			<text class="action-text">子女推荐</text>
			<view class="action-badge" v-if="familyRecommendCount > 0">{{ familyRecommendCount }}</view>
		</view>
		<view class="action-item" @click="goTest">
			<view class="action-icon-wrapper" style="background: #FFF3E0;">
				<view class="action-icon icon-test"></view>
			</view>
			<text class="action-text">防诈自测</text>
		</view>
		<view class="action-item" @click="goPhones">
			<view class="action-icon-wrapper" style="background: #F3E5F5;">
				<view class="action-icon icon-phone"></view>
			</view>
			<text class="action-text">常用电话</text>
		</view>
		</view>

		<!-- 子女推荐 -->
		<view class="family-section" v-if="familyRecommends.length > 0">
			<view class="section-header">
				<text class="section-title">子女推荐</text>
				<text class="section-more" @click="goFamilyRecommend">查看全部 ›</text>
			</view>
			<view class="family-list">
				<view class="family-item" v-for="(item, index) in familyRecommends" :key="index" @click="viewFamilyRecommend(item)">
					<view class="family-avatar">{{ item.fromAvatar }}</view>
					<view class="family-content">
						<text class="family-from">{{ item.fromName }}推荐给您</text>
						<text class="family-title">{{ item.title }}</text>
					</view>
					<view class="family-badge" v-if="!item.read">未读</view>
				</view>
			</view>
		</view>

		<!-- 防诈提醒 -->
		<view class="remind-section">
			<view class="section-header">
				<text class="section-title">防诈提醒</text>
			</view>
			<view class="remind-list">
				<view class="remind-item" v-for="(item, index) in reminds" :key="index" @click="showRemind(item)">
					<view class="remind-badge" v-if="!item.read"></view>
					<view class="remind-icon-box" :class="item.type"></view>
					<view class="remind-content">
						<text class="remind-title">{{ item.title }}</text>
						<text class="remind-time">{{ item.time }}</text>
					</view>
					<text class="remind-arrow">›</text>
				</view>
			</view>
		</view>

		<!-- 热门知识 -->
		<view class="knowledge-section">
			<view class="section-header">
				<text class="section-title">热门知识</text>
				<text class="section-more" @click="goKnowledge">查看更多 ›</text>
			</view>
			<view class="knowledge-list">
				<view class="knowledge-item" v-for="(item, index) in hotKnowledge" :key="index" @click="goKnowledgeDetail(item)">
					<view class="knowledge-cover" :class="'cover-' + item.type"></view>
					<view class="knowledge-info">
						<text class="knowledge-title">{{ item.title }}</text>
						<text class="knowledge-views">{{ item.views }}人已学习</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 底部安全提示 -->
		<view class="safety-tips">
			<view class="tips-icon-box"></view>
			<text class="tips-text">记住：不轻信、不转账、多核实！</text>
		</view>

		<!-- 底部导航 -->
		<elder-tabbar :tabs="tabList" :currentIndex="0" />
	</view>
</template>

<script>
import { getUserInfo } from '@/utils/auth.js'

export default {
	data() {
		return {
			userName: '用户',
			familyRecommendCount: 2,
			familyRecommends: [
				{ id: 1, fromName: '儿子', fromAvatar: '子', title: '电话诈骗防范指南', read: false },
				{ id: 2, fromName: '女儿', fromAvatar: '女', title: '投资理财诈骗揭秘', read: false }
			],
			reminds: [
				{ type: 'warning', title: '子女提醒：近期电信诈骗高发，请注意防范', time: '今天 10:30', read: false },
				{ type: 'notice', title: '社区通知：明天下午有防诈宣传活动', time: '昨天', read: true }
			],
			hotKnowledge: [
				{ id: 1, type: 'phone', title: '如何识别假冒客服电话', views: 3256 },
				{ id: 2, type: 'card', title: '银行卡安全使用指南', views: 2891 },
				{ id: 3, type: 'package', title: '快递诈骗常见套路揭秘', views: 2654 }
			],
			tabList: [
				{ icon: 'home', text: '首页', url: '/pages/elder/home/home' },
				{ icon: 'book', text: '知识', url: '/pages/elder/knowledge/knowledge' },
				{ icon: 'case', text: '案例', url: '/pages/elder/cases/cases' },
				{ icon: 'user', text: '我的', url: '/pages/elder/profile/profile' }
			]
		}
	},
	computed: {
		greeting() {
			const hour = new Date().getHours()
			if (hour < 6) return '夜深了'
			if (hour < 9) return '早上好'
			if (hour < 12) return '上午好'
			if (hour < 14) return '中午好'
			if (hour < 18) return '下午好'
			return '晚上好'
		}
	},
	onShow() {
		const userInfo = getUserInfo()
		if (userInfo && userInfo.name) {
			this.userName = userInfo.name
		}
	},
	methods: {
		handleSOS() {
			console.log('发起求助')
		},
		goProfile() {
			uni.redirectTo({
				url: '/pages/elder/profile/profile'
			})
		},
		goKnowledge() {
			uni.redirectTo({
				url: '/pages/elder/knowledge/knowledge'
			})
		},
		goCases() {
			uni.redirectTo({
				url: '/pages/elder/cases/cases'
			})
		},
		goTest() {
			uni.navigateTo({
				url: '/pages/elder/test/test'
			})
		},
		goPhones() {
			uni.navigateTo({
				url: '/pages/elder/phones/phones'
			})
		},
		goFamilyRecommend() {
			uni.navigateTo({
				url: '/pages/elder/recommend/list'
			})
		},
		viewFamilyRecommend(item) {
			item.read = true
			this.familyRecommendCount = this.familyRecommends.filter(r => !r.read).length
			uni.navigateTo({
				url: '/pages/elder/knowledge/detail?id=' + item.id
			})
		},
		goKnowledgeDetail(item) {
			uni.navigateTo({
				url: '/pages/elder/knowledge/detail?id=' + item.id
			})
		},
		showRemind(item) {
			uni.showModal({
				title: '防诈提醒',
				content: item.title,
				showCancel: false,
				confirmText: '我知道了'
			})
			item.read = true
		}
	}
}
</script>

<style scoped>
.elder-home {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 180rpx;
}

.home-header {
	position: relative;
	height: 280rpx;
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

.header-content {
	position: relative;
	z-index: 1;
	display: flex;
	justify-content: space-between;
	align-items: flex-start;
	padding: 80rpx 40rpx 0;
}

.greeting-text {
	display: block;
	font-size: 44rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.greeting-tip {
	display: block;
	font-size: 28rpx;
	color: rgba(255, 255, 255, 0.9);
	margin-top: 12rpx;
}

.avatar-icon {
	width: 80rpx;
	height: 80rpx;
	background: rgba(255, 255, 255, 0.3);
	border-radius: 50%;
	position: relative;
}

.avatar-icon::before {
	content: '';
	position: absolute;
	top: 20rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 24rpx;
	height: 24rpx;
	background: #fff;
	border-radius: 50%;
}

.avatar-icon::after {
	content: '';
	position: absolute;
	bottom: 12rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 40rpx;
	height: 20rpx;
	background: #fff;
	border-radius: 20rpx 20rpx 0 0;
}

.sos-section {
	padding: 0 32rpx;
	margin-top: -40rpx;
	position: relative;
	z-index: 2;
}

.sos-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	box-shadow: 0 8rpx 40rpx rgba(33, 150, 243, 0.15);
}

.sos-title {
	display: block;
	font-size: 38rpx;
	font-weight: bold;
	color: #333333;
}

.sos-desc {
	display: block;
	font-size: 28rpx;
	color: #999999;
	margin-top: 8rpx;
}

.quick-actions {
	display: flex;
	justify-content: space-between;
	padding: 40rpx 32rpx;
}

.action-item {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.action-icon-wrapper {
	width: 120rpx;
	height: 120rpx;
	border-radius: 28rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 16rpx;
}

.action-icon {
	width: 48rpx;
	height: 48rpx;
	position: relative;
}

.icon-book::before,
.icon-book::after {
	content: '';
	position: absolute;
}

.icon-book::before {
	width: 100%;
	height: 100%;
	border: 4rpx solid #2196F3;
	border-radius: 4rpx 8rpx 8rpx 4rpx;
	background: linear-gradient(90deg, #2196F3 30%, transparent 30%);
}

.icon-heart {
	background: #4CAF50;
	width: 48rpx;
	height: 44rpx;
	position: relative;
	transform: rotate(-45deg);
	border-radius: 0 0 0 8rpx;
}

.icon-heart::before,
.icon-heart::after {
	content: '';
	position: absolute;
	width: 48rpx;
	height: 44rpx;
	background: #4CAF50;
	border-radius: 50%;
}

.icon-heart::before {
	top: -22rpx;
	left: 0;
}

.icon-heart::after {
	left: 22rpx;
	top: 0;
}

.icon-test {
	border: 4rpx solid #FF9800;
	border-radius: 4rpx;
	width: 40rpx;
	height: 48rpx;
}

.icon-test::before {
	content: '';
	position: absolute;
	top: 12rpx;
	left: 8rpx;
	width: 20rpx;
	height: 4rpx;
	background: #FF9800;
	box-shadow: 0 10rpx 0 #FF9800, 0 20rpx 0 #FF9800;
}

.icon-phone {
	width: 28rpx;
	height: 48rpx;
	border: 4rpx solid #9C27B0;
	border-radius: 6rpx;
}

.icon-phone::after {
	content: '';
	position: absolute;
	bottom: 6rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 12rpx;
	height: 12rpx;
	border: 3rpx solid #9C27B0;
	border-radius: 50%;
}

.action-text {
	font-size: 28rpx;
	color: #333333;
	font-weight: 500;
}

.remind-section,
.knowledge-section {
	padding: 0 32rpx;
	margin-bottom: 32rpx;
}

.section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 24rpx;
}

.section-title {
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
}

.section-more {
	font-size: 28rpx;
	color: #2196F3;
}

.remind-list {
	background: #FFFFFF;
	border-radius: 24rpx;
	overflow: hidden;
}

.remind-item {
	display: flex;
	align-items: center;
	padding: 32rpx;
	border-bottom: 2rpx solid #F5F5F5;
	position: relative;
}

.remind-item:last-child {
	border-bottom: none;
}

.remind-badge {
	position: absolute;
	left: 16rpx;
	top: 50%;
	transform: translateY(-50%);
	width: 16rpx;
	height: 16rpx;
	background: #2196F3;
	border-radius: 50%;
}

.remind-icon-box {
	width: 44rpx;
	height: 44rpx;
	margin-right: 24rpx;
	border-radius: 50%;
	position: relative;
}

.remind-icon-box.warning {
	background: #FFF3E0;
	border: 3rpx solid #FF9800;
}

.remind-icon-box.warning::before {
	content: '!';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	font-size: 28rpx;
	font-weight: bold;
	color: #FF9800;
}

.remind-icon-box.notice {
	background: #E3F2FD;
	border: 3rpx solid #2196F3;
}

.remind-icon-box.notice::before {
	content: '';
	position: absolute;
	top: 10rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 0;
	height: 0;
	border-left: 10rpx solid transparent;
	border-right: 10rpx solid transparent;
	border-bottom: 16rpx solid #2196F3;
}

.remind-icon-box.notice::after {
	content: '';
	position: absolute;
	bottom: 8rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 16rpx;
	height: 8rpx;
	background: #2196F3;
}

.remind-content {
	flex: 1;
}

.remind-title {
	display: block;
	font-size: 32rpx;
	color: #333333;
	line-height: 1.5;
}

.remind-time {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 8rpx;
}

.remind-arrow {
	font-size: 40rpx;
	color: #CCCCCC;
}

.knowledge-list {
	background: #FFFFFF;
	border-radius: 24rpx;
	overflow: hidden;
}

.knowledge-item {
	display: flex;
	align-items: center;
	padding: 28rpx 32rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.knowledge-item:last-child {
	border-bottom: none;
}

.knowledge-cover {
	width: 100rpx;
	height: 100rpx;
	border-radius: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 24rpx;
	position: relative;
}

.cover-phone {
	background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
}

.cover-phone::before {
	content: '';
	width: 36rpx;
	height: 56rpx;
	border: 4rpx solid #2196F3;
	border-radius: 8rpx;
}

.cover-card {
	background: linear-gradient(135deg, #FFF3E0, #FFE0B2);
}

.cover-card::before {
	content: '';
	width: 56rpx;
	height: 36rpx;
	border: 4rpx solid #FF9800;
	border-radius: 6rpx;
}

.cover-package {
	background: linear-gradient(135deg, #F3E5F5, #E1BEE7);
}

.cover-package::before {
	content: '';
	width: 48rpx;
	height: 48rpx;
	border: 4rpx solid #9C27B0;
	border-radius: 4rpx;
}

.cover-package::after {
	content: '';
	position: absolute;
	width: 20rpx;
	height: 4rpx;
	background: #9C27B0;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
}

.knowledge-info {
	flex: 1;
}

.knowledge-title {
	display: block;
	font-size: 32rpx;
	color: #333333;
	font-weight: 500;
}

.knowledge-views {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 8rpx;
}

.safety-tips {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 32rpx;
	margin: 0 32rpx;
	background: #FFF9E6;
	border-radius: 16rpx;
}

.tips-icon-box {
	width: 36rpx;
	height: 36rpx;
	margin-right: 12rpx;
	background: #E6A23C;
	border-radius: 50%;
	position: relative;
}

.tips-icon-box::before {
	content: '!';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	font-size: 24rpx;
	font-weight: bold;
	color: #fff;
}

.tips-text {
	font-size: 30rpx;
	color: #E6A23C;
	font-weight: 500;
}

/* 子女推荐样式 */
.action-item {
	position: relative;
}

.action-badge {
	position: absolute;
	top: -8rpx;
	right: 10rpx;
	min-width: 36rpx;
	height: 36rpx;
	background: #F44336;
	color: #FFFFFF;
	font-size: 22rpx;
	border-radius: 18rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 0 8rpx;
}

.family-section {
	padding: 0 32rpx;
	margin-bottom: 32rpx;
}

.family-list {
	background: #FFFFFF;
	border-radius: 24rpx;
	overflow: hidden;
}

.family-item {
	display: flex;
	align-items: center;
	padding: 28rpx 32rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.family-item:last-child {
	border-bottom: none;
}

.family-avatar {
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

.family-content {
	flex: 1;
}

.family-from {
	display: block;
	font-size: 26rpx;
	color: #2196F3;
}

.family-title {
	display: block;
	font-size: 32rpx;
	color: #333333;
	font-weight: 500;
	margin-top: 8rpx;
}

.family-badge {
	padding: 8rpx 16rpx;
	background: #FFEBEE;
	color: #F44336;
	font-size: 24rpx;
	border-radius: 20rpx;
}
</style>
