<template>
	<view class="infoLayout pagecolor" v-if="userList">
		<view :style="{height:navBarHeight()+'px'}"></view>
		<view class="contanier">
			<view class="avator">
				<image src="/static/logo.png" mode="aspectFill" class="pic"></image>
			</view>
			<view class="nickname">
				{{userList.IP}}
			</view>
			<view class="adress">
				<view class="text">来自：{{userList.address.city||userList.address.province||userList.address.country}}</view>
			</view>
		</view>
		<view class="section">
			<view class="list">
				<view class="row" @click="toDownLoad">
					<view class="left">
						<uni-icons type="download" size="26" color='#28b328' class='icon'></uni-icons>
						<text>我的下载</text>
					</view>
					<view class="right">
						<text>{{userList.downloadSize}}</text>
						<uni-icons type="right" size="25" color="#ccc"></uni-icons>
					</view>
				</view>
				<view class="row" @click="toScore">
					<view class="left">
						<uni-icons type="star-filled" color="#28b328" size="26" class='icon'></uni-icons>
						<text>我的评分</text>
					</view>
					<view class="right">
						<text>{{userList.scoreSize}}</text>
						<uni-icons type="right" size="25" color="#ccc"></uni-icons>
					</view>
				</view>
				<view class="row">
					<view class="left">
						<uni-icons type="chatboxes-filled" color="#28b328" size="26" class='icon'></uni-icons>
						<text>联系客服</text>
					</view>
					<view class="right">
						<uni-icons type="right" size="25" color="#ccc"></uni-icons>
					</view>
					<!-- #ifdef MP -->
					<button open-type="contact">联系客服</button>
					<!-- #endif -->
					<!-- #ifdef H5 -->
					<button @click="onDail">拨打电话</button>
					<!-- #endif -->
				</view>
			</view>
		</view>
		<view class="section">
			<view class="list">
				<view class="row" @click="toSubscribe">
					<view class="left">
						<uni-icons type="notification-filled" size="26" color='#28b328' class='icon'></uni-icons>
						<text>订阅分析</text>
					</view>
					<view class="right">
						<uni-icons type="right" size="25" color="#ccc"></uni-icons>
					</view>
				</view>
				<view class="row" @click="toProblems">
					<view class="left">
						<uni-icons type="paperplane-filled" color="#28b328" size="26" class='icon'></uni-icons>
						<text>常见问题</text>
					</view>
					<view class="right">
						<uni-icons type="right" size="25" color="#ccc"></uni-icons>
					</view>
				</view>
			</view>
		</view>
		
	</view>
	<view class="loadingLayout" v-else>
		<view :style="{height:navBarHeight()+'px'}"></view>
		<uni-load-more status="loading"></uni-load-more>
	</view>
</template>

<script setup>
import {navBarHeight} from '@/utils/system.js'
import {apiGetUserInfo} from '@/api/apis.js'
import { request } from '../../utils/request'
import { ref } from 'vue'

// 定义数据
const userList = ref(null)
	// 拨打电话api
	function onDail(){
		uni.makePhoneCall({
			phoneNumber:'400-400-400'
		})
	}
	// 点击下载和评分跳转细节的方法
	function toDownLoad(){
		uni.navigateTo({
			url:'/pages/class-list/class-list?name=我的下载&type=download',
		})
	}
	function toScore(){
		uni.navigateTo({
			url:'/pages/class-list/class-list?name=我的评分&type=score',
		})
	}
	async function getUserInfo(){
		let res = await apiGetUserInfo()
		userList.value = res.data
	}
	// 常见问题跳转
	function toProblems(){
		uni.navigateTo({
			url:'/pages/notice/detail?id=6536358ce0ec19c8d67fbe82&name=常见问题'
		})
	}
	// 订阅分析跳转
	function toSubscribe(){
		uni.navigateTo({
			url:'/pages/notice/detail?id=65361e318b0da4ca084e3ce0&name=订阅分析'
		})
	}
	
	getUserInfo()
</script>

<style lang="scss">
.infoLayout {
	.contanier {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		padding: 40rpx 0;
		.avator {
			.pic {
				width: 200rpx;
				height: 200rpx;
				border-radius: 50%;
			}
			
		}
		.nickname {
			font-size: 60rpx;
			padding: 30rpx;
		}
		.adress {
			.text {
				color: #888;
				font-size: 40rpx;
			}
			
		}
	}
	.section {
		padding: 30rpx;
		.list {
			border: 1px solid #eee;
			box-shadow: 0 0 40rpx rgba(0,0,0,0.05);
			border-radius: 10rpx;
			.row {
				border-bottom: 1px solid #ddd;
				height: 100rpx;
				width: 100%;
				display: flex;
				justify-content: space-between;
				position: relative;
				.left {
					display: flex;
					align-items: center;
					justify-content: center;
					.icon {
						padding: 0 30rpx;
					}
					text {
						color: #666;
						font-size: 40rpx;
					}
				}
				.right {
					display: flex;
					align-items: center;
					justify-content: center;
					text {
						color: #666;
					}
				}
				button {
					width: 100%;
					height: 100%;
					opacity: 0;
					position: absolute;
					top: 0;
					left: 0;
				}
			}
			.row:last-child {
				border-bottom: 0;
			}
		}
	}
}
</style>