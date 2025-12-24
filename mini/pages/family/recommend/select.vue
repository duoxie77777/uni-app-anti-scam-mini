<template>
	<view class="select-page">
		<elder-navbar title="选择文章推荐" />
		
		<view class="select-content">
			<!-- 搜索框 -->
			<view class="search-box">
				<text class="search-icon">🔍</text>
				<input 
					class="search-input" 
					v-model="keyword" 
					placeholder="搜索防诈知识文章"
					@confirm="handleSearch"
				/>
			</view>
			
			<!-- 分类筛选 -->
			<scroll-view class="category-scroll" scroll-x>
				<view class="category-list">
					<view 
						class="category-item" 
						v-for="cat in categories" 
						:key="cat.id"
						:class="{ active: currentCategory === cat.id }"
						@click="selectCategory(cat.id)"
					>
						{{ cat.name }}
					</view>
				</view>
			</scroll-view>
			
			<!-- 文章列表 -->
			<view class="article-list">
				<view 
					class="article-card" 
					v-for="article in articleList" 
					:key="article.id"
					:class="{ selected: selectedIds.includes(article.id) }"
					@click="toggleSelect(article)"
				>
					<view class="article-check">
						<view class="checkbox" :class="{ checked: selectedIds.includes(article.id) }">
							<text v-if="selectedIds.includes(article.id)">✓</text>
						</view>
					</view>
					<view class="article-cover">
						<text class="cover-icon">{{ article.icon }}</text>
					</view>
					<view class="article-info">
						<text class="article-title">{{ article.title }}</text>
						<text class="article-desc">{{ article.desc }}</text>
						<view class="article-meta">
							<text class="meta-item">{{ article.category }}</text>
							<text class="meta-item">{{ article.readCount }}人已读</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 底部操作栏 -->
		<view class="bottom-bar">
			<view class="selected-info">
				已选择 <text class="selected-count">{{ selectedIds.length }}</text> 篇文章
			</view>
			<button class="recommend-btn" :disabled="selectedIds.length === 0" @click="handleRecommend">
				确认推荐
			</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			elderId: '',
			keyword: '',
			currentCategory: 'all',
			categories: [
				{ id: 'all', name: '全部' },
				{ id: 'phone', name: '电话诈骗' },
				{ id: 'network', name: '网络诈骗' },
				{ id: 'investment', name: '投资诈骗' },
				{ id: 'health', name: '保健品诈骗' },
				{ id: 'other', name: '其他诈骗' }
			],
			articleList: [
				{
					id: 1,
					icon: '📱',
					title: '电话诈骗防范指南',
					desc: '识别各类电话诈骗的方法和技巧',
					category: '电话诈骗',
					readCount: 1256
				},
				{
					id: 2,
					icon: '💰',
					title: '投资理财诈骗揭秘',
					desc: '高收益背后的陷阱，老年人必读',
					category: '投资诈骗',
					readCount: 2341
				},
				{
					id: 3,
					icon: '🏥',
					title: '保健品诈骗套路',
					desc: '免费体检、神药推销的真相',
					category: '保健品诈骗',
					readCount: 1892
				},
				{
					id: 4,
					icon: '👮',
					title: '冒充公检法诈骗',
					desc: '真假警察如何分辨？',
					category: '电话诈骗',
					readCount: 3156
				},
				{
					id: 5,
					icon: '💳',
					title: '银行卡诈骗防范',
					desc: '保护您的银行账户安全',
					category: '网络诈骗',
					readCount: 2567
				},
				{
					id: 6,
					icon: '📦',
					title: '快递诈骗新套路',
					desc: '假快递员、假包裹的识别方法',
					category: '其他诈骗',
					readCount: 1432
				}
			],
			selectedIds: []
		}
	},
	onLoad(options) {
		this.elderId = options.elderId || ''
	},
	methods: {
		handleSearch() {
			// 搜索逻辑
		},
		
		selectCategory(id) {
			this.currentCategory = id
		},
		
		toggleSelect(article) {
			const index = this.selectedIds.indexOf(article.id)
			if (index > -1) {
				this.selectedIds.splice(index, 1)
			} else {
				this.selectedIds.push(article.id)
			}
		},
		
		handleRecommend() {
			if (this.selectedIds.length === 0) {
				uni.showToast({ title: '请选择要推荐的文章', icon: 'none' })
				return
			}
			
			uni.showModal({
				title: '确认推荐',
				content: `确定要将选中的${this.selectedIds.length}篇文章推荐给家人吗？`,
				confirmText: '确定',
				confirmColor: '#2196F3',
				success: (res) => {
					if (res.confirm) {
						uni.showToast({
							title: '推荐成功',
							icon: 'success'
						})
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
.select-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 160rpx;
}

.select-content {
	padding: 24rpx 32rpx;
}

.search-box {
	display: flex;
	align-items: center;
	background: #FFFFFF;
	border-radius: 40rpx;
	padding: 0 32rpx;
	height: 88rpx;
	margin-bottom: 24rpx;
}

.search-icon {
	font-size: 36rpx;
	margin-right: 16rpx;
}

.search-input {
	flex: 1;
	font-size: 30rpx;
}

.category-scroll {
	white-space: nowrap;
	margin-bottom: 24rpx;
}

.category-list {
	display: inline-flex;
	gap: 16rpx;
}

.category-item {
	display: inline-block;
	padding: 16rpx 32rpx;
	background: #FFFFFF;
	border-radius: 30rpx;
	font-size: 28rpx;
	color: #666666;
}

.category-item.active {
	background: #2196F3;
	color: #FFFFFF;
}

.article-list {
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.article-card {
	display: flex;
	align-items: center;
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 24rpx;
	border: 4rpx solid transparent;
}

.article-card.selected {
	border-color: #2196F3;
	background: #F8FBFF;
}

.article-check {
	margin-right: 20rpx;
}

.checkbox {
	width: 48rpx;
	height: 48rpx;
	border: 4rpx solid #DDDDDD;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
}

.checkbox.checked {
	background: #2196F3;
	border-color: #2196F3;
	color: #FFFFFF;
	font-size: 28rpx;
}

.article-cover {
	width: 100rpx;
	height: 100rpx;
	background: #E3F2FD;
	border-radius: 16rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 20rpx;
}

.cover-icon {
	font-size: 48rpx;
}

.article-info {
	flex: 1;
}

.article-title {
	display: block;
	font-size: 30rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 8rpx;
}

.article-desc {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-bottom: 12rpx;
}

.article-meta {
	display: flex;
	gap: 20rpx;
}

.meta-item {
	font-size: 24rpx;
	color: #BBBBBB;
}

.bottom-bar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	align-items: center;
	justify-content: space-between;
	background: #FFFFFF;
	padding: 24rpx 32rpx;
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
	padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
}

.selected-info {
	font-size: 28rpx;
	color: #666666;
}

.selected-count {
	color: #2196F3;
	font-weight: bold;
}

.recommend-btn {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
	font-size: 32rpx;
	padding: 20rpx 60rpx;
	border-radius: 40rpx;
	border: none;
}

.recommend-btn[disabled] {
	opacity: 0.5;
}
</style>
