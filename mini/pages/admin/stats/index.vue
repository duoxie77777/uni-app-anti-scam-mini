<template>
	<view class="stats-page">
		<elder-navbar title="数据统计" />
		
		<!-- 时间筛选 -->
		<view class="time-filter">
			<view 
				class="time-item" 
				v-for="(item, index) in timeFilters" 
				:key="index"
				:class="{ active: currentTime === index }"
				@click="selectTime(index)"
			>
				{{ item }}
			</view>
		</view>

		<!-- 核心指标 -->
		<view class="section">
			<text class="section-title">📊 核心指标</text>
			<view class="metrics-grid">
				<view class="metric-card">
					<text class="metric-icon">👴</text>
					<text class="metric-value">{{ metrics.newElders }}</text>
					<text class="metric-label">新增老年用户</text>
					<view class="metric-trend up">
						<text>↑ {{ metrics.elderGrowth }}%</text>
					</view>
				</view>
				<view class="metric-card">
					<text class="metric-icon">🆘</text>
					<text class="metric-value">{{ metrics.helpCount }}</text>
					<text class="metric-label">求助总数</text>
					<view class="metric-trend down">
						<text>↓ {{ metrics.helpChange }}%</text>
					</view>
				</view>
				<view class="metric-card">
					<text class="metric-icon">✅</text>
					<text class="metric-value">{{ metrics.resolveRate }}%</text>
					<text class="metric-label">处理率</text>
					<view class="metric-trend up">
						<text>↑ {{ metrics.resolveGrowth }}%</text>
					</view>
				</view>
				<view class="metric-card">
					<text class="metric-icon">⏱️</text>
					<text class="metric-value">{{ metrics.avgTime }}分</text>
					<text class="metric-label">平均响应</text>
					<view class="metric-trend up">
						<text>↓ {{ metrics.timeChange }}%</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 求助趋势 -->
		<view class="section">
			<text class="section-title">📈 求助趋势</text>
			<view class="chart-card">
				<view class="trend-chart">
					<view class="chart-bars">
						<view 
							class="bar-item" 
							v-for="(item, index) in trendData" 
							:key="index"
						>
							<view class="bar" :style="{ height: item.height + '%' }"></view>
							<text class="bar-label">{{ item.label }}</text>
						</view>
					</view>
				</view>
				<view class="chart-legend">
					<view class="legend-item">
						<view class="legend-dot" style="background: #3498DB;"></view>
						<text>求助数量</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 诈骗类型分布 -->
		<view class="section">
			<text class="section-title">🎯 诈骗类型分布</text>
			<view class="type-card">
				<view class="type-item" v-for="(item, index) in typeStats" :key="index">
					<view class="type-info">
						<text class="type-icon">{{ item.icon }}</text>
						<text class="type-name">{{ item.name }}</text>
					</view>
					<view class="type-bar-wrapper">
						<view class="type-bar" :style="{ width: item.percent + '%', background: item.color }"></view>
					</view>
					<view class="type-data">
						<text class="type-count">{{ item.count }}</text>
						<text class="type-percent">{{ item.percent }}%</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 地区分布 -->
		<view class="section">
			<text class="section-title">🗺️ 社区求助排行</text>
			<view class="rank-card">
				<view class="rank-item" v-for="(item, index) in areaStats" :key="index">
					<view class="rank-num" :class="{ top: index < 3 }">{{ index + 1 }}</view>
					<text class="rank-name">{{ item.name }}</text>
					<view class="rank-bar-wrapper">
						<view class="rank-bar" :style="{ width: item.percent + '%' }"></view>
					</view>
					<text class="rank-count">{{ item.count }}次</text>
				</view>
			</view>
		</view>

		<!-- 工作人员绩效 -->
		<view class="section">
			<text class="section-title">👮 工作人员绩效</text>
			<view class="worker-card">
				<view class="worker-item" v-for="(item, index) in workerStats" :key="index">
					<view class="worker-rank">{{ index + 1 }}</view>
					<view class="worker-avatar">{{ item.avatar }}</view>
					<view class="worker-info">
						<text class="worker-name">{{ item.name }}</text>
						<text class="worker-community">{{ item.community }}</text>
					</view>
					<view class="worker-data">
						<text class="worker-count">{{ item.handleCount }}</text>
						<text class="worker-label">处理数</text>
					</view>
					<view class="worker-rate">
						<text class="rate-value">{{ item.satisfyRate }}%</text>
						<text class="rate-label">满意度</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 导出报表 -->
		<view class="export-section">
			<button class="export-btn" @click="exportReport">
				📊 导出统计报表
			</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			currentTime: 1,
			timeFilters: ['今日', '本周', '本月', '本年'],
			metrics: {
				newElders: 156,
				elderGrowth: 12,
				helpCount: 328,
				helpChange: 8,
				resolveRate: 96,
				resolveGrowth: 3,
				avgTime: 15,
				timeChange: 20
			},
			trendData: [
				{ label: '周一', height: 60 },
				{ label: '周二', height: 45 },
				{ label: '周三', height: 80 },
				{ label: '周四', height: 55 },
				{ label: '周五', height: 70 },
				{ label: '周六', height: 40 },
				{ label: '周日', height: 35 }
			],
			typeStats: [
				{ name: '电话诈骗', icon: '📞', count: 156, percent: 48, color: '#FF6B6B' },
				{ name: '网络诈骗', icon: '🌐', count: 89, percent: 27, color: '#4ECDC4' },
				{ name: '短信诈骗', icon: '💬', count: 52, percent: 16, color: '#9B59B6' },
				{ name: '投资诈骗', icon: '💰', count: 18, percent: 5, color: '#F39C12' },
				{ name: '其他类型', icon: '📋', count: 13, percent: 4, color: '#95A5A6' }
			],
			areaStats: [
				{ name: '阳光社区', count: 56, percent: 100 },
				{ name: '幸福小区', count: 48, percent: 86 },
				{ name: '和平街道', count: 42, percent: 75 },
				{ name: '民生社区', count: 35, percent: 63 },
				{ name: '新城花园', count: 28, percent: 50 }
			],
			workerStats: [
				{ name: '王小明', avatar: '👮', community: '阳光社区', handleCount: 89, satisfyRate: 98 },
				{ name: '李小红', avatar: '👮', community: '幸福小区', handleCount: 76, satisfyRate: 96 },
				{ name: '张小华', avatar: '👮', community: '和平街道', handleCount: 65, satisfyRate: 95 },
				{ name: '刘小强', avatar: '👮', community: '民生社区', handleCount: 58, satisfyRate: 94 }
			]
		}
	},
	methods: {
		selectTime(index) {
			this.currentTime = index
		},
		exportReport() {
			uni.showToast({
				title: '报表已生成',
				icon: 'success'
			})
		}
	}
}
</script>

