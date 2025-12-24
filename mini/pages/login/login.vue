<template>
	<view class="login-page">
		<!-- 顶部装饰 -->
		<view class="login-header">
			<view class="header-bg"></view>
			<view class="header-content">
				<view class="app-icon-box">
					<view class="shield-icon"></view>
				</view>
				<text class="app-title">防诈卫士</text>
				<text class="app-subtitle">守护您的财产安全</text>
			</view>
		</view>

		<!-- 登录表单 -->
		<view class="login-form">
			<view class="form-card">
				<!-- 角色选择 -->
				<view class="role-selector">
					<view 
						class="role-item" 
						v-for="role in roles" 
						:key="role.value"
						:class="{ active: currentRole === role.value }"
						@click="selectRole(role.value)"
					>
						<view class="role-icon-box" :class="'role-' + role.type"></view>
						<text class="role-name">{{ role.name }}</text>
					</view>
				</view>

				<!-- 输入框 -->
				<view class="input-group">
					<view class="input-item">
						<view class="input-icon-box icon-phone"></view>
						<input 
							class="input-field" 
							type="number" 
							v-model="phone" 
							placeholder="请输入手机号"
							maxlength="11"
						/>
					</view>
					<view class="input-item">
						<view class="input-icon-box icon-lock"></view>
						<input 
							class="input-field" 
							type="text"
							:password="!showPassword"
							v-model="password" 
							placeholder="请输入密码"
						/>
						<view class="toggle-password" @click="showPassword = !showPassword">
							<view class="eye-icon" :class="{ open: showPassword }"></view>
						</view>
					</view>
				</view>

				<!-- 登录按钮 -->
				<button class="login-btn" @click="handleLogin" :disabled="loading">
					<text v-if="loading">登录中...</text>
					<text v-else>登 录</text>
				</button>

				<!-- 其他操作 -->
				<view class="login-footer">
					<text class="link" @click="goRegister">新用户注册</text>
					<text class="divider">|</text>
					<text class="link" @click="forgotPassword">忘记密码</text>
				</view>
			</view>
		</view>

		<!-- 底部提示 -->
		<view class="bottom-tips">
			<view class="tip-icon-box"></view>
			<text class="tip-text">温馨提示：请勿向陌生人透露您的密码</text>
		</view>
	</view>
</template>

<script>
import { ROLES, setUserInfo, getHomePageByRole } from '@/utils/auth.js'

export default {
	data() {
		return {
			currentRole: ROLES.ELDER,
			phone: '',
			password: '',
			showPassword: false,
			loading: false,
			roles: [
				{ value: ROLES.ELDER, name: '老年用户', type: 'elder' },
				{ value: ROLES.FAMILY, name: '子女用户', type: 'family' },
				{ value: ROLES.ADMIN, name: '管理员', type: 'admin' }
			]
		}
	},
	methods: {
		selectRole(role) {
			this.currentRole = role
		},
		
		handleLogin() {
			// 表单验证
			if (!this.phone) {
				uni.showToast({ title: '请输入手机号', icon: 'none' })
				return
			}
			if (!/^1[3-9]\d{9}$/.test(this.phone)) {
				uni.showToast({ title: '手机号格式不正确', icon: 'none' })
				return
			}
			if (!this.password) {
				uni.showToast({ title: '请输入密码', icon: 'none' })
				return
			}
			
			this.loading = true
			
			// 模拟登录请求（实际项目中替换为真实API）
			setTimeout(() => {
				// 模拟登录成功
				const userInfo = {
					id: Date.now(),
					phone: this.phone,
					role: this.currentRole,
					name: this.getRoleName(),
					avatar: ''
				}
				
				// 保存登录状态
				uni.setStorageSync('token', 'mock_token_' + Date.now())
				setUserInfo(userInfo)
				
				uni.showToast({
					title: '登录成功',
					icon: 'success'
				})
				
				// 跳转到对应角色首页
				setTimeout(() => {
					const homePage = getHomePageByRole(this.currentRole)
					uni.reLaunch({
						url: homePage
					})
				}, 1500)
				
				this.loading = false
			}, 1000)
		},
		
		getRoleName() {
			const role = this.roles.find(r => r.value === this.currentRole)
			return role ? role.name : '用户'
		},
		
		goRegister() {
			uni.navigateTo({
				url: '/pages/register/register'
			})
		},
		
		forgotPassword() {
			uni.showToast({
				title: '请联系管理员重置密码',
				icon: 'none'
			})
		}
	}
}
</script>

<style scoped>
.login-page {
	min-height: 100vh;
	background: #F5F5F5;
}

.login-header {
	position: relative;
	height: 400rpx;
	overflow: hidden;
}

.header-bg {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	height: 450rpx;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border-radius: 0 0 100rpx 100rpx;
}

.header-content {
	position: relative;
	z-index: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding-top: 100rpx;
}

.app-icon-box {
	width: 100rpx;
	height: 120rpx;
	margin-bottom: 20rpx;
	position: relative;
}

.app-icon-box .shield-icon {
	width: 100%;
	height: 100%;
	background: rgba(255, 255, 255, 0.95);
	clip-path: polygon(50% 0%, 100% 15%, 100% 60%, 50% 100%, 0% 60%, 0% 15%);
	position: relative;
}

.app-icon-box .shield-icon::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-60%, -50%) rotate(-45deg);
	width: 36rpx;
	height: 20rpx;
	border-left: 8rpx solid #2196F3;
	border-bottom: 8rpx solid #2196F3;
}

