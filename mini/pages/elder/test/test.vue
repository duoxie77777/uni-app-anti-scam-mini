<template>
	<view class="test-page">
		<elder-navbar title="防诈自测" />
		
		<view class="test-content" v-if="!showResult">
			<!-- 进度条 -->
			<view class="progress-section">
				<view class="progress-bar">
					<view class="progress-fill" :style="{ width: progressWidth }"></view>
				</view>
				<text class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</text>
			</view>

			<!-- 题目卡片 -->
			<view class="question-card">
				<view class="question-header">
					<text class="question-type">{{ currentQuestion.type }}</text>
					<text class="question-number">第 {{ currentIndex + 1 }} 题</text>
				</view>
				
				<text class="question-title">{{ currentQuestion.title }}</text>
				
				<!-- 选项列表 -->
				<view class="options-list">
					<view 
						class="option-item" 
						v-for="(option, index) in currentQuestion.options" 
						:key="index"
						:class="{ selected: selectedOption === index }"
						@click="selectOption(index)"
					>
						<view class="option-letter">{{ optionLetters[index] }}</view>
						<text class="option-text">{{ option }}</text>
						<text class="option-check" v-if="selectedOption === index">✓</text>
					</view>
				</view>
			</view>

			<!-- 操作按钮 -->
			<view class="action-section">
				<button 
					class="prev-btn" 
					v-if="currentIndex > 0"
					@click="prevQuestion"
				>
					上一题
				</button>
				<button 
					class="next-btn" 
					:disabled="selectedOption === null"
					@click="nextQuestion"
				>
					{{ isLastQuestion ? '提交答案' : '下一题' }}
				</button>
			</view>

			<!-- 提示 -->
			<view class="tips-section">
				<text class="tips-icon">💡</text>
				<text class="tips-text">认真答题，测试您的防诈能力</text>
			</view>
		</view>

		<!-- 结果页面 -->
		<view class="result-content" v-else>
			<view class="result-card">
				<view class="result-icon">{{ resultData.icon }}</view>
				<text class="result-title">{{ resultData.title }}</text>
				<view class="result-score">
					<text class="score-number">{{ score }}</text>
					<text class="score-unit">分</text>
				</view>
				<text class="result-desc">{{ resultData.desc }}</text>
				
				<!-- 答题统计 -->
				<view class="stats-row">
					<view class="stat-item">
						<text class="stat-value correct">{{ correctCount }}</text>
						<text class="stat-label">答对</text>
					</view>
					<view class="stat-divider"></view>
					<view class="stat-item">
						<text class="stat-value wrong">{{ wrongCount }}</text>
						<text class="stat-label">答错</text>
					</view>
					<view class="stat-divider"></view>
					<view class="stat-item">
						<text class="stat-value">{{ questions.length }}</text>
						<text class="stat-label">总题数</text>
					</view>
				</view>
			</view>

			<!-- 答案解析 -->
			<view class="analysis-section">
				<text class="analysis-title">📝 答案解析</text>
				<view class="analysis-list">
					<view 
						class="analysis-item" 
						v-for="(item, index) in questions" 
						:key="index"
						:class="{ correct: answers[index] === item.answer, wrong: answers[index] !== item.answer }"
					>
						<view class="analysis-header">
							<text class="analysis-num">{{ index + 1 }}</text>
							<text class="analysis-status">{{ answers[index] === item.answer ? '✓ 正确' : '✗ 错误' }}</text>
						</view>
						<text class="analysis-question">{{ item.title }}</text>
						<text class="analysis-answer">正确答案：{{ optionLetters[item.answer] }}. {{ item.options[item.answer] }}</text>
						<text class="analysis-explain">{{ item.explain }}</text>
					</view>
				</view>
			</view>

			<!-- 操作按钮 -->
			<view class="result-actions">
				<button class="retry-btn" @click="retryTest">重新测试</button>
				<button class="share-btn" open-type="share">分享成绩</button>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			currentIndex: 0,
			selectedOption: null,
			answers: [],
			showResult: false,
			optionLetters: ['A', 'B', 'C', 'D'],
			questions: [
				{
					type: '判断题',
					title: '接到自称是"公安局"的电话，说您涉嫌犯罪，要求将钱转到"安全账户"，这是真的吗？',
					options: ['是真的，应该配合', '是诈骗，应该立即挂断'],
					answer: 1,
					explain: '公安机关不会通过电话办案，更不存在所谓的"安全账户"，这是典型的冒充公检法诈骗。'
				},
				{
					type: '选择题',
					title: '收到短信说您中了大奖，需要先交税才能领取，您应该怎么做？',
					options: ['立即汇款交税', '点击短信链接查看', '不理会，直接删除', '转发给朋友'],
					answer: 2,
					explain: '天上不会掉馅饼，任何要求先交钱才能领奖的都是诈骗。正规抽奖不会要求预付费用。'
				},
				{
					type: '选择题',
					title: '有人加您微信说是您的孙子，急需用钱，您应该怎么办？',
					options: ['立即转账', '先打电话给孙子核实', '不理会', '问对方要身份证'],
					answer: 1,
					explain: '遇到亲友借钱，一定要通过电话或视频核实身份，骗子可能冒充熟人实施诈骗。'
				},
				{
					type: '判断题',
					title: '网上购物后接到"客服"电话说商品有问题要退款，需要您提供银行卡信息，可以告诉对方吗？',
					options: ['可以，退款需要', '不可以，这是诈骗'],
					answer: 1,
					explain: '正规退款会原路返回，不需要提供银行卡密码、验证码等敏感信息，索要这些信息的都是骗子。'
				},
				{
					type: '选择题',
					title: '以下哪个是全国统一的反诈骗热线？',
					options: ['110', '96110', '12345', '120'],
					answer: 1,
					explain: '96110是全国统一的反诈骗预警劝阻热线，遇到可疑情况可以拨打咨询。110是报警电话。'
				},
				{
					type: '选择题',
					title: '陌生人推荐的"高收益、零风险"理财产品，您应该怎么看待？',
					options: ['好机会，赶紧投资', '可能是骗局，不参与', '先投一点试试', '推荐给朋友一起投'],
					answer: 1,
					explain: '高收益必然伴随高风险，"高收益、零风险"的投资产品不存在，这是投资诈骗的常见话术。'
				},
				{
					type: '判断题',
					title: '在ATM机上操作时，有人主动帮忙，应该接受帮助吗？',
					options: ['应该，热心人', '不应该，可能是骗子'],
					answer: 1,
					explain: '在ATM机操作时要注意保护个人信息，不要接受陌生人的帮助，防止银行卡信息被盗取。'
				},
				{
					type: '选择题',
					title: '防范诈骗最重要的原则是什么？',
					options: ['不轻信、不转账、多核实', '相信熟人', '看运气', '跟着感觉走'],
					answer: 0,
					explain: '防诈骗要牢记"不轻信、不转账、多核实"的原则，遇事多与家人商量，不要轻易相信陌生人。'
				}
			]
		}
	},
	computed: {
		currentQuestion() {
			return this.questions[this.currentIndex]
		},
		progressWidth() {
			return ((this.currentIndex + 1) / this.questions.length * 100) + '%'
		},
		isLastQuestion() {
			return this.currentIndex === this.questions.length - 1
		},
		score() {
			return Math.round(this.correctCount / this.questions.length * 100)
		},
		correctCount() {
			return this.answers.filter((ans, index) => ans === this.questions[index].answer).length
		},
		wrongCount() {
			return this.questions.length - this.correctCount
		},
		resultData() {
			if (this.score >= 90) {
				return { icon: '🏆', title: '防诈达人', desc: '您的防诈意识非常强，继续保持！' }
			} else if (this.score >= 70) {
				return { icon: '👍', title: '防诈能手', desc: '您有较好的防诈意识，但还需加强学习。' }
			} else if (this.score >= 60) {
				return { icon: '📚', title: '需要学习', desc: '您的防诈知识还不够，建议多学习防诈知识。' }
			} else {
				return { icon: '⚠️', title: '高危人群', desc: '您的防诈意识较弱，请务必加强学习，提高警惕！' }
			}
		}
	},
	onShareAppMessage() {
		return {
			title: `我在防诈自测中获得了${this.score}分，你也来试试吧！`,
			path: '/pages/elder/test/test'
		}
	},
	methods: {
		selectOption(index) {
			this.selectedOption = index
		},
		prevQuestion() {
			if (this.currentIndex > 0) {
				this.currentIndex--
				this.selectedOption = this.answers[this.currentIndex] ?? null
			}
		},
		nextQuestion() {
			if (this.selectedOption === null) return
			
			// 保存答案
			this.answers[this.currentIndex] = this.selectedOption
			
			if (this.isLastQuestion) {
				// 提交答案，显示结果
				this.showResult = true
			} else {
				// 下一题
				this.currentIndex++
				this.selectedOption = this.answers[this.currentIndex] ?? null
			}
		},
		retryTest() {
			this.currentIndex = 0
			this.selectedOption = null
			this.answers = []
			this.showResult = false
		}
	}
}
</script>

