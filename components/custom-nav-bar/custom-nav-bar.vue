<template>
	<view class="layout">
		<view class="navBar">
			<view class="statusBar" :style="{height:getStatusHeight()+'px'}">
				
			</view>
			<view class="titleBar" :style="{height:getTitleBarHeight()+'px'}">
				<view class="title">
					<slot></slot>
				</view>
				<view class="search" @click="toSearch">
					<uni-icons type="search" size="20" class="icon"></uni-icons>
					<view class="text">
						搜索
					</view>
				</view>
			</view>
		</view>
		<view class="fill" :style="{height:navBarHeight()+'px'}">
			
		</view>
	</view>
</template>

<script setup>
import {getStatusHeight,getTitleBarHeight,navBarHeight} from '@/utils/system.js'
// 跳转搜索页
function toSearch(){
	uni.navigateTo({
		url:'/pages/search/search'
	})
}
</script>

<style lang="scss" scoped>
.layout {
	.navBar {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		z-index: 10;
		background:
		linear-gradient(to bottom,transparent,#fff 400rpx),
		linear-gradient(to right,#beecd8,#f4e2d8);
		.statusBar {
			
		}
		.titleBar {
			display: flex;
			padding: 0 30rpx;
			align-items: center;
			.title {
				font-size: 30px;
				font-weight: 500;
				padding-right: 20rpx;
			}
			.search {
				display: flex;
				background-color: rgba(255,255,255,0.5);
				border-radius: 30rpx;
				width: 200rpx;
				height: 30px;
				align-items: center;
				.icon {
					padding-left: 10rpx;
				}
				.text {
					padding-left: 20rpx;
				}
			}
		}
	}
}
</style>