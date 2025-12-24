<template>
	<view class="dashboard-page">
		<!-- 顶部信息 -->
		<view class="header-section">
			<view class="header-bg"></view>
			<view class="header-content">
				<view class="admin-info">
					<text class="admin-title">防诈卫士管理后台</text>
					<text class="admin-name">管理员：{{ adminName }}</text>
				</view>
				<view class="header-date">
					<text class="date-text">{{ currentDate }}</text>
				</view>
			</view>
		</view>

		<!-- 核心数据 -->
		<view class="stats-section">
			<view class="stats-card">
				<view class="stat-item">
					<view class="stat-icon-box icon-elder"></view>
					<text class="stat-value">{{ stats.elderCount }}</text>
					<text class="stat-label">老年用户</text>
					<text class="stat-trend up">↑ {{ stats.elderGrowth }}</text>
				</view>
				<view class="stat-item">
					<view class="stat-icon-box icon-family"></view>
					<text class="stat-value">{{ stats.familyCount }}</text>
					<text class="stat-label">子女用户</text>
					<text class="stat-trend up">↑ {{ stats.familyGrowth }}</text>
				</view>
				<view class="stat-item">
					<view class="stat-icon-box icon-sos"></view>
					<text class="stat-value">{{ stats.helpCount }}</text>
					<text class="stat-label">求助总数</text>
					<text class="stat-trend">本月</text>
				</view>
				<view class="stat-item">
					<view class="stat-icon-box icon-article"></view>
					<text class="stat-value">{{ stats.knowledgeCount }}</text>
					<text class="stat-label">知识文章</text>
					<text class="stat-trend">总计</text>
				</view>
			</view>
		</view>

		<!-- 今日概况 -->
		<view class="section">
			<text class="section-title">今日概况</text>
			<view class="today-stats">
				<view class="today-item">
					<view class="today-icon sos-icon" style="background: #FFE8E8;"></view>
					<view class="today-info">
						<text class="today-value">{{ todayStats.helpCount }}</text>
						<text class="today-label">今日求助</text>
					</view>
				</view>
				<view class="today-item">
					<view class="today-icon check-icon" style="background: #E8FFE8;"></view>
					<view class="today-info">
						<text class="today-value">{{ todayStats.resolvedCount }}</text>
						<text class="today-label">已处理</text>
					</view>
				</view>
				<view class="today-item">
					<view class="today-icon user-icon" style="background: #E8F4FF;"></view>
					<view class="today-info">
						<text class="today-value">{{ todayStats.newUsers }}</text>
						<text class="today-label">新增用户</text>
					</view>
				</view>
				<view class="today-item">
					<view class="today-icon read-icon" style="background: #FFF4E8;"></view>
					<view class="today-info">
						<text class="today-value">{{ todayStats.readCount }}</text>
						<text class="today-label">文章阅读</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 求助类型分布 -->
		<view class="section">
			<text class="section-title">求助类型分布</text>
			<view class="chart-card">
				<view class="chart-item" v-for="(item, index) in helpTypeStats" :key="index">
					<view class="chart-label">
						<view class="chart-icon-box" :class="'type-' + item.type"></view>
						<text class="chart-name">{{ item.name }}</text>
					</view>
					<view class="chart-bar-wrapper">
						<view class="chart-bar" :style="{ width: item.percent + '%', background: item.color }"></view>
					</view>
					<text class="chart-value">{{ item.count }}次</text>
				</view>
			</view>
		</view>

		<!-- 快捷功能 -->
		<view class="section">
			<text class="section-title">管理功能</text>
			<view class="menu-grid">
				<view class="menu-item" @click="goPage('/pages/admin/users/list')">
					<view class="menu-icon menu-users" style="background: #FFE8E8;"></view>
					<text class="menu-text">用户管理</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/admin/help/list')">
					<view class="menu-icon menu-help" style="background: #E8F4FF;"></view>
					<text class="menu-text">求助管理</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/admin/knowledge/list')">
					<view class="menu-icon menu-knowledge" style="background: #E8FFE8;"></view>
					<text class="menu-text">知识审核</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/admin/stats/index')">
					<view class="menu-icon menu-stats" style="background: #FFF4E8;"></view>
					<text class="menu-text">数据统计</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/admin/community/list')">
					<view class="menu-icon menu-community" style="background: #F4E8FF;"></view>
					<text class="menu-text">社区管理</text>
				</view>
				<view class="menu-item" @click="goPage('/pages/admin/settings/index')">
					<view class="menu-icon menu-settings" style="background: #E8FFF4;"></view>
					<text class="menu-text">系统设置</text>
				</view>
			</view>
		</view>

		<!-- 最近求助 -->
		<view class="section">
			<view class="section-header">
				<text class="section-title">最近求助</text>
				<text class="section-more" @click="goPage('/pages/admin/help/list')">查看全部 ›</text>
			</view>
			<view class="help-list">
				<view class="help-item" v-for="(item, index) in recentHelps" :key="index">
					<view class="help-status" :class="item.status">
						{{ item.status === 'pending' ? '待处理' : '已处理' }}
					</view>
					<view class="help-info">
						<text class="help-name">{{ item.elderName }}</text>
						<text class="help-content">{{ item.content }}</text>
					</view>
					<text class="help-time">{{ item.time }}</text>
				</view>
			</view>
		</view>

		<!-- 系统公告 -->
		<view class="section">
			<text class="section-title">系统公告</text>
			<view class="notice-card">
				<view class="notice-item" v-for="(item, index) in notices" :key="index">
					<text class="notice-dot">•</text>
					<text class="notice-text">{{ item.content }}</text>
					<text class="notice-time">{{ item.time }}</text>
				</view>
			</view>
		</view>

		<!-- 底部导航 -->
		<view class="tabbar">
			<view class="tabbar-item active">
				<view class="tabbar-icon-box tab-chart"></view>
				<text class="tabbar-text">概览</text>
			</view>
			<view class="tabbar-item" @click="goPage('/pages/admin/users/list')">
				<view class="tabbar-icon-box tab-users"></view>
				<text class="tabbar-text">用户</text>
			</view>
			<view class="tabbar-item" @click="goPage('/pages/admin/help/list')">
				<view class="tabbar-icon-box tab-help"></view>
				<text class="tabbar-text">求助</text>
			</view>
			<view class="tabbar-item" @click="goPage('/pages/admin/settings/index')">
				<view class="tabbar-icon-box tab-settings"></view>
				<text class="tabbar-text">设置</text>
			</view>
		</view>
		<view class="tabbar-placeholder"></view>
	</view>
