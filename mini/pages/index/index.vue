<template>
	<view class="splash-page">
		<view class="splash-content">
			<view class="splash-icon-box">
				<view class="shield-icon"></view>
			</view>
			<text class="splash-title">防诈卫士</text>
			<text class="splash-subtitle">守护您的财产安全</text>
		</view>
	</view>
</template>

<script>
import { isLoggedIn, getUserRole, getHomePageByRole } from '@/utils/auth.js'

export default {
	data() {
		return {}
	},
	onLoad() {
		// 延迟跳转，展示启动页
		setTimeout(() => {
			this.checkLoginAndRedirect()
		}, 1000)
	},
	methods: {
		checkLoginAndRedirect() {
			if (isLoggedIn()) {
				// 已登录，跳转到对应角色首页
				const role = getUserRole()
				const homePage = getHomePageByRole(role)
				uni.reLaunch({ url: homePage })
			} else {
				// 未登录，跳转到登录页
				uni.reLaunch({ url: '/pages/login/login' })
			}
		}
	}
}
</script>

<style>
.splash-page {
	min-height: 100vh;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	display: flex;
	align-items: center;
	justify-content: center;
}

.splash-content {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.splash-icon-box {
	width: 160rpx;
	height: 180rpx;
	margin-bottom: 40rpx;
	position: relative;
}

.shield-icon {
	width: 100%;
	height: 100%;
	background: rgba(255, 255, 255, 0.95);
	clip-path: polygon(50% 0%, 100% 15%, 100% 60%, 50% 100%, 0% 60%, 0% 15%);
	position: relative;
}

.shield-icon::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-60%, -50%) rotate(-45deg);
	width: 50rpx;
	height: 28rpx;
	border-left: 10rpx solid #2196F3;
	border-bottom: 10rpx solid #2196F3;
}

.splash-title {
	font-size: 64rpx;
	font-weight: bold;
	color: #FFFFFF;
	letter-spacing: 12rpx;
}

.splash-subtitle {
	font-size: 32rpx;
	color: rgba(255, 255, 255, 0.9);
	margin-top: 20rpx;
}
</style>
