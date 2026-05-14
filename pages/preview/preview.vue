<template>
	<view class="preview" @click="onMask">
		<swiper circular :current='currentIndex' @change="swiperChange">
			<swiper-item  v-for="(item,index) in previewList" :key="item._id" >
				<image :src='item.picturl' v-if="index===currentIndex" mode="aspectFill"></image>
			</swiper-item>
		</swiper>
		<view class="mask" v-if="!mask">
			<view class="back" :style="{top:getStatusHeight()+'px'}" @click="goBack">
				<uni-icons type="left" color="#fff" size="22"></uni-icons>
			</view>
			<view class="count">
				{{currentIndex+1}} /{{previewList.length}}
			</view>
			<view class="time">
				<uni-dateformat :date="Date.now()" format="hh:mm"></uni-dateformat>
			</view>
			<view class="date">
				<uni-dateformat :date="Date.now()" format="yyyy / MM / dd"></uni-dateformat>
			</view>
			<view class="footer">
				<view class="box" @click="downLoadImag">
					<uni-icons type="download" size=26></uni-icons>
					<view class="text">
						下载
					</view>
				</view>
				<view class="box" @click="displayScorePopup" v-if="currentInfo">
					<uni-icons type="star" size=26></uni-icons>
					<view class="text">
						{{currentInfo.score}}分
					</view>
				</view>
				<view class="box" @click="displayInfo">
					<uni-icons type="info" size=26></uni-icons>
					<view class="text">
						详细信息
					</view>
				</view>
			</view>
		</view>
		<uni-popup ref="popup" type="bottom">
			<view class="infoPopup">
				<view class="header">
					<view></view>
					<view class="title">壁纸信息</view>
					<view class="close" @click="closePopup">
						<uni-icons type="closeempty" size="26"></uni-icons>
					</view>
				</view>
				<scroll-view scroll-y >
					<view class="content" v-if="currentInfo">
						<view class="row">
							<view class="label">
								壁纸ID:
							</view>
							<view class="text">
								<text selectable>{{currentInfo._id}}</text>
							</view>
						</view>
						<view class="row">
							<view class="label">
								发布者:
							</view>
							<view class="text">
								<text selectable>{{currentInfo.nickname}}</text>
							</view>
						</view>
						<view class="row">
							<view class="label">
								评分:
							</view>
							<view class="text ratebox">
								<uni-rate readonly touchable :value="currentInfo.score" size="20"/>
								<text selectable class="score">{{currentInfo.score}}分</text>
							</view>
							
						</view>
						<view class="row">
							<view class="label">
								摘要:
							</view>
							<view class="text">
								<text selectable>{{currentInfo.description}}</text>
							</view>
						</view>
						<view class="row">
							<view class="label">
								标签:
							</view>
							<view class="text tabs" v-for="tab in currentInfo.tabs" :key="tab">
								<view class="tab">{{tab}}</view>
							</view>
						</view>
						<view class="row">
							<view class="label">
								声明：
							</view>
							<view class="copyright text">
								图片来源网络，非盈利使用，仅学习使用！！！
							</view>
						</view>
					</view>
					
				</scroll-view>
			</view>
		</uni-popup>
		<uni-popup ref="scorePopup" type="center" :is-mask-click='false'>
			<view class="scorePopup">
				<view class="header">
					<view></view>
					<view class="title">{{isScore?'你已评分~':'壁纸信息'}}</view>
					<view class="close" @click="closeScorePopup">
						<uni-icons type="closeempty" size="26"></uni-icons>
					</view>
				</view>
				<view class="content">
					<uni-rate v-model="score" allow-half :disabled="isScore" disabled-color="#ffca3e"/>
					<text selectable class="score">{{score}}分</text>
				</view>
				<view class="footer">
					<button @click="submitScore" :disabled="!score||isScore" type="default" size="mini">确认评分</button>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import {getStatusHeight} from '@/utils/system.js'