</template>

<script>
import { getUserInfo } from '@/utils/auth.js'

export default {
	data() {
		return {
			adminName: '管理员',
			stats: {
				elderCount: 1256,
				elderGrowth: '12%',
				familyCount: 892,
				familyGrowth: '8%',
				helpCount: 328,
				knowledgeCount: 156
			},
			todayStats: {
				helpCount: 15,
				resolvedCount: 12,
				newUsers: 8,
				readCount: 892
			},
			helpTypeStats: [
				{ name: '电话诈骗', type: 'phone', count: 156, percent: 48, color: '#FF6B6B' },
				{ name: '网络诈骗', type: 'net', count: 89, percent: 27, color: '#4ECDC4' },
				{ name: '短信诈骗', type: 'sms', count: 52, percent: 16, color: '#9B59B6' },
				{ name: '其他类型', type: 'other', count: 31, percent: 9, color: '#F39C12' }
			],
			recentHelps: [
				{ elderName: '张阿姨', content: '接到可疑电话，自称银行工作人员', time: '10分钟前', status: 'pending' },
				{ elderName: '李大爷', content: '收到中奖短信，不确定真假', time: '30分钟前', status: 'resolved' },
				{ elderName: '王奶奶', content: '有人上门推销保健品', time: '1小时前', status: 'resolved' }
			],
			notices: [
				{ content: '系统将于今晚22:00-23:00进行维护升级', time: '今天' },
				{ content: '新增AI智能识别诈骗功能，敬请体验', time: '昨天' },
				{ content: '12月反诈宣传月活动已启动', time: '3天前' }
			]
		}
	},
	computed: {
		currentDate() {
			const now = new Date()
			return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`
		}
	},
	onShow() {
		const info = getUserInfo()
		if (info && info.name) {
			this.adminName = info.name
		}
	},
	methods: {
		goPage(url) {
			uni.navigateTo({ url })
		}
	}
}
</script>

<style scoped>
.dashboard-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 160rpx;
}

.header-section {
	position: relative;
	height: 220rpx;
}

.header-bg {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	height: 260rpx;
	background: linear-gradient(135deg, #1565C0, #2196F3);
	border-radius: 0 0 60rpx 60rpx;
}

.header-content {
	position: relative;
	z-index: 1;
	display: flex;
	justify-content: space-between;
	align-items: flex-start;
	padding: 60rpx 32rpx 0;
}

.admin-title {
	display: block;
	font-size: 40rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.admin-name {
	display: block;
	font-size: 28rpx;
	color: rgba(255, 255, 255, 0.8);
	margin-top: 12rpx;
}

.date-text {
	font-size: 28rpx;
	color: rgba(255, 255, 255, 0.8);
}

.stats-section {
	padding: 0 32rpx;
	margin-top: -40rpx;
	position: relative;
	z-index: 2;
}

.stats-card {
	display: flex;
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx 16rpx;
	box-shadow: 0 8rpx 40rpx rgba(0, 0, 0, 0.1);
}

.stat-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	border-right: 2rpx solid #F0F0F0;
}

.stat-item:last-child {
	border-right: none;
}

.stat-icon-box {
	width: 40rpx;
	height: 40rpx;
	margin-bottom: 8rpx;
	position: relative;
}

.icon-elder::before {
	content: '';
	position: absolute;
	top: 4rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 16rpx;
	height: 16rpx;
	border: 3rpx solid #2196F3;
	border-radius: 50%;
}

.icon-elder::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 28rpx;
	height: 14rpx;
	border: 3rpx solid #2196F3;
	border-bottom: none;
	border-radius: 14rpx 14rpx 0 0;
}

.icon-family::before {
	content: '';
	position: absolute;
	top: 6rpx;
	left: 8rpx;
	width: 12rpx;
	height: 12rpx;
	border: 2rpx solid #4CAF50;
	border-radius: 50%;
}

.icon-family::after {
	content: '';
	position: absolute;
	top: 6rpx;
	right: 8rpx;
	width: 12rpx;
	height: 12rpx;
	border: 2rpx solid #4CAF50;
	border-radius: 50%;
}

.icon-sos {
	border: 3rpx solid #F44336;
	border-radius: 50%;
}

.icon-sos::before {
	content: 'S';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	font-size: 20rpx;
	font-weight: bold;
	color: #F44336;
}

.icon-article::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 28rpx;
	height: 32rpx;
	border: 3rpx solid #FF9800;
	border-radius: 4rpx;
}

.icon-article::after {
	content: '';
	position: absolute;
	top: 12rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 16rpx;
	height: 3rpx;
	background: #FF9800;
	box-shadow: 0 8rpx 0 #FF9800;
}

.stat-value {
	font-size: 44rpx;
	font-weight: bold;
	color: #333333;
}

.stat-label {
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.stat-trend {
	font-size: 22rpx;
	color: #999999;
	margin-top: 4rpx;
}

.stat-trend.up {
	color: #27AE60;
}

.section {
	padding: 32rpx;
}

.section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.section-title {
	font-size: 34rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 20rpx;
}

.section-more {
	font-size: 28rpx;
	color: #2196F3;
}

.today-stats {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 20rpx;
}

.today-item {
	display: flex;
	align-items: center;
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 28rpx 24rpx;
}

.today-icon {
	width: 80rpx;
	height: 80rpx;
	border-radius: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 20rpx;
	position: relative;
}

.sos-icon::before {
	content: 'S';
	font-size: 32rpx;
	font-weight: bold;
	color: #F44336;
}

.check-icon::before {
	content: '';
	width: 24rpx;
	height: 14rpx;
	border-left: 4rpx solid #4CAF50;
	border-bottom: 4rpx solid #4CAF50;
	transform: rotate(-45deg);
}

.user-icon::before {
	content: '';
	position: absolute;
	top: 20rpx;
	width: 20rpx;
	height: 20rpx;
	border: 3rpx solid #2196F3;
	border-radius: 50%;
}

.user-icon::after {
	content: '';
	position: absolute;
	bottom: 16rpx;
	width: 36rpx;
	height: 16rpx;
	border: 3rpx solid #2196F3;
	border-bottom: none;
	border-radius: 18rpx 18rpx 0 0;
}

.read-icon::before {
	content: '';
	width: 28rpx;
	height: 36rpx;
	border: 3rpx solid #FF9800;
	border-radius: 4rpx;
}

.read-icon::after {
	content: '';
	position: absolute;
	top: 26rpx;
	width: 16rpx;
	height: 3rpx;
	background: #FF9800;
	box-shadow: 0 8rpx 0 #FF9800;
}

.today-value {
	display: block;
	font-size: 40rpx;
	font-weight: bold;
	color: #333333;
}

.today-label {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 4rpx;
}

.chart-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 28rpx;
}

.chart-item {
	display: flex;
	align-items: center;
	margin-bottom: 24rpx;
}

.chart-item:last-child {
	margin-bottom: 0;
}

.chart-label {
	display: flex;
	align-items: center;
	width: 180rpx;
}

.chart-icon-box {
	width: 32rpx;
	height: 32rpx;
	margin-right: 12rpx;
	position: relative;
}

.type-phone::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%) rotate(-30deg);
	width: 20rpx;
	height: 20rpx;
	border: 3rpx solid #FF6B6B;
	border-radius: 4rpx 4rpx 10rpx 4rpx;
}

.type-net::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 24rpx;
	height: 24rpx;
	border: 3rpx solid #4ECDC4;
	border-radius: 50%;
}

.type-sms::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 24rpx;
	height: 18rpx;
	border: 3rpx solid #9B59B6;
	border-radius: 4rpx;
}

.type-other::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 24rpx;
	height: 24rpx;
	border: 3rpx solid #F39C12;
	border-radius: 4rpx;
}

.chart-name {
	font-size: 28rpx;
	color: #666666;
}

.chart-bar-wrapper {
	flex: 1;
	height: 24rpx;
	background: #F5F5F5;
	border-radius: 12rpx;
	margin: 0 20rpx;
	overflow: hidden;
}

.chart-bar {
	height: 100%;
	border-radius: 12rpx;
	transition: width 0.5s;
}

.chart-value {
	font-size: 28rpx;
	color: #333333;
	font-weight: bold;
	width: 100rpx;
	text-align: right;
}

.menu-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20rpx;
}

.menu-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 32rpx 16rpx;
}

.menu-icon {
	width: 90rpx;
	height: 90rpx;
	border-radius: 24rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 16rpx;
	position: relative;
}

.menu-users::before {
	content: '';
	position: absolute;
	top: 24rpx;
	left: 22rpx;
	width: 18rpx;
	height: 18rpx;
	border: 3rpx solid #F44336;
	border-radius: 50%;
}

.menu-users::after {
	content: '';
	position: absolute;
	top: 24rpx;
	right: 22rpx;
	width: 18rpx;
	height: 18rpx;
	border: 3rpx solid #F44336;
	border-radius: 50%;
}

.menu-help {
	border: 4rpx solid #2196F3;
	border-radius: 50% !important;
	width: 70rpx !important;
	height: 70rpx !important;
}

.menu-help::before {
	content: 'S';
	font-size: 32rpx;
	font-weight: bold;
	color: #2196F3;
}

.menu-knowledge::before {
	content: '';
	width: 40rpx;
	height: 48rpx;
	border: 4rpx solid #4CAF50;
	border-radius: 4rpx 8rpx 8rpx 4rpx;
}

.menu-knowledge::after {
	content: '';
	position: absolute;
	left: 28rpx;
	top: 50%;
	transform: translateY(-50%);
	width: 4rpx;
	height: 36rpx;
	background: #4CAF50;
}

.menu-stats::before {
	content: '';
	position: absolute;
	bottom: 24rpx;
	left: 24rpx;
	width: 12rpx;
	height: 24rpx;
	background: #FF9800;
	border-radius: 2rpx;
}

.menu-stats::after {
	content: '';
	position: absolute;
	bottom: 24rpx;
	left: 40rpx;
	width: 12rpx;
	height: 36rpx;
	background: #FF9800;
	border-radius: 2rpx;
}

.menu-community::before {
	content: '';
	position: absolute;
	bottom: 24rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 40rpx;
	height: 28rpx;
	border: 4rpx solid #9C27B0;
	border-top: none;
}

.menu-community::after {
	content: '';
	position: absolute;
	top: 20rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 0;
	height: 0;
	border-left: 24rpx solid transparent;
	border-right: 24rpx solid transparent;
	border-bottom: 20rpx solid #9C27B0;
}

.menu-settings::before {
	content: '';
	width: 36rpx;
	height: 36rpx;
	border: 4rpx solid #00BCD4;
	border-radius: 50%;
}

.menu-settings::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 16rpx;
	height: 16rpx;
	border: 4rpx solid #00BCD4;
	border-radius: 50%;
}

.menu-text {
	font-size: 28rpx;
	color: #333333;
}

.help-list {
	background: #FFFFFF;
	border-radius: 20rpx;
	overflow: hidden;
}

.help-item {
	display: flex;
	align-items: center;
	padding: 24rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.help-item:last-child {
	border-bottom: none;
}

.help-status {
	padding: 8rpx 16rpx;
	font-size: 24rpx;
	border-radius: 8rpx;
	margin-right: 16rpx;
}

.help-status.pending {
	background: #FFE8E8;
	color: #FF4757;
}

.help-status.resolved {
	background: #E8FFE8;
	color: #27AE60;
}

.help-info {
	flex: 1;
}

.help-name {
	display: block;
	font-size: 30rpx;
	font-weight: bold;
	color: #333333;
}

.help-content {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 4rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.help-time {
	font-size: 24rpx;
	color: #CCCCCC;
}

.notice-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 24rpx;
}

.notice-item {
	display: flex;
	align-items: flex-start;
	padding: 16rpx 0;
	border-bottom: 2rpx solid #F5F5F5;
}

.notice-item:last-child {
	border-bottom: none;
}

.notice-dot {
	color: #2196F3;
	font-size: 32rpx;
	margin-right: 12rpx;
}

.notice-text {
	flex: 1;
	font-size: 28rpx;
	color: #333333;
	line-height: 1.5;
}

.notice-time {
	font-size: 24rpx;
	color: #CCCCCC;
	margin-left: 16rpx;
}

/* 底部导航 */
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

.tabbar-icon-box {
	width: 44rpx;
	height: 44rpx;
	position: relative;
}

.tab-chart::before {
	content: '';
	position: absolute;
	bottom: 4rpx;
	left: 6rpx;
	width: 10rpx;
	height: 20rpx;
	background: #999;
	border-radius: 2rpx;
}

.tab-chart::after {
	content: '';
	position: absolute;
	bottom: 4rpx;
	right: 6rpx;
	width: 10rpx;
	height: 32rpx;
	background: #999;
	border-radius: 2rpx;
}

.tabbar-item.active .tab-chart::before,
.tabbar-item.active .tab-chart::after {
	background: #1565C0;
}

.tab-users::before {
	content: '';
	position: absolute;
	top: 6rpx;
	left: 8rpx;
	width: 14rpx;
	height: 14rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.tab-users::after {
	content: '';
	position: absolute;
	top: 6rpx;
	right: 8rpx;
	width: 14rpx;
	height: 14rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.tabbar-item.active .tab-users::before,
.tabbar-item.active .tab-users::after {
	border-color: #1565C0;
}

.tab-help {
	border: 3rpx solid #999;
	border-radius: 50%;
}

.tab-help::before {
	content: 'S';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	font-size: 24rpx;
	font-weight: bold;
	color: #999;
}

.tabbar-item.active .tab-help {
	border-color: #1565C0;
}

.tabbar-item.active .tab-help::before {
	color: #1565C0;
}

.tab-settings::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 28rpx;
	height: 28rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.tab-settings::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 12rpx;
	height: 12rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.tabbar-item.active .tab-settings::before,
.tabbar-item.active .tab-settings::after {
	border-color: #1565C0;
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

.tabbar-placeholder {
	height: 140rpx;
}
</style>
