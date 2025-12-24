<template>
	<view class="register-page">
		<elder-navbar title="新用户注册" />
		
		<view class="register-content">
			<view class="form-card">
				<!-- 角色选择 -->
				<view class="section-title">选择身份</view>
				<view class="role-selector">
					<view 
						class="role-item" 
						v-for="role in roles" 
						:key="role.value"
						:class="{ active: form.role === role.value }"
						@click="form.role = role.value"
					>
						<text class="role-icon">{{ role.icon }}</text>
						<text class="role-name">{{ role.name }}</text>
					</view>
				</view>

				<!-- 基本信息 -->
				<view class="section-title">基本信息</view>
				
				<view class="input-item">
					<text class="input-label">姓名</text>
					<input 
						class="input-field" 
						v-model="form.name" 
						placeholder="请输入您的姓名"
					/>
				</view>
				
				<view class="input-item">
					<text class="input-label">手机号</text>
					<input 
						class="input-field" 
						type="number"
						v-model="form.phone" 
						placeholder="请输入手机号"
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
							{{ countdown > 0 ? countdown + 's' : '获取验证码' }}
						</button>
					</view>
				</view>
				
				<view class="input-item">
					<text class="input-label">设置密码</text>
					<input 
						class="input-field" 
						:password="true"
						v-model="form.password" 
						placeholder="请设置6-16位密码"
					/>
				</view>
				
				<view class="input-item">
					<text class="input-label">确认密码</text>
					<input 
						class="input-field" 
						:password="true"
						v-model="form.confirmPassword" 
						placeholder="请再次输入密码"
					/>
				</view>

				<!-- 紧急联系人（老年用户专属） -->
				<view v-if="form.role === 'elder'" class="emergency-section">
					<view class="section-title">紧急联系人（子女）</view>
					<view class="section-tip">当您发起求助时，系统会通知您的紧急联系人</view>
					
					<view class="input-item">
						<text class="input-label">联系人姓名</text>
						<input 
							class="input-field" 
							v-model="form.emergencyName" 
							placeholder="请输入联系人姓名"
						/>
					</view>
					
					<view class="input-item">
						<text class="input-label">联系人电话</text>
						<input 
							class="input-field" 
							type="number"
							v-model="form.emergencyPhone" 
							placeholder="请输入联系人电话"
							maxlength="11"
						/>
					</view>
				</view>

				<!-- 子女用户专属 -->
				<view v-if="form.role === 'family'" class="family-section">
					<view class="section-title">绑定老人信息</view>
					<view class="section-tip">绑定后可以给老人推荐防诈文章、查看老人状态</view>
					
					<view class="input-item">
						<text class="input-label">老人手机号</text>
						<input 
							class="input-field" 
							type="number"
							v-model="form.elderPhone" 
							placeholder="请输入要绑定的老人手机号"
							maxlength="11"
						/>
					</view>
					
					<view class="input-item">
						<text class="input-label">与老人关系</text>
						<picker mode="selector" :range="relations" @change="onRelationChange">
							<view class="picker-field">
								{{ form.relation || '请选择与老人的关系' }}
							</view>
						</picker>
					</view>
				</view>

				<!-- 用户协议 -->
				<view class="agreement">
					<view class="checkbox" :class="{ checked: agreed }" @click="agreed = !agreed">
						<text v-if="agreed">✓</text>
					</view>
					<text class="agreement-text">
						我已阅读并同意
						<text class="link" @click.stop="showAgreement">《用户服务协议》</text>
						和
						<text class="link" @click.stop="showPrivacy">《隐私政策》</text>
					</text>
				</view>

				<!-- 注册按钮 -->
				<button class="register-btn" @click="handleRegister" :disabled="loading">
					{{ loading ? '注册中...' : '立即注册' }}
				</button>
				
				<view class="login-link">
					<text>已有账号？</text>
					<text class="link" @click="goLogin">立即登录</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import { ROLES } from '@/utils/auth.js'