<style scoped>
.stats-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 40rpx;
}

.time-filter {
	display: flex;
	background: #FFFFFF;
	padding: 24rpx 32rpx;
	gap: 20rpx;
}

.time-item {
	flex: 1;
	text-align: center;
	padding: 16rpx 0;
	font-size: 28rpx;
	color: #666666;
	background: #F5F5F5;
	border-radius: 24rpx;
}

.time-item.active {
	background: #2C3E50;
	color: #FFFFFF;
}

.section {
	padding: 32rpx;
}

.section-title {
	display: block;
	font-size: 34rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 20rpx;
}

.metrics-grid {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 20rpx;
}

.metric-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 28rpx;
	text-align: center;
}

.metric-icon {
	font-size: 44rpx;
}

.metric-value {
	display: block;
	font-size: 48rpx;
	font-weight: bold;
	color: #333333;
	margin: 12rpx 0;
}

.metric-label {
	display: block;
	font-size: 26rpx;
	color: #999999;
}

.metric-trend {
	margin-top: 12rpx;
	font-size: 24rpx;
	padding: 4rpx 12rpx;
	border-radius: 12rpx;
	display: inline-block;
}

.metric-trend.up {
	background: #E8FFE8;
	color: #27AE60;
}

.metric-trend.down {
	background: #FFE8E8;
	color: #FF4757;
}

.chart-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 28rpx;
}

