<template>
	<view class="elder-input-wrapper">
		<text class="input-label" v-if="label">{{ label }}</text>
		<view class="input-container" :class="{ focused: isFocused, error: error }">
			<input
				class="elder-input"
				:type="type"
				:value="modelValue"
				:placeholder="placeholder"
				:maxlength="maxlength"
				:disabled="disabled"
				:password="password"
				@input="handleInput"
				@focus="handleFocus"
				@blur="handleBlur"
			/>
			<view class="input-clear" v-if="clearable && modelValue" @click="handleClear">
				<text class="clear-icon">✕</text>
			</view>
		</view>
		<text class="input-error" v-if="error">{{ error }}</text>
		<text class="input-hint" v-else-if="hint">{{ hint }}</text>
	</view>
</template>

<script>
export default {
	name: 'ElderInput',
	props: {
		modelValue: {
			type: [String, Number],
			default: ''
		},
		label: {
			type: String,
			default: ''
		},
		placeholder: {
			type: String,
			default: '请输入'
		},
		type: {
			type: String,
			default: 'text'
		},
		maxlength: {
			type: Number,
			default: 140
		},
		disabled: {
			type: Boolean,
			default: false
		},
		password: {
			type: Boolean,
			default: false
		},
		clearable: {
			type: Boolean,
			default: true
		},
		error: {
			type: String,
			default: ''
		},
		hint: {
			type: String,
			default: ''
		}
	},
	data() {
		return {
			isFocused: false
		}
	},
	methods: {
		handleInput(e) {
			this.$emit('update:modelValue', e.detail.value)
			this.$emit('input', e.detail.value)
		},
		handleFocus() {
			this.isFocused = true
			this.$emit('focus')
		},
		handleBlur() {
			this.isFocused = false
			this.$emit('blur')
		},
		handleClear() {
			this.$emit('update:modelValue', '')
			this.$emit('clear')
		}
	}
}
</script>

<style scoped>
.elder-input-wrapper {
	margin-bottom: 32rpx;
}

.input-label {
	display: block;
	font-size: 34rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 16rpx;
}

.input-container {
	display: flex;
	align-items: center;
	background: #F8F8F8;
	border: 4rpx solid #E0E0E0;
	border-radius: 16rpx;
	padding: 0 24rpx;
	height: 110rpx;
	transition: all 0.3s;
}

.input-container.focused {
	border-color: #FF6B6B;
	background: #FFFFFF;
	box-shadow: 0 0 20rpx rgba(255, 107, 107, 0.2);
}

.input-container.error {
	border-color: #FF4757;
	background: #FFF5F5;
}

.elder-input {
	flex: 1;
	font-size: 36rpx;
	color: #333333;
	height: 100%;
}

.elder-input::placeholder {
	color: #AAAAAA;
}

.input-clear {
	width: 60rpx;
	height: 60rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	background: #DDDDDD;
	border-radius: 50%;
}

.clear-icon {
	font-size: 28rpx;
	color: #FFFFFF;
}

.input-error {
	display: block;
	font-size: 28rpx;
	color: #FF4757;
	margin-top: 12rpx;
	padding-left: 8rpx;
}

.input-hint {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 12rpx;
	padding-left: 8rpx;
}
</style>