<style scoped>
.test-page {
	min-height: 100vh;
	background: #F5F5F5;
}

.test-content,
.result-content {
	padding: 24rpx 32rpx;
}

.progress-section {
	display: flex;
	align-items: center;
	margin-bottom: 32rpx;
}

.progress-bar {
	flex: 1;
	height: 16rpx;
	background: #E0E0E0;
	border-radius: 8rpx;
	overflow: hidden;
	margin-right: 20rpx;
}

.progress-fill {
	height: 100%;
	background: linear-gradient(90deg, #42A5F5, #2196F3);
	border-radius: 8rpx;
	transition: width 0.3s;
}

.progress-text {
	font-size: 28rpx;
	color: #666666;
	white-space: nowrap;
}

.question-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 32rpx;
}

.question-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 24rpx;
}

.question-type {
	font-size: 26rpx;
	color: #FFFFFF;
	background: #2196F3;
	padding: 8rpx 20rpx;
	border-radius: 20rpx;
}

.question-number {
	font-size: 28rpx;
	color: #999999;
}

.question-title {
	display: block;
	font-size: 38rpx;
	font-weight: bold;
	color: #333333;
	line-height: 1.7;
	margin-bottom: 32rpx;
}

.options-list {
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.option-item {
	display: flex;
	align-items: center;
	padding: 28rpx 24rpx;
	background: #F8F8F8;
	border-radius: 16rpx;
	border: 4rpx solid transparent;
	transition: all 0.3s;
}

.option-item.selected {
	background: #E3F2FD;
	border-color: #2196F3;
}

.option-letter {
	width: 56rpx;
	height: 56rpx;
	background: #E0E0E0;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 30rpx;
	font-weight: bold;
	color: #666666;
	margin-right: 20rpx;
	flex-shrink: 0;
}

.option-item.selected .option-letter {
	background: #2196F3;
	color: #FFFFFF;
}

.option-text {
	flex: 1;
	font-size: 34rpx;
	color: #333333;
	line-height: 1.5;
}

.option-check {
	font-size: 36rpx;
	color: #2196F3;
	margin-left: 16rpx;
}

.action-section {
	display: flex;
	gap: 24rpx;
	margin-bottom: 32rpx;
}

.prev-btn,
.next-btn {
	flex: 1;
	height: 100rpx;
	border-radius: 50rpx;
	font-size: 36rpx;
	font-weight: bold;
	display: flex;
	align-items: center;
	justify-content: center;
}

.prev-btn {
	background: #F5F5F5;
	color: #666666;
	border: 2rpx solid #DDDDDD;
}

.next-btn {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
}

.next-btn[disabled] {
	opacity: 0.5;
}

.tips-section {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24rpx;
}

.tips-icon {
	font-size: 32rpx;
	margin-right: 12rpx;
}

.tips-text {
	font-size: 28rpx;
	color: #999999;
}

/* 结果页面样式 */
.result-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 48rpx 32rpx;
	text-align: center;
	margin-bottom: 32rpx;
}