.trend-chart {
	height: 300rpx;
	display: flex;
	align-items: flex-end;
}

.chart-bars {
	flex: 1;
	display: flex;
	justify-content: space-around;
	align-items: flex-end;
	height: 100%;
}

.bar-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 60rpx;
}

.bar {
	width: 40rpx;
	background: linear-gradient(180deg, #3498DB, #2980B9);
	border-radius: 8rpx 8rpx 0 0;
	transition: height 0.5s;
}

.bar-label {
	font-size: 22rpx;
	color: #999999;
	margin-top: 12rpx;
}

.chart-legend {
	display: flex;
	justify-content: center;
	margin-top: 20rpx;
}

.legend-item {
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #666666;
}

.legend-dot {
	width: 20rpx;
	height: 20rpx;
	border-radius: 4rpx;
	margin-right: 8rpx;
}

.type-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 28rpx;
}

.type-item {
	display: flex;
	align-items: center;
	margin-bottom: 24rpx;
}

.type-item:last-child {
	margin-bottom: 0;
}

.type-info {
	display: flex;
	align-items: center;
	width: 180rpx;
}

.type-icon {
	font-size: 32rpx;
	margin-right: 12rpx;
}

.type-name {
	font-size: 28rpx;
	color: #333333;
}

.type-bar-wrapper {
	flex: 1;
	height: 20rpx;
	background: #F5F5F5;
	border-radius: 10rpx;
	margin: 0 20rpx;
	overflow: hidden;
}

.type-bar {
	height: 100%;
	border-radius: 10rpx;
}

.type-data {
	width: 120rpx;
	text-align: right;
}

.type-count {
	font-size: 28rpx;
	font-weight: bold;
	color: #333333;
}

.type-percent {
	font-size: 24rpx;
	color: #999999;
	margin-left: 8rpx;
}

.rank-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 28rpx;
}

.rank-item {
	display: flex;
	align-items: center;
	margin-bottom: 20rpx;
}

.rank-item:last-child {
	margin-bottom: 0;
}

.rank-num {
	width: 44rpx;
	height: 44rpx;
	background: #F5F5F5;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 26rpx;
	color: #666666;
	margin-right: 16rpx;
}

.rank-num.top {
	background: #FFD700;
	color: #FFFFFF;
}

.rank-name {
	width: 160rpx;
	font-size: 28rpx;
	color: #333333;
}

.rank-bar-wrapper {
	flex: 1;
	height: 16rpx;
	background: #F5F5F5;
	border-radius: 8rpx;
	margin: 0 16rpx;
	overflow: hidden;
}

.rank-bar {
	height: 100%;
	background: linear-gradient(90deg, #3498DB, #2980B9);
	border-radius: 8rpx;
}

.rank-count {
	font-size: 28rpx;
	color: #333333;
	width: 100rpx;
	text-align: right;
}

.worker-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 20rpx;
}

.worker-item {
	display: flex;
	align-items: center;
	padding: 20rpx;
	border-bottom: 2rpx solid #F5F5F5;
}

.worker-item:last-child {
	border-bottom: none;
}

.worker-rank {
	width: 40rpx;
	font-size: 32rpx;
	font-weight: bold;
	color: #FFD700;
}

.worker-avatar {
	width: 70rpx;
	height: 70rpx;
	background: #F5F5F5;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 36rpx;
	margin-right: 16rpx;
}

.worker-info {
	flex: 1;
}

.worker-name {
	display: block;
	font-size: 30rpx;
	font-weight: bold;
	color: #333333;
}

.worker-community {
	display: block;
	font-size: 24rpx;
	color: #999999;
	margin-top: 4rpx;
}

.worker-data,
.worker-rate {
	text-align: center;
	padding: 0 20rpx;
}

.worker-count,
.rate-value {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
}

.worker-label,
.rate-label {
	display: block;
	font-size: 22rpx;
	color: #999999;
}

.export-section {
	padding: 32rpx;
}

.export-btn {
	width: 100%;
	height: 100rpx;
	background: #2C3E50;
	color: #FFFFFF;
	font-size: 34rpx;
	border-radius: 50rpx;
	border: none;
}
</style>
