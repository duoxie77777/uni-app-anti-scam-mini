<template>
	<view class="elder-tabbar">
		<view 
			class="tabbar-item" 
			v-for="(item, index) in tabs" 
			:key="index"
			:class="{ active: currentIndex === index }"
			@click="handleTabClick(index, item)"
		>
			<view class="tabbar-icon-box" :class="'icon-' + item.icon"></view>
			<text class="tabbar-text">{{ item.text }}</text>
		</view>
	</view>
	<!-- 占位元素 -->
	<view class="tabbar-placeholder"></view>
</template>

<script>
export default {
	name: 'ElderTabbar',
	props: {
		tabs: {
			type: Array,
			default: () => []
		},
		currentIndex: {
			type: Number,
			default: 0
		}
	},
	methods: {
		handleTabClick(index, item) {
			if (index !== this.currentIndex) {
				this.$emit('change', index)
				if (item.url) {
					uni.redirectTo({
						url: item.url
					})
				}
			}
		}
	}
}
</script>

<style scoped>
.elder-tabbar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	align-items: center;
	justify-content: space-around;
	height: 140rpx;
	background: #FFFFFF;
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.1);
	padding-bottom: env(safe-area-inset-bottom);
	z-index: 999;
}

.tabbar-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	flex: 1;
	height: 100%;
	transition: all 0.3s;
}

.tabbar-icon-box {
	width: 48rpx;
	height: 48rpx;
	margin-bottom: 8rpx;
	position: relative;
	transition: all 0.3s;
}

/* 首页图标 */
.icon-home::before {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 36rpx;
	height: 24rpx;
	border: 4rpx solid #999;
	border-top: none;
}

.icon-home::after {
	content: '';
	position: absolute;
	top: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 0;
	height: 0;
	border-left: 24rpx solid transparent;
	border-right: 24rpx solid transparent;
	border-bottom: 20rpx solid #999;
}

.tabbar-item.active .icon-home::before {
	border-color: #2196F3;
}

.tabbar-item.active .icon-home::after {
	border-bottom-color: #2196F3;
}

/* 知识图标 */
.icon-book::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 36rpx;
	height: 40rpx;
	border: 4rpx solid #999;
	border-radius: 4rpx 8rpx 8rpx 4rpx;
}

.icon-book::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 8rpx;
	transform: translateY(-50%);
	width: 4rpx;
	height: 32rpx;
	background: #999;
}

.tabbar-item.active .icon-book::before {
	border-color: #2196F3;
}

.tabbar-item.active .icon-book::after {
	background: #2196F3;
}

/* 案例图标 */
.icon-case::before {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 36rpx;
	height: 40rpx;
	border: 4rpx solid #999;
	border-radius: 4rpx;
}

.icon-case::after {
	content: '';
	position: absolute;
	top: 16rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 20rpx;
	height: 4rpx;
	background: #999;
	box-shadow: 0 10rpx 0 #999, 0 20rpx 0 #999;
}

.tabbar-item.active .icon-case::before {
	border-color: #2196F3;
}

.tabbar-item.active .icon-case::after {
	background: #2196F3;
	box-shadow: 0 10rpx 0 #2196F3, 0 20rpx 0 #2196F3;
}

/* 我的图标 */
.icon-user::before {
	content: '';
	position: absolute;
	top: 4rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 20rpx;
	height: 20rpx;
	border: 4rpx solid #999;
	border-radius: 50%;
}

.icon-user::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 36rpx;
	height: 18rpx;
	border: 4rpx solid #999;
	border-bottom: none;
	border-radius: 18rpx 18rpx 0 0;
}

.tabbar-item.active .icon-user::before,
.tabbar-item.active .icon-user::after {
	border-color: #2196F3;
}

.tabbar-text {
	font-size: 26rpx;
	color: #999999;
	transition: all 0.3s;
}

.tabbar-item.active .tabbar-icon-box {
	transform: scale(1.1);
}

.tabbar-item.active .tabbar-text {
	color: #2196F3;
	font-weight: bold;
}

.tabbar-placeholder {
	height: 160rpx;
	padding-bottom: env(safe-area-inset-bottom);
}
</style>
