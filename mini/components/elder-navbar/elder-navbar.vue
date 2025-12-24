<template>
	<view class="elder-navbar">
		<view class="navbar-status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
		<view class="navbar-content">
			<view class="navbar-left" @click="handleBack" v-if="showBack">
				<text class="back-icon">←</text>
				<text class="back-text">返回</text>
			</view>
			<view class="navbar-left" v-else></view>
			<view class="navbar-title">
				<text class="title-text">{{ title }}</text>
			</view>
			<view class="navbar-right">
				<slot name="right"></slot>
			</view>
		</view>
	</view>
	<!-- 占位元素 -->
	<view class="navbar-placeholder" :style="{ height: (statusBarHeight + 100) + 'px' }"></view>
</template>

<script>
export default {
	name: 'ElderNavbar',
	props: {
		title: {
			type: String,
			default: ''
		},
		showBack: {
			type: Boolean,
			default: true
		},
		backUrl: {
			type: String,
			default: ''
		}
	},
	data() {
		return {
			statusBarHeight: 20
		}
	},
	created() {
		const systemInfo = uni.getSystemInfoSync()
		this.statusBarHeight = systemInfo.statusBarHeight || 20
	},
	methods: {
		handleBack() {
			if (this.backUrl) {
				uni.navigateTo({
					url: this.backUrl
				})
			} else {
				uni.navigateBack({
					fail: () => {
						uni.switchTab({
							url: '/pages/elder/home/home'
						})
					}
				})
			}
		}
	}
}
</script>

<style scoped>
.elder-navbar {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 999;
	background: linear-gradient(135deg, #42A5F5, #2196F3);
}

.navbar-status-bar {
	width: 100%;
}

.navbar-content {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 100rpx;
	padding: 0 24rpx;
}

.navbar-left {
	display: flex;
	align-items: center;
	min-width: 140rpx;
}

.back-icon {
	font-size: 44rpx;
	color: #FFFFFF;
	font-weight: bold;
}

.back-text {
	font-size: 32rpx;
	color: #FFFFFF;
	margin-left: 8rpx;
}

.navbar-title {
	flex: 1;
	text-align: center;
}

.title-text {
	font-size: 40rpx;
	font-weight: bold;
	color: #FFFFFF;
	letter-spacing: 4rpx;
}

.navbar-right {
	min-width: 140rpx;
	display: flex;
	justify-content: flex-end;
}

.navbar-placeholder {
	width: 100%;
}
</style>
