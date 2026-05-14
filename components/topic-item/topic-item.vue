<template>
	<view class="topic-item">
		<navigator :url="'/pages/class-list/class-list?id='+item._id+'&name='+item.name" class="box" v-if="!isMore">
			<image :src="item.picurl" mode="aspectFill" class='pic'></image>
			<view class="mask">{{item.name}}</view>
			<view class="update">{{formatTimeDiff(item.updateTime)}}</view>
		</navigator>
		<navigator url="/pages/classified/classified" open-type="reLaunch" class="box more" v-if="isMore">
			<image src="/common/images/more.jpg" mode="aspectFill" class='pic'></image>
			<view class="mask">
				<uni-icons type="more-filled" size="34" color="#fff"></uni-icons>
				<view class="text">更多</view>
			</view>
		</navigator>
	</view>
</template>

<script setup>
import {formatTimeDiff} from '@/utils/common.js'

defineProps({
	isMore:{
		type:Boolean,
		default:false
	},
	item:{
		type:Object,
		default(){
			return{
				name:'默认标题',
				picurl:"/common/images/classify1.jpg",
				updateTime:Date.now() - 1000*60*60*5,
			}
			
		}
	}
})

</script>

<style lang="scss" scoped>
.topic-item {
	.box {
		height: 340rpx;
		border-radius: 10rpx;
		overflow: hidden;
		position: relative;
		.pic {
			width: 100%;
			height: 100%;
		}
		.mask {
			width: 100%;
			height: 70rpx;
			font-size: 30rpx;
			position: absolute;
			bottom: 0;
			left: 0;
			background-color: rgba(0,0,0,0.2);
			color: white;
			text-align: center;
			line-height: 70rpx;
			backdrop-filter: blur(20rpx);
			font-weight: 200;
		}
		.update {
			position: absolute;
			top: 0;
			left: 0;
			height: 40rpx;
			background-color: rgba(255,77,55,0.5);
			backdrop-filter: blur(20rpx);
			color: rgba(255,255,255,0.8);
			font-size: 20rpx;
			border-radius: 0 0 20rpx 0;
			padding: 6rpx 14rpx;
		}
	}
	.box.more {
		flex-direction: column;
		.mask {
			width: 100%;
			height: 100%;
		}
		.text {
			font-size: 28rpx;
		}
	}
}
</style>