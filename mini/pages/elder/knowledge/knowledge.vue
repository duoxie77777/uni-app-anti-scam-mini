<template>
	<view class="knowledge-page">
		<elder-navbar title="防诈知识" :showBack="false" />
		
		<!-- 搜索框 -->
		<view class="search-section">
			<view class="search-box">
				<text class="search-icon">🔍</text>
				<input 
					class="search-input" 
					v-model="keyword" 
					placeholder="搜索防诈知识"
					@confirm="handleSearch"
				/>
			</view>
		</view>

		<!-- 分类标签 -->
		<view class="category-section">
			<scroll-view scroll-x class="category-scroll">
				<view 
					class="category-item" 
					v-for="(item, index) in categories" 
					:key="index"
					:class="{ active: currentCategory === index }"
					@click="selectCategory(index)"
				>
					<text class="category-icon">{{ item.icon }}</text>
					<text class="category-name">{{ item.name }}</text>
				</view>
			</scroll-view>
		</view>

		<!-- 知识列表 -->
		<view class="knowledge-list">
			<view 
				class="knowledge-card" 
				v-for="(item, index) in knowledgeList" 
				:key="index"
				@click="goDetail(item)"
			>
				<view class="card-header">
					<view class="card-tag" :style="{ background: item.tagColor }">
						{{ item.tag }}
					</view>
					<text class="card-date">{{ item.date }}</text>
				</view>
				<text class="card-title">{{ item.title }}</text>
				<text class="card-desc">{{ item.desc }}</text>
				<view class="card-footer">
					<view class="card-stats">
						<text class="stat-item">👁️ {{ item.views }}</text>
						<text class="stat-item">👍 {{ item.likes }}</text>
					</view>
					<text class="card-more">查看详情 ›</text>
				</view>
			</view>
		</view>

		<!-- 加载更多 -->
		<view class="load-more" v-if="hasMore">
			<text @click="loadMore">点击加载更多</text>
		</view>
		<view class="no-more" v-else>
			<text>— 已经到底了 —</text>
		</view>

		<elder-tabbar :tabs="tabList" :currentIndex="1" />
	</view>
</template>

<script>
export default {
	data() {
		return {
			keyword: '',
			currentCategory: 0,
			categories: [
				{ icon: '📱', name: '全部' },
				{ icon: '📞', name: '电话诈骗' },
				{ icon: '💬', name: '短信诈骗' },
				{ icon: '🌐', name: '网络诈骗' },
				{ icon: '💳', name: '金融诈骗' },
				{ icon: '🎁', name: '中奖诈骗' }
			],
			knowledgeList: [
				{
					id: 1,
					tag: '电话诈骗',
					tagColor: '#FF6B6B',
					title: '警惕！假冒公检法诈骗套路大揭秘',
					desc: '骗子冒充公安、检察院、法院工作人员，以涉嫌犯罪为由要求转账...',
					date: '2024-12-20',
					views: 3256,
					likes: 892
				},
				{
					id: 2,
					tag: '网络诈骗',
					tagColor: '#4ECDC4',
					title: '网购退款诈骗，千万别信！',
					desc: '骗子冒充客服声称商品有问题需要退款，诱导扫码或点击链接...',
					date: '2024-12-18',
					views: 2891,
					likes: 756
				},
				{
					id: 3,
					tag: '金融诈骗',
					tagColor: '#FFB347',
					title: '高收益理财？都是骗局！',
					desc: '承诺高额回报的投资理财项目，往往是精心设计的骗局...',
					date: '2024-12-15',
					views: 2654,
					likes: 623
				},
				{
					id: 4,
					tag: '短信诈骗',
					tagColor: '#9B59B6',
					title: '收到这种短信，立刻删除！',
					desc: '冒充银行、运营商发送的短信链接，点击后可能泄露个人信息...',
					date: '2024-12-12',
					views: 2341,
					likes: 534
				}
			],
			hasMore: true,
			tabList: [
				{ icon: '🏠', text: '首页', url: '/pages/elder/home/home' },
				{ icon: '📚', text: '知识', url: '/pages/elder/knowledge/knowledge' },
				{ icon: '📋', text: '案例', url: '/pages/elder/cases/cases' },
				{ icon: '👤', text: '我的', url: '/pages/elder/profile/profile' }
			]
		}
	},
	methods: {
		handleSearch() {
			uni.showToast({
				title: '搜索：' + this.keyword,
				icon: 'none'
			})
		},
		selectCategory(index) {
			this.currentCategory = index
			// 模拟加载对应分类数据
		},
		goDetail(item) {
			uni.navigateTo({
				url: '/pages/elder/knowledge/detail?id=' + item.id
			})
		},
		loadMore() {
			uni.showLoading({ title: '加载中...' })
			setTimeout(() => {
				uni.hideLoading()
				this.hasMore = false
			}, 1000)
		}
	}
}
</script>

<style scoped>
.knowledge-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 180rpx;
}

.search-section {
	padding: 24rpx 32rpx;
	background: #FFFFFF;
}

.search-box {
	display: flex;
	align-items: center;
	background: #F5F5F5;
	border-radius: 40rpx;
	padding: 0 32rpx;
	height: 88rpx;
}

.search-icon {
	font-size: 36rpx;
	margin-right: 16rpx;
}

.search-input {
	flex: 1;
	font-size: 32rpx;
}

.category-section {
	background: #FFFFFF;
	padding: 24rpx 0;
	margin-bottom: 24rpx;
}

.category-scroll {
	white-space: nowrap;
	padding: 0 24rpx;
}

.category-item {
	display: inline-flex;
	flex-direction: column;
	align-items: center;
	padding: 20rpx 32rpx;
	margin-right: 16rpx;
	background: #F8F8F8;
	border-radius: 20rpx;
	transition: all 0.3s;
}

.category-item.active {
	background: #E3F2FD;
}

.category-icon {
	font-size: 44rpx;
	margin-bottom: 8rpx;
}

.category-name {
	font-size: 26rpx;
	color: #666666;
}

.category-item.active .category-name {
	color: #2196F3;
	font-weight: bold;
}

.knowledge-list {
	padding: 0 32rpx;
}

.knowledge-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.card-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20rpx;
}

.card-tag {
	font-size: 24rpx;
	color: #FFFFFF;
	padding: 8rpx 20rpx;
	border-radius: 20rpx;
}

.card-date {
	font-size: 26rpx;
	color: #999999;
}

.card-title {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	line-height: 1.5;
	margin-bottom: 16rpx;
}

.card-desc {
	display: block;
	font-size: 30rpx;
	color: #666666;
	line-height: 1.6;
	margin-bottom: 24rpx;
}

.card-footer {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-top: 20rpx;
	border-top: 2rpx solid #F5F5F5;
}

.card-stats {
	display: flex;
	gap: 32rpx;
}

.stat-item {
	font-size: 26rpx;
	color: #999999;
}

.card-more {
	font-size: 28rpx;
	color: #2196F3;
}

.load-more,
.no-more {
	text-align: center;
	padding: 32rpx;
	font-size: 28rpx;
	color: #999999;
}

.load-more text {
	color: #2196F3;
}
</style>
