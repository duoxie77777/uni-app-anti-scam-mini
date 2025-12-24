<template>
	<view class="phones-page">
		<elder-navbar title="常用电话" />
		
		<view class="phones-content">
			<!-- 紧急电话 -->
			<view class="section">
				<text class="section-title">🚨 紧急求助电话</text>
				<view class="phone-list urgent">
					<view 
						class="phone-card urgent-card" 
						v-for="(item, index) in urgentPhones" 
						:key="index"
						@click="callPhone(item.phone)"
					>
						<view class="phone-icon-wrapper">
							<text class="phone-icon">{{ item.icon }}</text>
						</view>
						<view class="phone-info">
							<text class="phone-name">{{ item.name }}</text>
							<text class="phone-number">{{ item.phone }}</text>
						</view>
						<view class="call-btn">
							<text class="call-icon">📞</text>
							<text class="call-text">拨打</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 反诈热线 -->
			<view class="section">
				<text class="section-title">🛡️ 反诈专线</text>
				<view class="phone-list">
					<view 
						class="phone-card" 
						v-for="(item, index) in antifraudPhones" 
						:key="index"
						@click="callPhone(item.phone)"
					>
						<view class="phone-icon-wrapper" :style="{ background: item.color }">
							<text class="phone-icon">{{ item.icon }}</text>
						</view>
						<view class="phone-info">
							<text class="phone-name">{{ item.name }}</text>
							<text class="phone-desc">{{ item.desc }}</text>
							<text class="phone-number">{{ item.phone }}</text>
						</view>
						<view class="call-btn">
							<text class="call-icon">📞</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 银行客服 -->
			<view class="section">
				<text class="section-title">🏦 银行客服电话</text>
				<view class="phone-grid">
					<view 
						class="phone-grid-item" 
						v-for="(item, index) in bankPhones" 
						:key="index"
						@click="callPhone(item.phone)"
					>
						<text class="grid-name">{{ item.name }}</text>
						<text class="grid-phone">{{ item.phone }}</text>
					</view>
				</view>
			</view>

			<!-- 我的收藏 -->
			<view class="section">
				<view class="section-header">
					<text class="section-title">⭐ 我的收藏</text>
					<text class="add-btn" @click="showAddModal = true">+ 添加</text>
				</view>
				<view class="phone-list" v-if="favoritePhones.length > 0">
					<view 
						class="phone-card" 
						v-for="(item, index) in favoritePhones" 
						:key="index"
					>
					<view class="phone-icon-wrapper" style="background: #E3F2FD;">
						<text class="phone-icon">{{ item.icon || '👤' }}</text>
					</view>
						<view class="phone-info" @click="callPhone(item.phone)">
							<text class="phone-name">{{ item.name }}</text>
							<text class="phone-number">{{ item.phone }}</text>
						</view>
						<view class="delete-btn" @click="deleteFavorite(index)">
							<text>删除</text>
						</view>
					</view>
				</view>
				<view class="empty-tip" v-else>
					<text class="empty-icon">📱</text>
					<text class="empty-text">暂无收藏的电话</text>
					<text class="empty-desc">点击上方"添加"按钮添加常用电话</text>
				</view>
			</view>

			<!-- 温馨提示 -->
			<view class="tips-card">
				<text class="tips-title">💡 温馨提示</text>
				<text class="tips-content">
					1. 遇到诈骗请第一时间拨打110报警\n
					2. 96110是官方反诈预警电话，接到请务必接听\n
					3. 银行客服不会索要密码和验证码\n
					4. 如有疑问，可拨打12345市民热线咨询
				</text>
			</view>
		</view>

		<!-- 添加收藏弹窗 -->
		<view class="modal-mask" v-if="showAddModal" @click="showAddModal = false">
			<view class="modal-content" @click.stop>
				<text class="modal-title">添加常用电话</text>
				<view class="modal-form">
					<view class="form-item">
						<text class="form-label">姓名/备注</text>
						<input 
							class="form-input" 
							v-model="newPhone.name" 
							placeholder="如：儿子、女儿、社区"
						/>
					</view>
					<view class="form-item">
						<text class="form-label">电话号码</text>
						<input 
							class="form-input" 
							type="number"
							v-model="newPhone.phone" 
							placeholder="请输入电话号码"
							maxlength="11"
						/>
					</view>
				</view>
				<view class="modal-actions">
					<button class="modal-btn cancel" @click="showAddModal = false">取消</button>
					<button class="modal-btn confirm" @click="addFavorite">确定添加</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import { makePhoneCall, showConfirm } from '@/utils/common.js'