.result-icon {
	font-size: 120rpx;
	margin-bottom: 24rpx;
}

.result-title {
	display: block;
	font-size: 44rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 24rpx;
}

.result-score {
	display: flex;
	align-items: baseline;
	justify-content: center;
	margin-bottom: 24rpx;
}

.score-number {
	font-size: 100rpx;
	font-weight: bold;
	color: #2196F3;
}

.score-unit {
	font-size: 36rpx;
	color: #2196F3;
	margin-left: 8rpx;
}

.result-desc {
	display: block;
	font-size: 32rpx;
	color: #666666;
	margin-bottom: 40rpx;
}

.stats-row {
	display: flex;
	align-items: center;
	justify-content: center;
	padding-top: 32rpx;
	border-top: 2rpx solid #F5F5F5;
}

.stat-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 0 40rpx;
}

.stat-value {
	font-size: 48rpx;
	font-weight: bold;
	color: #333333;
}

.stat-value.correct {
	color: #27AE60;
}

.stat-value.wrong {
	color: #EF5350;
}

.stat-label {
	font-size: 26rpx;
	color: #999999;
	margin-top: 8rpx;
}

.stat-divider {
	width: 2rpx;
	height: 60rpx;
	background: #E0E0E0;
}

.analysis-section {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 32rpx;
}

.analysis-title {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 24rpx;
}

.analysis-item {
	padding: 24rpx;
	border-radius: 16rpx;
	margin-bottom: 20rpx;
}

.analysis-item.correct {
	background: #F0FFF4;
	border-left: 8rpx solid #27AE60;
}

.analysis-item.wrong {
	background: #FFEBEE;
	border-left: 8rpx solid #EF5350;
}

.analysis-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 12rpx;
}

.analysis-num {
	font-size: 28rpx;
	color: #999999;
}

.analysis-status {
	font-size: 28rpx;
	font-weight: bold;
}

.analysis-item.correct .analysis-status {
	color: #27AE60;
}

.analysis-item.wrong .analysis-status {
	color: #EF5350;
}

.analysis-question {
	display: block;
	font-size: 32rpx;
	color: #333333;
	line-height: 1.6;
	margin-bottom: 12rpx;
}

.analysis-answer {
	display: block;
	font-size: 30rpx;
	color: #27AE60;
	margin-bottom: 8rpx;
}

.analysis-explain {
	display: block;
	font-size: 28rpx;
	color: #666666;
	line-height: 1.6;
}

.result-actions {
	display: flex;
	gap: 24rpx;
	padding-bottom: 40rpx;
}

.retry-btn,
.share-btn {
	flex: 1;
	height: 100rpx;
	border-radius: 50rpx;
	font-size: 36rpx;
	font-weight: bold;
}

.retry-btn {
	background: #F5F5F5;
	color: #666666;
}

.share-btn {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
}
</style>
