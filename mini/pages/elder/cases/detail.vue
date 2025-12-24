<template>
	<view class="case-detail-page">
		<elder-navbar title="案例详情" />
		
		<view class="detail-content">
			<!-- 案例头部 -->
			<view class="case-header">
				<view class="case-type" :class="caseData.type">{{ caseData.typeName }}</view>
				<text class="case-title">{{ caseData.title }}</text>
				<view class="case-meta">
					<text class="meta-date">📅 {{ caseData.date }}</text>
					<text class="meta-source">来源：{{ caseData.source }}</text>
				</view>
			</view>

			<!-- 受害人信息 -->
			<view class="victim-card">
				<text class="card-label">受害人信息</text>
				<view class="victim-info">
					<view class="info-item">
						<text class="info-icon">👤</text>
						<text class="info-text">{{ caseData.victim }}</text>
					</view>
					<view class="info-item loss">
						<text class="info-icon">💰</text>
						<text class="info-text">损失金额：{{ caseData.loss }}</text>
					</view>
				</view>
			</view>

			<!-- 案件经过 -->
			<view class="section-card">
				<text class="section-title">📋 案件经过</text>
				<view class="timeline">
					<view class="timeline-item" v-for="(step, index) in caseData.timeline" :key="index">
						<view class="timeline-dot">{{ index + 1 }}</view>
						<view class="timeline-content">
							<text class="timeline-time">{{ step.time }}</text>
							<text class="timeline-desc">{{ step.desc }}</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 骗术分析 -->
			<view class="section-card">
				<text class="section-title">🔍 骗术分析</text>
				<view class="analysis-list">
					<view class="analysis-item" v-for="(item, index) in caseData.analysis" :key="index">
						<text class="analysis-icon">{{ item.icon }}</text>
						<view class="analysis-content">
							<text class="analysis-label">{{ item.label }}</text>
							<text class="analysis-text">{{ item.text }}</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 防范建议 -->
			<view class="tips-card">
				<text class="tips-title">🛡️ 防范建议</text>
				<view class="tips-list">
					<view class="tip-item" v-for="(tip, index) in caseData.tips" :key="index">
						<text class="tip-check">✓</text>
						<text class="tip-text">{{ tip }}</text>
					</view>
				</view>
			</view>

			<!-- 警示语 -->
			<view class="warning-card">
				<text class="warning-icon">⚠️</text>
				<text class="warning-text">{{ caseData.warning }}</text>
			</view>

			<!-- 举报渠道 -->
			<view class="report-card">
				<text class="report-title">📞 遇到类似情况请及时举报</text>
				<view class="report-phones">
					<view class="phone-item" @click="callPhone('110')">
						<text class="phone-icon">🚔</text>
						<text class="phone-name">报警电话</text>
						<text class="phone-number">110</text>
					</view>
					<view class="phone-item" @click="callPhone('96110')">
						<text class="phone-icon">📱</text>
						<text class="phone-name">反诈热线</text>
						<text class="phone-number">96110</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 底部分享 -->
		<view class="bottom-bar">
			<button class="share-btn" open-type="share">
				<text>📤 分享给身边的老人</text>
			</button>
		</view>
	</view>
</template>

<script>
import { makePhoneCall } from '@/utils/common.js'

export default {
	data() {
		return {
			caseId: '',
			caseData: {
				type: 'phone',
				typeName: '电话诈骗',
				title: '冒充公安局要求转账"安全账户"',
				date: '2024-12-15',
				source: '某市反诈中心',
				victim: '张阿姨，68岁，退休教师',
				loss: '50万元',
				timeline: [
					{
						time: '上午9:30',
						desc: '张阿姨接到一个显示为"北京市公安局"的电话，对方自称是刑警队民警。'
					},
					{
						time: '上午9:45',
						desc: '骗子声称张阿姨的银行卡涉嫌一起重大洗钱案件，需要配合调查，否则将被逮捕。'
					},
					{
						time: '上午10:00',
						desc: '骗子通过QQ发送伪造的"逮捕令"和"资产冻结令"，张阿姨信以为真。'
					},
					{
						time: '上午10:30',
						desc: '骗子要求张阿姨将全部存款转入"安全账户"进行资金清查，并强调不能告诉任何人。'
					},
					{
						time: '下午2:00',
						desc: '张阿姨分三次将50万元存款转入骗子提供的账户，随后发现被骗。'
					}
				],
				analysis: [
					{
						icon: '🎭',
						label: '身份伪装',
						text: '利用改号软件将来电显示为公安机关号码，增加可信度。'
					},
					{
						icon: '😰',
						label: '心理施压',
						text: '以涉嫌犯罪、逮捕威胁制造恐慌，使受害人失去判断力。'
					},
					{
						icon: '🔒',
						label: '信息隔离',
						text: '要求保密，不让受害人与家人朋友沟通，防止被识破。'
					},
					{
						icon: '📄',
						label: '伪造文书',
						text: '发送假冒的法律文书，进一步取得受害人信任。'
					}
				],
				tips: [
					'公检法机关不会通过电话办案，更不会要求转账',
					'不存在所谓的"安全账户"，这是诈骗专用话术',
					'接到此类电话不要慌张，挂断后拨打110核实',
					'多与子女沟通，遇事不要独自决定',
					'下载国家反诈中心APP，开启来电预警功能'
				],
				warning: '请记住：公检法机关绝不会通过电话要求您转账！任何要求转账到"安全账户"的都是诈骗！'
			}
		}
	},
	onLoad(options) {
		if (options.id) {
			this.caseId = options.id
		}
	},
	onShareAppMessage() {
		return {
			title: '【防诈警示】' + this.caseData.title,
			path: '/pages/elder/cases/detail?id=' + this.caseId
		}
	},
	methods: {
		callPhone(phone) {
			makePhoneCall(phone)
		}
	}
}
</script>

