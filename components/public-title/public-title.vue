<template>
	<view class="container">
		<view class="title">
			<slot name="title"></slot>
		</view>
		<view class="custom">
			<slot name="custom"></slot>
		</view>
	</view>
</template>

<script setup>
	
</script>

<style lang="scss" scoped>
.container {
	display: flex;
	justify-content: space-between;
	font-size: 40rpx;
	margin-left: 30rpx;
	.custom {
		margin-right: 5rpx;
	}
}
</style>