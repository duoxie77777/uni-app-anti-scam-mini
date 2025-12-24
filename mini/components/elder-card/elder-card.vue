<template>
	<view class="elder-card" :class="{ 'clickable': clickable }" @click="handleClick">
		<view class="card-header" v-if="title || $slots.header">
			<slot name="header">
				<text class="card-title">{{ title }}</text>
				<text class="card-subtitle" v-if="subtitle">{{ subtitle }}</text>
			</slot>
		</view>
		<view class="card-body">
			<slot></slot>
		</view>
		<view class="card-footer" v-if="$slots.footer">
			<slot name="footer"></slot>
		</view>
	</view>
</template>

<script>
export default {
	name: 'ElderCard',
	props: {
		title: {
			type: String,
			default: ''
		},
		subtitle: {
			type: String,
			default: ''
		},
		clickable: {
			type: Boolean,
			default: false
		}
	},
	methods: {
		handleClick() {
			if (this.clickable) {
				this.$emit('click')
			}
		}
	}
}
</script>

<style scoped>
.elder-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.clickable {
	transition: all 0.3s;
}

.clickable:active {
	transform: scale(0.98);
	box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.card-header {
	margin-bottom: 24rpx;
	padding-bottom: 20rpx;
	border-bottom: 2rpx solid #F0F0F0;
}

.card-title {
	font-size: 38rpx;
	font-weight: bold;
	color: #333333;
	display: block;
}

.card-subtitle {
	font-size: 28rpx;
	color: #999999;
	margin-top: 8rpx;
	display: block;
}

.card-body {
	font-size: 32rpx;
	color: #666666;
	line-height: 1.8;
}

.card-footer {
	margin-top: 24rpx;
	padding-top: 20rpx;
	border-top: 2rpx solid #F0F0F0;
}
</style>
