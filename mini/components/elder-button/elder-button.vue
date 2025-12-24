<template>
	<button 
		class="elder-button" 
		:class="[type, size, { disabled: disabled, loading: loading }]"
		:disabled="disabled || loading"
		@click="handleClick"
	>
		<text v-if="loading" class="loading-icon">⏳</text>
		<text class="button-text">{{ text }}</text>
	</button>
</template>

<script>
export default {
	name: 'ElderButton',
	props: {
		text: {
			type: String,
			default: '按钮'
		},
		type: {
			type: String,
			default: 'primary' // primary, danger, warning, success, default
		},
		size: {
			type: String,
			default: 'large' // large, medium, small
		},
		disabled: {
			type: Boolean,
			default: false
		},
		loading: {
			type: Boolean,
			default: false
		}
	},
	methods: {
		handleClick() {
			if (!this.disabled && !this.loading) {
				this.$emit('click')
			}
		}
	}
}
</script>

<style scoped>
.elder-button {
	display: flex;
	align-items: center;
	justify-content: center;
	border: none;
	border-radius: 16rpx;
	font-weight: bold;
	transition: all 0.3s;
}

/* 尺寸 - 适老化大按钮 */
.large {
	width: 100%;
	height: 120rpx;
	font-size: 40rpx;
	padding: 0 40rpx;
}

.medium {
	height: 100rpx;
	font-size: 36rpx;
	padding: 0 60rpx;
}

.small {
	height: 80rpx;
	font-size: 32rpx;
	padding: 0 40rpx;
}

/* 类型 */
.primary {
	background: linear-gradient(135deg, #42A5F5, #2196F3);
	color: #FFFFFF;
}

.primary:active {
	background: linear-gradient(135deg, #2196F3, #1976D2);
}

.danger {
	background: linear-gradient(135deg, #EF5350, #E53935);
	color: #FFFFFF;
}

.warning {
	background: linear-gradient(135deg, #FFA502, #FF7F00);
	color: #FFFFFF;
}

.success {
	background: linear-gradient(135deg, #2ED573, #1ABC9C);
	color: #FFFFFF;
}

.default {
	background: #F5F5F5;
	color: #333333;
	border: 2rpx solid #DDDDDD;
}

/* 禁用状态 */
.disabled {
	opacity: 0.5;
	pointer-events: none;
}

.loading {
	opacity: 0.8;
}

.loading-icon {
	margin-right: 10rpx;
	animation: rotate 1s linear infinite;
}

@keyframes rotate {
	from { transform: rotate(0deg); }
	to { transform: rotate(360deg); }
}

.button-text {
	letter-spacing: 4rpx;
}
</style>
