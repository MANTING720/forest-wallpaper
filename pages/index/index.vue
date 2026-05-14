<template>
	<view class="homeLayout pagecolor">
		<!-- 导航栏 -->
		<custom-nav-bar>推荐</custom-nav-bar>
		<!-- 轮播图 -->
		<view class="banner">
			<swiper indicator-dots autoplay interval="3000" duration="1000" indicator-color=rgba(255,255,255,0.5)
				indicator-active-color=#fff circular>
				<swiper-item v-for="item in bannerList" :key="item._id">
					<image :src="item.picurl" mode="aspectFill" @click="toAdver(item)"></image>
				</swiper-item>
			</swiper>
		</view>
		<!-- 通知 -->
		<view class="notice">
			<view class="left">
				<uni-icons type="sound-filled" size="26" color='#28b223'></uni-icons>
				<view class="text">通知</view>
			</view>
			<view class="center">
				<swiper autoplay interval="1500" vertical circular>
					<swiper-item v-for="item in noticeList" :key="item._id">
						<view class="swiper-item" @click="toNotice(item._id)">{{item.title}}</view>
					</swiper-item>
				</swiper>
			</view>
			<view class="right">
				<uni-icons type="right" size="26" color='#ccc'></uni-icons>
			</view>
		</view>
		<!-- 每日推荐 -->
		<view class="recommand">
			<public-title>
				<template #title>
					每日推荐
				</template>
				<template #custom>
					<view class="data">
						<uni-icons type="calendar" size="30" color="#28b238"></uni-icons>
						<uni-dateformat :date='Date.now()' format='dd号'></uni-dateformat>
					</view>
				</template>
			</public-title>
			<view class="content">
				<scroll-view scroll-x>
					<view class="pic" v-for="item in recommendList" :key="item._id" @click="toPreview(item)">
						<image :src="item.smallPicurl" mode="aspectFill"></image>
					</view>
				</scroll-view>
			</view>

		</view>
		<!-- 专题精选 -->
		<view class="topic">
			<public-title>
				<template #title>
					<view>专题精选</view>
				</template>
				<template #custom>
					<navigator url="/pages/classified/classified" open-type="reLaunch">More+</navigator>
				</template>
			</public-title>
			<view class="content">
				<topic-item v-for="item in topicList" :key="item._id" :item='item' class="topic-item-i"></topic-item>
				<topic-item class="topic-item-i" :isMore='true'></topic-item>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import { apiGetBanner, apiGetNotice, apiGetRecommend, apiGetTopic } from '../../api/apis'
import {onShareAppMessage,onShareTimeline} from '@dcloudio/uni-app'
// 数据
	let bannerList = ref([])
	let recommendList = ref([])
	let noticeList = ref([])
	let topicList = ref([])
// 跳转图片预览页
	function toPreview(item) {
		uni.navigateTo({
			url: `/pages/preview/preview?id=${item._id}`
		})
	}
	
// 跳转公告详情页
	function toNotice(id) {
		uni.navigateTo({
			url: `/pages/notice/detail?id=${id}&name=森林壁纸`
		})
	}
	
	// 获取轮播图的网络
	const getBanner = async() => {
		let res = await apiGetBanner()
		bannerList.value = res.data
	}
	
	// 获取每日推荐随机九张图片
	async function getRecommend() {
		let res = await apiGetRecommend()
		recommendList.value = res.data
		uni.setStorageSync('storageList',recommendList.value)
	}
	// 获取公告列表
	async function getNotice(){
		let res = await apiGetNotice({select:true})
		noticeList.value = res.data
	}
	// 获取专题精选
	async function getTopic(){
		let res = await apiGetTopic({select:true})
		topicList.value = res.data
	}
	
	// 分享好友
	onShareAppMessage(()=>{
		return{
			title:'森林壁纸',
			path:'/pages/index/index'
		}
	})
	// 分享朋友圈
	onShareTimeline(()=>{
		return{
			title:'',
		}
	})
	// banner跳转
	function toAdver(item){
		console.log(item);
		if(item.target === 'miniProgram'){
			uni.navigateToMiniProgram({
			  appId: item.appId,
			  path: item.url,
			  extraData: {
			    'data1': 'test'
			  },
			  success(res) {
			    console.log('跳转成功');
			  }
			})
		}else{
			console.log('跳转失败');
		}
		
	}
	getBanner()
	getRecommend()
	getNotice()
	getTopic()
</script>

<style lang="scss" scoped>
	.homeLayout {
		.banner {
			padding: 30rpx 0;
			width: 750rpx;

			swiper {
				width: 750rpx;
				height: 340rpx;
				padding: 0 30rpx;

				swiper-item {
					width: 100%;
					height: 100%;

					image {
						width: 100%;
						height: 100%;
						border-radius: 10rpx;
					}
				}
			}
		}

		.notice {
			width: 690rpx;
			height: 70rpx;
			line-height: 70rpx;
			margin: 0 auto;
			background-color: #fcfcfc;
			border-radius: 80rpx;
			display: flex;

			.left {
				width: 200rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				.text {
					font-weight: 50rpx;
					font-size: 28rpx;
					color: $brand-theme-color;
				}
			}

			.center {
				flex: 1;

				swiper {
					height: 100%;
					width: 100%;

					.swiper-item {
						font-size: 30rpx;
						color: #aaa;
						width: 100%;
						overflow: hidden;
						white-space: nowrap;
						text-overflow: ellipsis;
					}
				}
			}

			.right {
				width: 70rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}

		.recommand {
			padding-top: 50rpx;

			.data {
				color: $brand-theme-color;
				display: flex;
				align-items: center;
				font-size: 30rpx;
			}

			.content {
				width: 720rpx;
				margin-top: 30rpx;
				margin-left: 30rpx;

				scroll-view {
					white-space: nowrap;
					margin-bottom: 50rpx;

					.pic {
						margin-right: 15rpx;
						width: 200rpx;
						height: 450rpx;
						display: inline-block;

						image {
							width: 100%;
							height: 100%;
							border-radius: 10rpx;
						}
					}

					.pic:last-child {
						margin-right: 30rpx;
					}
				}
			}
		}

		.topic {
			.content {
				display: grid;
				gap: 15rpx;
				grid-template-columns: repeat(3, 1fr);
				padding: 10rpx 30rpx;
				margin-top: 30rpx;
			}

			navigator {
				font-size: 30rpx;
				color: #ccc;
			}
		}
	}
</style>