<template>
	<view class="bind-page">
		<elder-navbar title="绑定老人" />
		
		<view class="bind-content">
			<view class="bind-card">
				<view class="card-header">
					<text class="card-icon">👴</text>
					<text class="card-title">绑定家中老人</text>
					<text class="card-desc">绑定后可以给老人推荐防诈文章、查看老人状态</text>
				</view>
				
				<view class="form-section">
					<view class="input-item">
						<text class="input-label">老人手机号</text>
						<input 
							class="input-field" 
							type="number"
							v-model="form.phone" 
							placeholder="请输入老人注册时使用的手机号"
							maxlength="11"
						/>
					</view>
					
					<view class="input-item">
						<text class="input-label">验证码</text>
						<view class="code-input">
							<input 
								class="input-field" 
								type="number"
								v-model="form.code" 
								placeholder="请输入验证码"
								maxlength="6"
							/>
							<button 
								class="code-btn" 
								:disabled="countdown > 0"
								@click="sendCode"
							>
								{{ countdown > 0 ? countdown + 's' : '发送验证码' }}
							</button>
						</view>
						<text class="input-tip">验证码将发送到老人手机上，请让老人告诉您</text>
					</view>
					
					<view class="input-item">
						<text class="input-label">您与老人的关系</text>
						<view class="relation-list">
							<view 
								class="relation-item" 
								v-for="item in relations" 
								:key="item"
								:class="{ active: form.relation === item }"
								@click="form.relation = item"
							>
								{{ item }}
							</view>
						</view>
					</view>
					
					<view class="input-item">
						<text class="input-label">备注名称</text>
						<input 
							class="input-field" 
							v-model="form.nickname" 
							placeholder="如：爸爸、妈妈、爷爷等"
						/>
					</view>
				</view>
				
				<button class="bind-btn" @click="handleBind" :disabled="loading">
					{{ loading ? '绑定中...' : '确认绑定' }}
				</button>
			</view>
			
			<view class="tips-card">
				<text class="tips-title">📌 绑定说明</text>
				<view class="tips-list">
					<text class="tips-item">1. 老人需要先注册防诈卫士账号</text>
					<text class="tips-item">2. 验证码会发送到老人手机，需要老人配合</text>
					<text class="tips-item">3. 绑定成功后，您可以给老人推荐防诈文章</text>
					<text class="tips-item">4. 老人遇到可疑情况时，您会收到提醒</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			form: {
				phone: '',
				code: '',
				relation: '',
				nickname: ''
			},
			relations: ['儿子', '女儿', '儿媳', '女婿', '孙子', '孙女', '其他'],
			countdown: 0,
			loading: false
		}
	},
	methods: {
		sendCode() {
			if (!this.form.phone) {
				uni.showToast({ title: '请先输入老人手机号', icon: 'none' })
				return
			}
			if (!/^1[3-9]\d{9}$/.test(this.form.phone)) {
				uni.showToast({ title: '手机号格式不正确', icon: 'none' })
				return
			}
			
			uni.showToast({ title: '验证码已发送', icon: 'success' })
			this.countdown = 60
			const timer = setInterval(() => {
				this.countdown--
				if (this.countdown <= 0) {
					clearInterval(timer)
				}
			}, 1000)
		},
		
		handleBind() {
			if (!this.form.phone) {
				uni.showToast({ title: '请输入老人手机号', icon: 'none' })
				return
			}
			if (!this.form.code) {
				uni.showToast({ title: '请输入验证码', icon: 'none' })
				return
			}
			if (!this.form.relation) {
				uni.showToast({ title: '请选择与老人的关系', icon: 'none' })
				return
			}
			
			this.loading = true
			
			setTimeout(() => {
				uni.showToast({
					title: '绑定成功',
					icon: 'success'
				})
				setTimeout(() => {
					uni.navigateBack()
				}, 1500)
				this.loading = false
			}, 1000)
		}
	}
}
</script>

<style scoped>
.bind-page {
	min-height: 100vh;
	background: #F5F5F5;
}

.bind-content {
	padding: 24rpx 32rpx;
}

.bind-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 40rpx;
	margin-bottom: 24rpx;
}

.card-header {
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-bottom: 40rpx;
}

.card-icon {
	font-size: 80rpx;
	margin-bottom: 16rpx;
}

.card-title {
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
}

.card-desc {
	font-size: 26rpx;
	color: #999999;
	margin-top: 8rpx;
	text-align: center;
}

.form-section {
	margin-bottom: 40rpx;
}

.input-item {
	margin-bottom: 32rpx;
}

.input-label {
	display: block;
	font-size: 32rpx;
	color: #333333;
	margin-bottom: 16rpx;
	font-weight: 500;
}

.input-field {
	width: 100%;
	height: 100rpx;
	background: #F8F8F8;
	border-radius: 16rpx;
	padding: 0 28rpx;
	font-size: 32rpx;
	box-sizing: border-box;
}

.code-input {
	display: flex;
	gap: 20rpx;
}

.code-input .input-field {
	flex: 1;
}

.code-btn {
	width: 220rpx;
	height: 100rpx;
	background: #2196F3;
	color: #FFFFFF;
	font-size: 28rpx;
	border-radius: 16rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.code-btn[disabled] {
	background: #CCCCCC;
}

.input-tip {
	display: block;
	font-size: 24rpx;
	color: #999999;
	margin-top: 12rpx;
}

.relation-list {
	display: flex;
	flex-wrap: wrap;
	gap: 16rpx;
}

.relation-item {
	padding: 16rpx 32rpx;
	background: #F8F8F8;
	border-radius: 30rpx;
	font-size: 28rpx;
	color: #666666;
	border: 2rpx solid transparent;
}

.relation-item.active {
	background: #E3F2FD;
	border-color: #2196F3;
	color: #2196F3;
}

.bind-btn {
	width: 100%;
	height: 100rpx;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border: none;
	border-radius: 50rpx;
	color: #FFFFFF;
	font-size: 36rpx;
	font-weight: bold;
}

.bind-btn[disabled] {
	opacity: 0.6;
}

.tips-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
}

.tips-title {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 20rpx;
}

.tips-list {
	display: flex;
	flex-direction: column;
	gap: 12rpx;
}

.tips-item {
	font-size: 28rpx;
	color: #666666;
	line-height: 1.6;
}
</style>
