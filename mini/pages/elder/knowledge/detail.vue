<template>
	<view class="detail-page">
		<elder-navbar title="知识详情" />
		
		<view class="detail-content">
			<!-- 文章头部 -->
			<view class="article-header">
				<view class="article-tag" :style="{ background: article.tagColor }">
					{{ article.tag }}
				</view>
				<text class="article-title">{{ article.title }}</text>
				<view class="article-meta">
					<text class="meta-item">📅 {{ article.date }}</text>
					<text class="meta-item">👁️ {{ article.views }}次阅读</text>
				</view>
			</view>

			<!-- 文章内容 -->
			<view class="article-body">
				<view class="section" v-for="(section, index) in article.sections" :key="index">
					<text class="section-title" v-if="section.title">{{ section.title }}</text>
					<text class="section-content">{{ section.content }}</text>
				</view>

				<!-- 防骗要点 -->
				<view class="tips-box">
					<text class="tips-title">🛡️ 防骗要点</text>
					<view class="tips-list">
						<view class="tip-item" v-for="(tip, index) in article.tips" :key="index">
							<text class="tip-number">{{ index + 1 }}</text>
							<text class="tip-text">{{ tip }}</text>
						</view>
					</view>
				</view>

				<!-- 警示语 -->
				<view class="warning-box">
					<text class="warning-icon">⚠️</text>
					<text class="warning-text">{{ article.warning }}</text>
				</view>
			</view>

			<!-- 操作按钮 -->
			<view class="action-buttons">
				<view class="action-btn" @click="handleLike">
					<text class="btn-icon">{{ isLiked ? '❤️' : '🤍' }}</text>
					<text class="btn-text">{{ isLiked ? '已点赞' : '点赞' }}</text>
				</view>
				<view class="action-btn" @click="handleCollect">
					<text class="btn-icon">{{ isCollected ? '⭐' : '☆' }}</text>
					<text class="btn-text">{{ isCollected ? '已收藏' : '收藏' }}</text>
				</view>
				<view class="action-btn" @click="handleShare">
					<text class="btn-icon">📤</text>
					<text class="btn-text">分享</text>
				</view>
			</view>

			<!-- 相关推荐 -->
			<view class="related-section">
				<text class="related-title">📚 相关推荐</text>
				<view class="related-list">
					<view 
						class="related-item" 
						v-for="(item, index) in relatedList" 
						:key="index"
						@click="goDetail(item.id)"
					>
						<text class="related-icon">{{ item.icon }}</text>
						<text class="related-text">{{ item.title }}</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 底部固定按钮 -->
		<view class="bottom-bar">
			<button class="share-btn" open-type="share">
				<text>📱 分享给家人朋友</text>
			</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			articleId: '',
			isLiked: false,
			isCollected: false,
			article: {
				tag: '电话诈骗',
				tagColor: '#FF6B6B',
				title: '警惕！假冒公检法诈骗套路大揭秘',
				date: '2024-12-20',
				views: 3256,
				sections: [
					{
						title: '什么是假冒公检法诈骗？',
						content: '假冒公检法诈骗是指骗子冒充公安机关、检察院、法院等国家机关工作人员，以受害人涉嫌洗钱、贩毒、拐卖儿童等犯罪为由，要求受害人将资金转入所谓的"安全账户"进行核查。'
					},
					{
						title: '常见诈骗套路',
						content: '第一步：骗子通过改号软件，将来电显示为公安局、检察院等机关的电话号码，增加可信度。\n\n第二步：声称受害人涉嫌重大案件，需要配合调查，并发送伪造的"逮捕令"、"通缉令"等文书。\n\n第三步：以保密为由，要求受害人不能告诉任何人，并诱导其将资金转入"安全账户"。'
					},
					{
						title: '真实案例',
						content: '张阿姨接到自称是"北京市公安局"的电话，对方称其银行卡涉嫌洗钱，需要配合调查。在骗子的恐吓和诱导下，张阿姨将毕生积蓄50万元转入了所谓的"安全账户"，最终血本无归。'
					}
				],
				tips: [
					'公检法机关不会通过电话办案',
					'公检法机关没有所谓的"安全账户"',
					'不要向陌生人透露个人银行信息',
					'接到可疑电话立即挂断，拨打110核实'
				],
				warning: '记住：公检法机关绝不会通过电话要求转账！遇到此类电话，请立即挂断并报警！'
			},
			relatedList: [
				{ id: 2, icon: '📞', title: '冒充客服退款诈骗防范指南' },
				{ id: 3, icon: '💳', title: '银行卡被盗刷怎么办？' },
				{ id: 4, icon: '📱', title: '手机短信诈骗识别技巧' }
			]
		}
	},
	onLoad(options) {
		if (options.id) {
			this.articleId = options.id
			// 实际项目中根据ID加载文章详情
		}
	},
	onShareAppMessage() {
		return {
			title: this.article.title,
			path: '/pages/elder/knowledge/detail?id=' + this.articleId
		}
	},
	methods: {
		handleLike() {
			this.isLiked = !this.isLiked
			uni.showToast({
				title: this.isLiked ? '点赞成功' : '取消点赞',
				icon: 'none'
			})
		},
		handleCollect() {
			this.isCollected = !this.isCollected
			uni.showToast({
				title: this.isCollected ? '收藏成功' : '取消收藏',
				icon: 'none'
			})
		},
		handleShare() {
			// 触发分享
		},
		goDetail(id) {
			uni.redirectTo({
				url: '/pages/elder/knowledge/detail?id=' + id
			})
		}
	}
}
</script>