<style scoped>
.case-detail-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 160rpx;
}

.detail-content {
	padding: 24rpx 32rpx;
}

.case-header {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
}

.case-type {
	display: inline-block;
	padding: 12rpx 28rpx;
	font-size: 26rpx;
	color: #FFFFFF;
	border-radius: 24rpx;
	margin-bottom: 20rpx;
}

.case-type.phone { background: #FF6B6B; }
.case-type.network { background: #4ECDC4; }
.case-type.invest { background: #F39C12; }
.case-type.fake { background: #3498DB; }

.case-title {
	display: block;
	font-size: 40rpx;
	font-weight: bold;
	color: #333333;
	line-height: 1.5;
	margin-bottom: 20rpx;
}

.case-meta {
	display: flex;
	gap: 32rpx;
	font-size: 28rpx;
	color: #999999;
}

.victim-card {
	background: #E3F2FD;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
	border: 2rpx solid #BBDEFB;
}

.card-label {
	display: block;
	font-size: 30rpx;
	color: #999999;
	margin-bottom: 20rpx;
}

.victim-info {
	display: flex;
	flex-direction: column;
	gap: 16rpx;
}

.info-item {
	display: flex;
	align-items: center;
}

.info-icon {
	font-size: 36rpx;
	margin-right: 16rpx;
}

.info-text {
	font-size: 34rpx;
	color: #333333;
}

.info-item.loss .info-text {
	color: #1565C0;
	font-weight: bold;
	font-size: 38rpx;
}

.section-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
}

.section-title {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 28rpx;
}

.timeline {
	padding-left: 20rpx;
}

.timeline-item {
	display: flex;
	margin-bottom: 32rpx;
	position: relative;
}

.timeline-item:not(:last-child)::after {
	content: '';
	position: absolute;
	left: 24rpx;
	top: 60rpx;
	bottom: -32rpx;
	width: 4rpx;
	background: #E0E0E0;
}

.timeline-dot {
	width: 52rpx;
	height: 52rpx;
	background: #2196F3;
	color: #FFFFFF;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 28rpx;
	font-weight: bold;
	margin-right: 24rpx;
	flex-shrink: 0;
	z-index: 1;
}

.timeline-content {
	flex: 1;
}

.timeline-time {
	display: block;
	font-size: 28rpx;
	color: #999999;
	margin-bottom: 8rpx;
}

.timeline-desc {
	display: block;
	font-size: 32rpx;
	color: #333333;
	line-height: 1.7;
}

.analysis-list {
	display: flex;
	flex-direction: column;
	gap: 24rpx;
}

.analysis-item {
	display: flex;
	align-items: flex-start;
	padding: 24rpx;
	background: #F8F8F8;
	border-radius: 16rpx;
}

.analysis-icon {
	font-size: 44rpx;
	margin-right: 20rpx;
}

.analysis-content {
	flex: 1;
}

.analysis-label {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 8rpx;
}

.analysis-text {
	display: block;
	font-size: 30rpx;
	color: #666666;
	line-height: 1.6;
}

.tips-card {
	background: #F0FFF4;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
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

.tip-check {
	width: 44rpx;
	height: 44rpx;
	background: #27AE60;
	color: #FFFFFF;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 28rpx;
	margin-right: 16rpx;
	flex-shrink: 0;
}

.tip-text {
	font-size: 32rpx;
	color: #333333;
	line-height: 1.6;
	flex: 1;
}

.warning-card {
	background: #E3F2FD;
	border: 4rpx solid #2196F3;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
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
	font-weight: bold;
	flex: 1;
}

.report-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
}

.report-title {
	display: block;
	font-size: 34rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 24rpx;
	text-align: center;
}

.report-phones {
	display: flex;
	gap: 24rpx;
}

.phone-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 24rpx;
	background: #F8F8F8;
	border-radius: 16rpx;
}

.phone-icon {
	font-size: 48rpx;
	margin-bottom: 12rpx;
}

.phone-name {
	font-size: 28rpx;
	color: #666666;
	margin-bottom: 8rpx;
}

.phone-number {
	font-size: 40rpx;
	font-weight: bold;
	color: #2196F3;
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