export default {
	data() {
		return {
			form: {
				role: ROLES.ELDER,
				name: '',
				phone: '',
				code: '',
				password: '',
				confirmPassword: '',
				emergencyName: '',
				emergencyPhone: '',
				elderPhone: '',
				relation: ''
			},
			relations: ['儿子', '女儿', '儿媳', '女婿', '孙子', '孙女', '其他'],
			roles: [
				{ value: ROLES.ELDER, name: '老年用户', icon: '👴' },
				{ value: ROLES.FAMILY, name: '子女用户', icon: '👨‍👩‍👧' }
			],
			countdown: 0,
			agreed: false,
			loading: false
		}
	},
	methods: {
		onRelationChange(e) {
			this.form.relation = this.relations[e.detail.value]
		},
		
		sendCode() {
			if (!this.form.phone) {
				uni.showToast({ title: '请先输入手机号', icon: 'none' })
				return
			}
			if (!/^1[3-9]\d{9}$/.test(this.form.phone)) {
				uni.showToast({ title: '手机号格式不正确', icon: 'none' })
				return
			}
			
			// 模拟发送验证码
			uni.showToast({ title: '验证码已发送', icon: 'success' })
			this.countdown = 60
			const timer = setInterval(() => {
				this.countdown--
				if (this.countdown <= 0) {
					clearInterval(timer)
				}
			}, 1000)
		},
		
		handleRegister() {
			// 表单验证
			if (!this.form.name) {
				uni.showToast({ title: '请输入姓名', icon: 'none' })
				return
			}
			if (!this.form.phone || !/^1[3-9]\d{9}$/.test(this.form.phone)) {
				uni.showToast({ title: '请输入正确的手机号', icon: 'none' })
				return
			}
			if (!this.form.code) {
				uni.showToast({ title: '请输入验证码', icon: 'none' })
				return
			}
			if (!this.form.password || this.form.password.length < 6) {
				uni.showToast({ title: '密码至少6位', icon: 'none' })
				return
			}
			if (this.form.password !== this.form.confirmPassword) {
				uni.showToast({ title: '两次密码不一致', icon: 'none' })
				return
			}
			if (!this.agreed) {
				uni.showToast({ title: '请同意用户协议', icon: 'none' })
				return
			}
			
			this.loading = true
			
			// 模拟注册请求
			setTimeout(() => {
				uni.showToast({
					title: '注册成功',
					icon: 'success'
				})
				setTimeout(() => {
					uni.navigateBack()
				}, 1500)
				this.loading = false
			}, 1000)
		},
		
		showAgreement() {
			uni.showModal({
				title: '用户服务协议',
				content: '本协议是您与防诈卫士小程序之间关于使用本服务的协议...',
				showCancel: false
			})
		},
		
		showPrivacy() {
			uni.showModal({
				title: '隐私政策',
				content: '我们非常重视您的隐私保护，本政策说明我们如何收集、使用您的个人信息...',
				showCancel: false
			})
		},
		
		goLogin() {
			uni.navigateBack()
		}
	}
}
</script>

<style scoped>
.register-page {
	min-height: 100vh;
	background: #F5F5F5;
}

.register-content {
	padding: 24rpx 32rpx;
}

.form-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 40rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.section-title {
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 24rpx;
	padding-left: 16rpx;
	border-left: 8rpx solid #2196F3;
}

.section-tip {
	font-size: 26rpx;
	color: #999999;
	margin-bottom: 24rpx;
	margin-top: -16rpx;
}

.role-selector {
	display: flex;
	gap: 24rpx;
	margin-bottom: 40rpx;
}

.role-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 32rpx 16rpx;
	background: #F8F8F8;
	border-radius: 20rpx;
	border: 4rpx solid transparent;
	transition: all 0.3s;
}

.role-item.active {
	background: #E3F2FD;
	border-color: #2196F3;
}

.role-icon {
	font-size: 56rpx;
	margin-bottom: 12rpx;
}

.role-name {
	font-size: 30rpx;
	color: #666666;
}

.role-item.active .role-name {
	color: #2196F3;
	font-weight: bold;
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

.emergency-section,
.family-section {
	margin-top: 40rpx;
	padding-top: 40rpx;
	border-top: 2rpx dashed #EEEEEE;
}

.picker-field {
	width: 100%;
	height: 100rpx;
	background: #F8F8F8;
	border-radius: 16rpx;
	padding: 0 28rpx;
	font-size: 32rpx;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	color: #999999;
}

.agreement {
	display: flex;
	align-items: flex-start;
	margin: 40rpx 0;
}

.checkbox {
	width: 44rpx;
	height: 44rpx;
	border: 4rpx solid #DDDDDD;
	border-radius: 8rpx;
	margin-right: 16rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
}

.checkbox.checked {
	background: #2196F3;
	border-color: #2196F3;
	color: #FFFFFF;
	font-size: 28rpx;
}

.agreement-text {
	font-size: 28rpx;
	color: #666666;
	line-height: 1.6;
}

.link {
	color: #2196F3;
}

.register-btn {
	width: 100%;
	height: 110rpx;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border: none;
	border-radius: 20rpx;
	color: #FFFFFF;
	font-size: 38rpx;
	font-weight: bold;
	letter-spacing: 4rpx;
}

.register-btn[disabled] {
	opacity: 0.6;
}

.login-link {
	text-align: center;
	margin-top: 32rpx;
	font-size: 30rpx;
	color: #666666;
}

.login-link .link {
	margin-left: 8rpx;
}
</style>