import {onLoad} from '@dcloudio/uni-app'
import { apiGetDownloadWall, apiGetSetupScore } from '../../api/apis';

	const mask = ref(false)
	const popup = ref(null)
	const scorePopup = ref(null)
	const score = ref(0)
	let previewList = ref([])
	let currentId = ref(null)
	let currentIndex = ref(0)
	let readImgs = ref([])
	let currentInfo = ref(null)
	const isScore = ref(false)
	// 打开详情弹出层
	function displayInfo(){
		popup.value.open()
	}
	// 关闭详情弹出层
	function closePopup(){
		popup.value.close()
	}
	// 打开评分弹出层
	function displayScorePopup(){
		if(currentInfo.value.userScore){
			isScore.value=true
			score.value = currentInfo.value.userScore
		}
		scorePopup.value.open()
	}
	// 关闭评分弹出层
	function closeScorePopup(){
		scorePopup.value.close()
		score.value = 0
		isScore.value = false
	}
	// 提交评分
	async function submitScore(){
		console.log('评分了',score.value);
		uni.showLoading({
			title:'加载中...'
		})
		let {classid,_id:wallId} = currentInfo.value
		let res = await apiGetSetupScore({
			classid,
			wallId,
			userScore:score.value
		})
		uni.hideLoading()
		if(res.errCode===0){
			uni.showToast({
				title:'评分成功',
				icon:'none'
			})
			previewList.value[currentIndex.value].userScore = score.value
			uni.setStorageSync('storageList',previewList.value)
		}
		closeScorePopup()
	}
	// 是否展示遮罩层
	function onMask(){
		mask.value = !mask.value
	}
	// 返回上一页
	function goBack(){
		uni.navigateBack()
	}
	// 获取本地缓存
	const storageList = uni.getStorageSync('storageList') || []
	previewList.value = storageList.map(item=>{
		return{
			...item,
			picturl:item.smallPicurl.replace('_small.webp','.jpg')
		}
	})
	// 获取传过来的参数
	onLoad((e)=>{
		currentId.value = e.id
		currentIndex.value = previewList.value.findIndex(item => currentId.value===item._id)
		currentInfo.value = previewList.value[currentIndex.value]
		
		readImgsFun()
	})
	// 优化性能，仅加载当前和前后资源
	function readImgsFun(){
		readImgs.value.push(
			currentIndex.value<=0 ? previewList.value.length-1 : currentIndex.value-1,
			currentIndex.value,
			currentIndex.value>=previewList.value.length-1 ? 0:currentIndex.value+1
		)
		readImgs.value = [...new Set(readImgs.value)]
	}
	// 轮播发生变化时
	function swiperChange(e){
		currentIndex.value = e.detail.current
		currentInfo.value = previewList.value[currentIndex.value]
		readImgsFun()
	}
	
	// 下载图片
	async function downLoadImag(){
		// #ifdef H5
		uni.showModal({
			content:'请长按保存！',
			showCancel:false
		})
		// #endif
		// #ifndef H5
		try{
			uni.showLoading({
				title:'下载中...',
				mask:true
			})
			let {classid,_id:wallId} = currentInfo.value
			let res = await apiGetDownloadWall({
				classid,
				wallId
			})
			if(res.errMsg!=0) throw res
			uni.getImageInfo({
				src:currentInfo.value.picturl,
				success: (res) => {
					uni.saveImageToPhotosAlbum({
						filePath:res.path,
						success: (res) => {
							console.log(res);
						},
						fail: (err) => {
							if(err.errMsg=='saveImageToPhotosAlbum:fail cancel'){
								uni.showToast({
									title:'保存失败，请重新点击下载',
									icon:'none'
								})
								return
							}
							uni.showModal({
								title:'授权提示',
								content:'需要授权，才可以保存',
								success:(res)=> {
									if(res.comfirm){
										uni.openSetting({
											success: (setting) => {
												if(setting.authSetting['scope.writePhotoAlum']){
													uni.showToast({
														title:'获取授权成功',
														icon:'none'
													})
												}else{
													uni.showToast({
														title:'获取授权失败',
														icon:'none'
													})
												}
											}
										})
									}
								}
							})
						},
						complete: () => {
							uni.hideLoading()
						}
					})
				}
			})
		}catch(err){
				uni.hideLoading()
		}
		// #endif
	}
