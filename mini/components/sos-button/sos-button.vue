<template>
	<view class="sos-button-wrapper" @click="handleSOS">
		<view class="sos-button" :class="{ pressing: isPressing }">
			<view class="sos-inner">
				<text class="sos-icon">SOS</text>
				<text class="sos-text">一键求助</text>
			</view>
		</view>
		<view class="sos-ripple" v-if="showRipple"></view>
	</view>
</template>

<script>
export default {
	name: 'SosButton',
	props: {
		phoneNumber: {
			type: String,
			default: '110'
		}
	},
	data() {
		return {
			isPressing: false,
			showRipple: true
		}
	},
	methods: {
		handleSOS() {
			this.isPressing = true
			
			uni.showModal({
				title: '紧急求助',
				content: '确定要拨打求助电话吗？',
				confirmText: '立即拨打',
				confirmColor: '#2196F3',
				success: (res) => {
					if (res.confirm) {
						this.$emit('sos')
						uni.makePhoneCall({
							phoneNumber: this.phoneNumber,
							fail: () => {
								uni.showToast({
									title: '拨号失败，请手动拨打',
									icon: 'none'
								})
							}
						})
					}
				},
				complete: () => {
					this.isPressing = false
				}
			})
		}
	}
}
</script>

<style scoped>
.sos-button-wrapper {
	position: relative;
	width: 200rpx;
	height: 200rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.sos-button {
	width: 180rpx;
	height: 180rpx;
	border-radius: 50%;
	background: linear-gradient(145deg, #42A5F5, #2196F3);
	box-shadow: 0 10rpx 40rpx rgba(33, 150, 243, 0.5);
	display: flex;
	align-items: center;
	justify-content: center;
	transition: all 0.3s;
	z-index: 2;
}

.sos-button.pressing {
	transform: scale(0.95);
	box-shadow: 0 5rpx 20rpx rgba(33, 150, 243, 0.5);
}

.sos-inner {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}

.sos-icon {
	font-size: 40rpx;
    color: #fff;
	margin-bottom: 8rpx;
}

.sos-text {
	font-size: 26rpx;
	color: #FFFFFF;
	font-weight: bold;
	letter-spacing: 2rpx;
}

.sos-ripple {
	position: absolute;
	width: 180rpx;
	height: 180rpx;
	border-radius: 50%;
	border: 4rpx solid #2196F3;
	animation: ripple 2s ease-out infinite;
	z-index: 1;
}

@keyframes ripple {
	0% {
		transform: scale(1);
		opacity: 0.8;
	}
	100% {
		transform: scale(1.5);
		opacity: 0;
	}
}
</style>
