<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
			// 检查登录状态
			this.checkLogin()
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		},
		methods: {
			checkLogin() {
				const token = uni.getStorageSync('token')
				const userInfo = uni.getStorageSync('userInfo')
				
				if (!token || !userInfo) {
					// 未登录，跳转到登录页
					uni.reLaunch({
						url: '/pages/login/login'
					})
				} else {
					// 已登录，根据角色跳转到对应首页
					try {
						const user = JSON.parse(userInfo)
						let homePage = '/pages/elder/home/home'
						
						if (user.role === 'worker') {
							homePage = '/pages/worker/workbench/workbench'
						} else if (user.role === 'admin') {
							homePage = '/pages/admin/dashboard/dashboard'
						}
						
						// 如果当前不在首页，则跳转
						const pages = getCurrentPages()
						if (pages.length === 0) {
							uni.reLaunch({
								url: homePage
							})
						}
					} catch (e) {
						console.error('解析用户信息失败', e)
						uni.reLaunch({
							url: '/pages/login/login'
						})
					}
				}
			}
		}
	}
</script>

<style>
	/* 全局样式 - 适老化设计 */
	page {
		background-color: #F5F5F5;
		font-size: 32rpx;
		color: #333333;
		line-height: 1.6;
	}
	
	/* 适老化字体大小 */
	.text-xl {
		font-size: 44rpx;
	}
	
	.text-lg {
		font-size: 38rpx;
	}
	
	.text-md {
		font-size: 32rpx;
	}
	
	.text-sm {
		font-size: 28rpx;
	}
	
	.text-xs {
		font-size: 24rpx;
	}
	
	/* 高对比度颜色 */
	.text-primary {
		color: #2196F3;
	}
	
	.text-success {
		color: #27AE60;
	}
	
	.text-warning {
		color: #F39C12;
	}
	
	.text-danger {
		color: #E74C3C;
	}
	
	.text-info {
		color: #3498DB;
	}
	
	.text-muted {
		color: #999999;
	}
	
	/* 背景色 */
	.bg-primary {
		background-color: #2196F3;
	}
	
	.bg-white {
		background-color: #FFFFFF;
	}
	
	.bg-light {
		background-color: #F5F5F5;
	}
	
	/* 间距 */
	.p-sm {
		padding: 16rpx;
	}
	
	.p-md {
		padding: 24rpx;
	}
	
	.p-lg {
		padding: 32rpx;
	}
	
	.m-sm {
		margin: 16rpx;
	}
	
	.m-md {
		margin: 24rpx;
	}
	
	.m-lg {
		margin: 32rpx;
	}
	
	/* 圆角 */
	.rounded-sm {
		border-radius: 12rpx;
	}
	
	.rounded-md {
		border-radius: 20rpx;
	}
	
	.rounded-lg {
		border-radius: 32rpx;
	}
	
	.rounded-full {
		border-radius: 50%;
	}
	
	/* Flex布局 */
	.flex {
		display: flex;
	}
	
	.flex-col {
		flex-direction: column;
	}
	
	.items-center {
		align-items: center;
	}
	
	.justify-center {
		justify-content: center;
	}
	
	.justify-between {
		justify-content: space-between;
	}
	
	.flex-1 {
		flex: 1;
	}
	
	/* 文字样式 */
	.font-bold {
		font-weight: bold;
	}
	
	.text-center {
		text-align: center;
	}
	
	/* 安全区域适配 */
	.safe-area-bottom {
		padding-bottom: env(safe-area-inset-bottom);
	}
	
	/* 隐藏滚动条 */
	::-webkit-scrollbar {
		display: none;
		width: 0;
		height: 0;
		color: transparent;
	}
	
	/* 按钮点击效果 */
	button::after {
		border: none;
	}
	
	button {
		margin: 0;
		padding: 0;
		background: none;
	}
</style>
