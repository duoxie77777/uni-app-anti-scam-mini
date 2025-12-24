<template>
	<view class="users-page">
		<elder-navbar title="用户管理" />
		
		<!-- 搜索和筛选 -->
		<view class="filter-section">
			<view class="search-box">
				<text class="search-icon">🔍</text>
				<input 
					class="search-input" 
					v-model="keyword"
					placeholder="搜索用户姓名/手机号"
					@confirm="handleSearch"
				/>
			</view>
			<view class="filter-tabs">
				<view 
					class="filter-tab" 
					v-for="(item, index) in filters" 
					:key="index"
					:class="{ active: currentFilter === index }"
					@click="selectFilter(index)"
				>
					{{ item.name }}
					<text class="tab-count" v-if="item.count">({{ item.count }})</text>
				</view>
			</view>
		</view>

		<!-- 用户列表 -->
		<view class="users-list">
			<view 
				class="user-card" 
				v-for="(user, index) in userList" 
				:key="index"
				@click="goUserDetail(user)"
			>
				<view class="user-avatar">
					<text>{{ getRoleIcon(user.role) }}</text>
				</view>
				<view class="user-info">
					<view class="user-header">
						<text class="user-name">{{ user.name }}</text>
						<view class="user-role" :class="user.role">
							{{ getRoleName(user.role) }}
						</view>
					</view>
					<text class="user-phone">{{ user.phone }}</text>
					<view class="user-meta">
						<text class="meta-item">注册：{{ user.registerTime }}</text>
						<text class="meta-item" v-if="user.role === 'elder'">求助：{{ user.helpCount }}次</text>
						<text class="meta-item" v-if="user.role === 'worker'">处理：{{ user.handleCount }}次</text>
					</view>
				</view>
				<view class="user-status" :class="user.status">
					{{ user.status === 'active' ? '正常' : '禁用' }}
				</view>
			</view>
		</view>

		<!-- 加载更多 -->
		<view class="load-more" v-if="hasMore" @click="loadMore">
			<text>点击加载更多</text>
		</view>
		<view class="no-more" v-else>
			<text>— 没有更多了 —</text>
		</view>

		<!-- 悬浮按钮 -->
		<view class="float-btn" @click="showAddUser">
			<text>+</text>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			keyword: '',
			currentFilter: 0,
			filters: [
				{ name: '全部', count: 1304 },
				{ name: '老年用户', count: 1256 },
				{ name: '工作人员', count: 48 }
			],
			userList: [
				{
					id: 1,
					name: '张阿姨',
					phone: '138****1234',
					role: 'elder',
					status: 'active',
					registerTime: '2024-10-15',
					helpCount: 3
				},
				{
					id: 2,
					name: '李大爷',
					phone: '139****5678',
					role: 'elder',
					status: 'active',
					registerTime: '2024-09-20',
					helpCount: 1
				},
				{
					id: 3,
					name: '王工作人员',
					phone: '137****9012',
					role: 'worker',
					status: 'active',
					registerTime: '2024-08-01',
					handleCount: 56
				},
				{
					id: 4,
					name: '赵奶奶',
					phone: '136****3456',
					role: 'elder',
					status: 'disabled',
					registerTime: '2024-11-05',
					helpCount: 0
				},
				{
					id: 5,
					name: '陈工作人员',
					phone: '135****7890',
					role: 'worker',
					status: 'active',
					registerTime: '2024-07-15',
					handleCount: 89
				}
			],
			hasMore: true
		}
	},
	methods: {
		getRoleIcon(role) {
			const map = {
				'elder': '👴',
				'worker': '👮',
				'admin': '⚙️'
			}
			return map[role] || '👤'
		},
		getRoleName(role) {
			const map = {
				'elder': '老年用户',
				'worker': '工作人员',
				'admin': '管理员'
			}
			return map[role] || '用户'
		},
		selectFilter(index) {
			this.currentFilter = index
		},
		handleSearch() {
			uni.showToast({
				title: '搜索：' + this.keyword,
				icon: 'none'
			})
		},
		goUserDetail(user) {
			uni.navigateTo({
				url: '/pages/admin/users/detail?id=' + user.id
			})
		},
		loadMore() {
			uni.showLoading({ title: '加载中...' })
			setTimeout(() => {
				uni.hideLoading()
				this.hasMore = false
			}, 1000)
		},
		showAddUser() {
			uni.showActionSheet({
				itemList: ['添加老年用户', '添加工作人员'],
				success: (res) => {
					const role = res.tapIndex === 0 ? 'elder' : 'worker'
					uni.navigateTo({
						url: '/pages/admin/users/add?role=' + role
					})
				}
			})
		}
	}
}
</script>

<style scoped>
.users-page {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 40rpx;
}

.filter-section {
	background: #FFFFFF;
	padding: 24rpx 32rpx;
}

.search-box {
	display: flex;
	align-items: center;
	background: #F5F5F5;
	border-radius: 40rpx;
	padding: 0 28rpx;
	height: 80rpx;
	margin-bottom: 20rpx;
}

.search-icon {
	font-size: 32rpx;
	margin-right: 12rpx;
}

.search-input {
	flex: 1;
	font-size: 30rpx;
}

.filter-tabs {
	display: flex;
	gap: 20rpx;
}

.filter-tab {
	padding: 12rpx 28rpx;
	background: #F5F5F5;
	border-radius: 30rpx;
	font-size: 28rpx;
	color: #666666;
}

.filter-tab.active {
	background: #2C3E50;
	color: #FFFFFF;
}

.tab-count {
	font-size: 24rpx;
	opacity: 0.8;
}

.users-list {
	padding: 24rpx 32rpx;
}

.user-card {
	display: flex;
	align-items: center;
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 28rpx 24rpx;
	margin-bottom: 20rpx;
	box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
}

.user-avatar {
	width: 100rpx;
	height: 100rpx;
	background: #F5F5F5;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 48rpx;
	margin-right: 24rpx;
}

.user-info {
	flex: 1;
}

.user-header {
	display: flex;
	align-items: center;
	margin-bottom: 8rpx;
}

.user-name {
	font-size: 34rpx;
	font-weight: bold;
	color: #333333;
	margin-right: 12rpx;
}

.user-role {
	padding: 4rpx 12rpx;
	font-size: 22rpx;
	border-radius: 8rpx;
}

.user-role.elder {
	background: #FFE8E8;
	color: #FF4757;
}

.user-role.worker {
	background: #E8F4FF;
	color: #3498DB;
}

.user-phone {
	display: block;
	font-size: 28rpx;
	color: #666666;
	margin-bottom: 8rpx;
}

.user-meta {
	display: flex;
	gap: 20rpx;
}

.meta-item {
	font-size: 24rpx;
	color: #999999;
}

.user-status {
	padding: 8rpx 20rpx;
	font-size: 26rpx;
	border-radius: 20rpx;
}

.user-status.active {
	background: #E8FFE8;
	color: #27AE60;
}

.user-status.disabled {
	background: #F5F5F5;
	color: #999999;
}

.load-more,
.no-more {
	text-align: center;
	padding: 32rpx;
	font-size: 28rpx;
	color: #999999;
}

.load-more text {
	color: #3498DB;
}

.float-btn {
	position: fixed;
	right: 40rpx;
	bottom: 120rpx;
	width: 100rpx;
	height: 100rpx;
	background: #2C3E50;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 8rpx 30rpx rgba(44, 62, 80, 0.3);
}

.float-btn text {
	font-size: 56rpx;
	color: #FFFFFF;
}
</style>
