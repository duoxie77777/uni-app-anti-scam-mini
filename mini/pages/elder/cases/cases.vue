<template>
	<view class="cases-page">
		<elder-navbar title="骗局案例" :showBack="false" />
		
		<!-- 分类筛选 -->
		<view class="filter-section">
			<scroll-view scroll-x class="filter-scroll">
				<view 
					class="filter-item" 
					v-for="(item, index) in filters" 
					:key="index"
					:class="{ active: currentFilter === index }"
					@click="selectFilter(index)"
				>
					{{ item }}
				</view>
			</scroll-view>
		</view>

		<!-- 案例列表 -->
		<view class="cases-list">
			<view 
				class="case-card" 
				v-for="(item, index) in casesList" 
				:key="index"
				@click="goDetail(item)"
			>
				<!-- 案例标签 -->
				<view class="case-badge" :class="item.type">
					{{ item.typeName }}
				</view>
				
				<!-- 案例标题 -->
				<text class="case-title">{{ item.title }}</text>
				
				<!-- 受害信息 -->
				<view class="case-victim">
					<text class="victim-icon">👤</text>
					<text class="victim-text">受害人：{{ item.victim }}</text>
					<text class="loss-text">损失：{{ item.loss }}</text>
				</view>
				
				<!-- 案例摘要 -->
				<text class="case-summary">{{ item.summary }}</text>
				
				<!-- 底部信息 -->
				<view class="case-footer">
					<text class="case-date">📅 {{ item.date }}</text>
					<view class="case-action">
						<text class="action-text">查看详情</text>
						<text class="action-arrow">›</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 警示横幅 -->
		<view class="warning-banner">
			<text class="banner-icon">🚨</text>
			<text class="banner-text">这些都是真实案例，请提高警惕！</text>
		</view>

		<elder-tabbar :tabs="tabList" :currentIndex="2" />
	</view>
</template>

<script>
export default {
	data() {
		return {
			currentFilter: 0,
			filters: ['全部', '电话诈骗', '网络诈骗', '短信诈骗', '投资诈骗', '冒充诈骗'],
			casesList: [
				{
					id: 1,
					type: 'phone',
					typeName: '电话诈骗',
					title: '冒充公安局要求转账"安全账户"',
					victim: '张阿姨，68岁',
					loss: '50万元',
					summary: '骗子冒充北京市公安局，声称张阿姨的银行卡涉嫌洗钱案件，要求将全部存款转入"安全账户"配合调查...',
					date: '2024-12-15'
				},
				{
					id: 2,
					type: 'network',
					typeName: '网络诈骗',
					title: '虚假网购退款骗走养老钱',
					victim: '李大爷，72岁',
					loss: '8万元',
					summary: '骗子冒充电商客服，以商品质量问题需要退款为由，诱导李大爷下载屏幕共享软件，远程操控转走存款...',
					date: '2024-12-10'
				},
				{
					id: 3,
					type: 'invest',
					typeName: '投资诈骗',
					title: '高收益理财APP血本无归',
					victim: '王奶奶，65岁',
					loss: '30万元',
					summary: '骗子通过微信群推荐"稳赚不赔"的理财APP，前期小额投资确实有收益，后加大投入后平台突然无法提现...',
					date: '2024-12-05'
				},
				{
					id: 4,
					type: 'fake',
					typeName: '冒充诈骗',
					title: '假冒孙子借钱急用',
					victim: '赵爷爷，75岁',
					loss: '5万元',
					summary: '骗子通过AI换脸技术冒充赵爷爷的孙子视频通话，声称出车祸急需用钱，骗走5万元...',
					date: '2024-11-28'
				}
			],
			tabList: [
				{ icon: '🏠', text: '首页', url: '/pages/elder/home/home' },
				{ icon: '📚', text: '知识', url: '/pages/elder/knowledge/knowledge' },
				{ icon: '📋', text: '案例', url: '/pages/elder/cases/cases' },
				{ icon: '👤', text: '我的', url: '/pages/elder/profile/profile' }
			]
		}
	},
	methods: {
		selectFilter(index) {
			this.currentFilter = index
		},
		goDetail(item) {
			uni.navigateTo({
				url: '/pages/elder/cases/detail?id=' + item.id
			})
		}
	}
}
</script>

<style scoped>
.cases-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 180rpx;
}

.filter-section {
	background: #FFFFFF;
	padding: 24rpx 0;
	margin-bottom: 24rpx;
}

.filter-scroll {
	white-space: nowrap;
	padding: 0 24rpx;
}

.filter-item {
	display: inline-block;
	padding: 20rpx 36rpx;
	margin-right: 20rpx;
	font-size: 30rpx;
	color: #666666;
	background: #F5F5F5;
	border-radius: 40rpx;
	transition: all 0.3s;
}

.filter-item.active {
	background: #2196F3;
	color: #FFFFFF;
	font-weight: bold;
}

.cases-list {
	padding: 0 32rpx;
}

.case-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
	position: relative;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.case-badge {
	position: absolute;
	top: 0;
	right: 32rpx;
	padding: 12rpx 24rpx;
	font-size: 24rpx;
	color: #FFFFFF;
	border-radius: 0 0 16rpx 16rpx;
}

.case-badge.phone {
	background: #FF6B6B;
}

.case-badge.network {
	background: #4ECDC4;
}

.case-badge.sms {
	background: #9B59B6;
}

.case-badge.invest {
	background: #F39C12;
}

.case-badge.fake {
	background: #3498DB;
}

.case-title {
	display: block;
	font-size: 38rpx;
	font-weight: bold;
	color: #333333;
	line-height: 1.5;
	margin-bottom: 20rpx;
	padding-right: 120rpx;
}

.case-victim {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 16rpx;
	margin-bottom: 20rpx;
	padding: 20rpx;
	background: #E3F2FD;
	border-radius: 12rpx;
}

.victim-icon {
	font-size: 32rpx;
}

.victim-text {
	font-size: 30rpx;
	color: #666666;
}

.loss-text {
	font-size: 30rpx;
	color: #1565C0;
	font-weight: bold;
}

.case-summary {
	display: block;
	font-size: 32rpx;
	color: #666666;
	line-height: 1.8;
	margin-bottom: 24rpx;
}

.case-footer {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-top: 20rpx;
	border-top: 2rpx solid #F5F5F5;
}

.case-date {
	font-size: 28rpx;
	color: #999999;
}

.case-action {
	display: flex;
	align-items: center;
}

.action-text {
	font-size: 30rpx;
	color: #2196F3;
}

.action-arrow {
	font-size: 36rpx;
	color: #2196F3;
	margin-left: 8rpx;
}

.warning-banner {
	display: flex;
	align-items: center;
	justify-content: center;
	margin: 32rpx;
	padding: 24rpx;
	background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
	border-radius: 16rpx;
	border: 2rpx solid #90CAF9;
}

.banner-icon {
	font-size: 36rpx;
	margin-right: 12rpx;
}

.banner-text {
	font-size: 30rpx;
	color: #1565C0;
	font-weight: 500;
}
</style>