export default {
	data() {
		return {
			showAddModal: false,
			newPhone: {
				name: '',
				phone: ''
			},
			urgentPhones: [
				{ icon: '🚔', name: '报警电话', phone: '110' },
				{ icon: '🚑', name: '急救电话', phone: '120' },
				{ icon: '🚒', name: '火警电话', phone: '119' }
			],
			antifraudPhones: [
				{ 
					icon: '🛡️', 
					name: '全国反诈热线', 
					phone: '96110',
					desc: '反诈预警、咨询举报',
					color: '#FFE8E8'
				},
				{ 
					icon: '📞', 
					name: '市民服务热线', 
					phone: '12345',
					desc: '政务咨询、投诉建议',
					color: '#E8F4FF'
				},
				{ 
					icon: '👮', 
					name: '网络报警', 
					phone: '110',
					desc: '网络诈骗举报',
					color: '#E8FFE8'
				}
			],
			bankPhones: [
				{ name: '工商银行', phone: '95588' },
				{ name: '建设银行', phone: '95533' },
				{ name: '农业银行', phone: '95599' },
				{ name: '中国银行', phone: '95566' },
				{ name: '交通银行', phone: '95559' },
				{ name: '邮储银行', phone: '95580' }
			],
			favoritePhones: []
		}
	},
	onLoad() {
		this.loadFavorites()
	},
	methods: {
		callPhone(phone) {
			makePhoneCall(phone)
		},
		loadFavorites() {
			try {
				const data = uni.getStorageSync('favoritePhones')
				if (data) {
					this.favoritePhones = JSON.parse(data)
				}
			} catch (e) {
				console.error('加载收藏失败', e)
			}
		},
		saveFavorites() {
			uni.setStorageSync('favoritePhones', JSON.stringify(this.favoritePhones))
		},
		addFavorite() {
			if (!this.newPhone.name) {
				uni.showToast({ title: '请输入姓名', icon: 'none' })
				return
			}
			if (!this.newPhone.phone) {
				uni.showToast({ title: '请输入电话号码', icon: 'none' })
				return
			}
			
			this.favoritePhones.push({
				name: this.newPhone.name,
				phone: this.newPhone.phone,
				icon: '👤'
			})
			this.saveFavorites()
			
			this.newPhone = { name: '', phone: '' }
			this.showAddModal = false
			
			uni.showToast({ title: '添加成功', icon: 'success' })
		},
		async deleteFavorite(index) {
			const confirmed = await showConfirm('确定要删除这个电话吗？')
			if (confirmed) {
				this.favoritePhones.splice(index, 1)
				this.saveFavorites()
				uni.showToast({ title: '已删除', icon: 'success' })
			}
		}
	}
}
</script>

<style scoped>
.phones-page {
	min-height: 100vh;
	background: #F5F5F5;
}

.phones-content {
	padding: 24rpx 32rpx;
}

.section {
	margin-bottom: 32rpx;
}

.section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.section-title {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 20rpx;
}

.add-btn {
	font-size: 30rpx;
	color: #2196F3;
	padding: 8rpx 20rpx;
}

.phone-list {
	display: flex;
	flex-direction: column;
	gap: 16rpx;
}