<style scoped>
.detail-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 160rpx;
}

.detail-content {
	padding: 24rpx 32rpx;
}

.article-header {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
}

.article-tag {
	display: inline-block;
	font-size: 26rpx;
	color: #FFFFFF;
	padding: 8rpx 24rpx;
	border-radius: 20rpx;
	margin-bottom: 20rpx;
}

.article-title {
	display: block;
	font-size: 42rpx;
	font-weight: bold;
	color: #333333;
	line-height: 1.5;
	margin-bottom: 24rpx;
}

.article-meta {
	display: flex;
	gap: 32rpx;
}

.meta-item {
	font-size: 28rpx;
	color: #999999;
}

.article-body {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
}

.section {
	margin-bottom: 40rpx;
}

.section:last-child {
	margin-bottom: 0;
}

.section-title {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 20rpx;
	padding-left: 16rpx;
	border-left: 8rpx solid #2196F3;
}

.section-content {
	display: block;
	font-size: 34rpx;
	color: #555555;
	line-height: 2;
	text-align: justify;
}

.tips-box {
	background: #F0FFF4;
	border-radius: 20rpx;
	padding: 32rpx;
	margin-top: 32rpx;
}

.tips-title {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #27AE60;
	margin-bottom: 24rpx;
}

.tip-item {
	display: flex;
	align-items: flex-start;
	margin-bottom: 20rpx;
}

.tip-item:last-child {
	margin-bottom: 0;
}

.tip-number {
	width: 48rpx;
	height: 48rpx;
	background: #27AE60;
	color: #FFFFFF;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 28rpx;
	font-weight: bold;
	margin-right: 16rpx;
	flex-shrink: 0;
}

.tip-text {
	font-size: 32rpx;
	color: #333333;
	line-height: 1.6;
	flex: 1;
}

.warning-box {
	background: #E3F2FD;
	border: 4rpx solid #2196F3;
	border-radius: 20rpx;
	padding: 32rpx;
	margin-top: 32rpx;
	display: flex;
	align-items: flex-start;
}

.warning-icon {
	font-size: 48rpx;
	margin-right: 16rpx;
}

.warning-text {
	font-size: 34rpx;
	color: #1565C0;
	line-height: 1.8;
	font-weight: 500;
	flex: 1;
}

.action-buttons {
	display: flex;
	justify-content: space-around;
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
}

.action-btn {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.btn-icon {
	font-size: 48rpx;
	margin-bottom: 8rpx;
}

.btn-text {
	font-size: 28rpx;
	color: #666666;
}

.related-section {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
}

.related-title {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 24rpx;
}

.related-item {
	display: flex;
	align-items: center;
	padding: 24rpx 0;
	border-bottom: 2rpx solid #F5F5F5;
}

.related-item:last-child {
	border-bottom: none;
}

.related-icon {
	font-size: 40rpx;
	margin-right: 20rpx;
}

.related-text {
	font-size: 32rpx;
	color: #333333;
	flex: 1;
}

.bottom-bar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	background: #FFFFFF;
	padding: 24rpx 32rpx;
	padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.share-btn {
	width: 100%;
	height: 100rpx;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border: none;
	border-radius: 50rpx;
	color: #FFFFFF;
	font-size: 36rpx;
	font-weight: bold;
	display: flex;
	align-items: center;
	justify-content: center;
}
</style>