.app-title {
	font-size: 56rpx;
	font-weight: bold;
	color: #FFFFFF;
	letter-spacing: 8rpx;
}

.app-subtitle {
	font-size: 30rpx;
	color: rgba(255, 255, 255, 0.9);
	margin-top: 16rpx;
}

.login-form {
	padding: 0 40rpx;
	margin-top: -60rpx;
	position: relative;
	z-index: 2;
}

.form-card {
	background: #FFFFFF;
	border-radius: 32rpx;
	padding: 48rpx 40rpx;
	box-shadow: 0 10rpx 60rpx rgba(0, 0, 0, 0.1);
}

.role-selector {
	display: flex;
	justify-content: space-between;
	margin-bottom: 48rpx;
	background: #F8F8F8;
	border-radius: 20rpx;
	padding: 12rpx;
}

.role-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 24rpx 16rpx;
	border-radius: 16rpx;
	transition: all 0.3s;
}

.role-item.active {
	background: #FFFFFF;
	box-shadow: 0 4rpx 20rpx rgba(33, 150, 243, 0.2);
}

.role-icon-box {
	width: 48rpx;
	height: 48rpx;
	margin-bottom: 8rpx;
	position: relative;
}

.role-elder::before {
	content: '';
	position: absolute;
	top: 4rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 20rpx;
	height: 20rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.role-elder::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 36rpx;
	height: 18rpx;
	border: 3rpx solid #999;
	border-bottom: none;
	border-radius: 18rpx 18rpx 0 0;
}

.role-item.active .role-elder::before,
.role-item.active .role-elder::after {
	border-color: #2196F3;
}

.role-family::before {
	content: '';
	position: absolute;
	top: 8rpx;
	left: 8rpx;
	width: 14rpx;
	height: 14rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.role-family::after {
	content: '';
	position: absolute;
	top: 8rpx;
	right: 8rpx;
	width: 14rpx;
	height: 14rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.role-item.active .role-family::before,
.role-item.active .role-family::after {
	border-color: #2196F3;
}

.role-admin::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 32rpx;
	height: 32rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.role-admin::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 14rpx;
	height: 14rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.role-item.active .role-admin::before,
.role-item.active .role-admin::after {
	border-color: #2196F3;
}

.role-name {
	font-size: 26rpx;
	color: #666666;
}

.role-item.active .role-name {
	color: #2196F3;
	font-weight: bold;
}

.input-group {
	margin-bottom: 40rpx;
}

.input-item {
	display: flex;
	align-items: center;
	background: #F8F8F8;
	border-radius: 20rpx;
	padding: 0 32rpx;
	height: 110rpx;
	margin-bottom: 24rpx;
	border: 4rpx solid transparent;
	transition: all 0.3s;
}

.input-item:focus-within {
	border-color: #42A5F5;
	background: #FFFFFF;
}

.input-icon-box {
	width: 40rpx;
	height: 40rpx;
	margin-right: 20rpx;
	position: relative;
}

.icon-phone::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 24rpx;
	height: 36rpx;
	border: 3rpx solid #999;
	border-radius: 6rpx;
}

.icon-phone::after {
	content: '';
	position: absolute;
	bottom: 6rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 10rpx;
	height: 10rpx;
	border: 2rpx solid #999;
	border-radius: 50%;
}

.icon-lock::before {
	content: '';
	position: absolute;
	bottom: 4rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 28rpx;
	height: 20rpx;
	background: #999;
	border-radius: 4rpx;
}

.icon-lock::after {
	content: '';
	position: absolute;
	top: 4rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 18rpx;
	height: 14rpx;
	border: 3rpx solid #999;
	border-bottom: none;
	border-radius: 10rpx 10rpx 0 0;
}

.input-field {
	flex: 1;
	font-size: 34rpx;
	color: #333333;
}

.toggle-password {
	padding: 10rpx;
	width: 40rpx;
	height: 40rpx;
}

.eye-icon {
	width: 100%;
	height: 100%;
	position: relative;
}

.eye-icon::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 28rpx;
	height: 16rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
}

.eye-icon::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 10rpx;
	height: 10rpx;
	background: #999;
	border-radius: 50%;
}

.eye-icon.open::before {
	border-color: #2196F3;
}

.eye-icon.open::after {
	background: #2196F3;
}

.login-btn {
	width: 100%;
	height: 110rpx;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	border: none;
	border-radius: 20rpx;
	color: #FFFFFF;
	font-size: 38rpx;
	font-weight: bold;
	letter-spacing: 8rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.login-btn:active {
	opacity: 0.9;
	transform: scale(0.98);
}

.login-btn[disabled] {
	opacity: 0.6;
}

.login-footer {
	display: flex;
	justify-content: center;
	align-items: center;
	margin-top: 40rpx;
}

.link {
	font-size: 30rpx;
	color: #2196F3;
	padding: 10rpx 20rpx;
}

.divider {
	color: #DDDDDD;
	margin: 0 10rpx;
}

.bottom-tips {
	position: fixed;
	bottom: 60rpx;
	left: 0;
	right: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	padding-bottom: env(safe-area-inset-bottom);
}

.tip-icon-box {
	width: 28rpx;
	height: 28rpx;
	border: 3rpx solid #999;
	border-radius: 50%;
	margin-right: 10rpx;
	position: relative;
}

.tip-icon-box::before {
	content: '!';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	font-size: 20rpx;
	font-weight: bold;
	color: #999;
}

.tip-text {
	font-size: 26rpx;
	color: #999999;
}
</style>