</script>

<style lang="scss">
.preview {
	width: 100%;
	height: 100vh;
	position: relative;
	swiper {
		width: 100%;
		height: 100%;
		image {
			width: 100%;
			height: 100%;
		}
	}
	.mask {
		.back {
			border-radius: 50%;
			background-color: rgba(0,0,0,0.5);
			position: absolute;
			left: 30rpx;
			top: 0;
			width: 38px;
			height: 38px;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.count {
			position: absolute;
			top: 10vh;
			left: 0;
			right: 0;
			margin: auto;
			padding: 8rpx 28rpx;
			background-color: rgba(0,0,0,0.3);
			backdrop-filter: burl(0,0,0,10rpx);
			width: fit-content;
			color: white;
			border-radius: 30rpx;
			font-size: 28rpx;
		}
		.time {
			width: fit-content;
			position: absolute;
			top: calc(10vh + 80rpx);
			color: white;
			left: 0;
			right: 0;
			margin: auto;
			font-size: 150rpx;
			font-weight: 150;
			text-shadow: 0 4rpx rgba(0,0,0,0.3);
		}
		.date {
			width: fit-content;
			position: absolute;
			top: calc(10vh + 280rpx);
			color: white;
			left: 0;
			right: 0;
			margin: auto;
			font-size: 40rpx;
			font-weight: 100;
			text-shadow: 0 4rpx rgba(0,0,0,0.3);
		}
		.footer {
			width: 65vw;
			height: 120rpx;
			background-color: rgba(255,255,255,0.7);
			position: absolute;
			bottom: 10vh;
			display: flex;
			justify-content: space-around;
			border-radius: 120rpx;
			position: absolute;
			left: 0;
			right: 0;
			margin: auto;
			padding: 6rpx 14rpx;
			.box {
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				padding: 4rpx 15rpx;
			}
		}
	}
	.infoPopup {
		background: white;
		border-radius: 30rpx 30rpx 0 0;
		padding: 30rpx;
		overflow: hidden;
		.header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			.title {
				font-size: 36rpx;
				color: #666;
			}
			.close {
				padding: 10rpx;
			}
		}
		scroll-view {
			max-height: 60vh;
			.content {
				.row {
					display: flex;
					padding: 20rpx 0;
					font-size: 32rpx;
					line-height: 1.7em;
					.label {
						color: #aaa;
						width: 140rpx;
						text-align: right;
						font-size: 30rpx;
					}
					.text {
						padding: 0 20rpx;
						color: #222;
					}
					.ratebox {
						display: flex;
						align-items: center;
						.score {
							padding-left: 10rpx;
							font-size: 30rpx;
						}
					}
					.tabs {
						display: flex;
						flex-wrap: wrap;
						.tab {
							border: 1px solid $brand-theme-color;
							color: $brand-theme-color;
							border-radius: 30rpx;
							font-size: 20rpx;
							padding: 0 10rpx;
							margin: 0 20rpx;
						}
					}
				}
			}
			
		}
	}
	.scorePopup {
		background: white;
		border-radius: 30rpx;
		padding: 30rpx;
		overflow: hidden;
		width: 70vw;
		.header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			.title {
				font-size: 36rpx;
				color: #666;
			}
			.close {
				padding: 10rpx;
			}
		}
		.content {
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 30rpx 0;
			.text {
				text-align: right;
			}
		}
		.footer {
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 30rpx;
		}
	}
}
</style>