.phone-card {
	display: flex;
	align-items: center;
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 28rpx 24rpx;
	box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
}

.urgent-card {
	background: linear-gradient(135deg, #E3F2FD, #FFFFFF);
	border: 2rpx solid #BBDEFB;
}

.phone-icon-wrapper {
	width: 90rpx;
	height: 90rpx;
	background: #F5F5F5;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 24rpx;
}

.urgent-card .phone-icon-wrapper {
	background: #2196F3;
}

.phone-icon {
	font-size: 44rpx;
}

.urgent-card .phone-icon {
	filter: brightness(0) invert(1);
}

.phone-info {
	flex: 1;
}

.phone-name {
	display: block;
	font-size: 34rpx;
	font-weight: bold;
	color: #333333;
}

.phone-desc {
	display: block;
	font-size: 26rpx;
	color: #999999;
	margin-top: 4rpx;
}

.phone-number {
	display: block;
	font-size: 36rpx;
	color: #2196F3;
	font-weight: bold;
	margin-top: 8rpx;
}

.call-btn {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 16rpx 24rpx;
	background: #2196F3;
	border-radius: 16rpx;
}

.call-icon {
	font-size: 36rpx;
	filter: brightness(0) invert(1);
}

.call-text {
	font-size: 24rpx;
	color: #FFFFFF;
	margin-top: 4rpx;
}

.delete-btn {
	padding: 16rpx 24rpx;
	background: #F5F5F5;
	border-radius: 12rpx;
	font-size: 28rpx;
	color: #999999;
}

.phone-grid {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 16rpx;
}

.phone-grid-item {
	background: #FFFFFF;
	border-radius: 16rpx;
	padding: 24rpx;
	text-align: center;
}

.grid-name {
	display: block;
	font-size: 30rpx;
	color: #666666;
	margin-bottom: 8rpx;
}

.grid-phone {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
}

.empty-tip {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 60rpx 40rpx;
	text-align: center;
}

.empty-icon {
	display: block;
	font-size: 80rpx;
	margin-bottom: 20rpx;
}

.empty-text {
	display: block;
	font-size: 32rpx;
	color: #999999;
	margin-bottom: 12rpx;
}

.empty-desc {
	display: block;
	font-size: 28rpx;
	color: #CCCCCC;
}

.tips-card {
	background: #FFF9E6;
	border-radius: 20rpx;
	padding: 28rpx;
	border: 2rpx solid #FFE8B3;
}

.tips-title {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #E6A23C;
	margin-bottom: 16rpx;
}

.tips-content {
	font-size: 28rpx;
	color: #996600;
	line-height: 1.8;
	white-space: pre-line;
}

/* 弹窗样式 */
.modal-mask {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: rgba(0, 0, 0, 0.5);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 1000;
}

.modal-content {
	width: 600rpx;
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 40rpx;
}

.modal-title {
	display: block;
	font-size: 38rpx;
	font-weight: bold;
	color: #333333;
	text-align: center;
	margin-bottom: 40rpx;
}

.modal-form {
	margin-bottom: 40rpx;
}

.form-item {
	margin-bottom: 28rpx;
}

.form-label {
	display: block;
	font-size: 30rpx;
	color: #666666;
	margin-bottom: 12rpx;
}

.form-input {
	width: 100%;
	height: 90rpx;
	background: #F8F8F8;
	border-radius: 12rpx;
	padding: 0 24rpx;
	font-size: 32rpx;
	box-sizing: border-box;
}

.modal-actions {
	display: flex;
	gap: 24rpx;
}

.modal-btn {
	flex: 1;
	height: 90rpx;
	border-radius: 45rpx;
	font-size: 32rpx;
	font-weight: bold;
}

.modal-btn.cancel {
	background: #F5F5F5;
	color: #666666;
}

.modal-btn.confirm {
	background: #2196F3;
	color: #FFFFFF;
}
</style>
