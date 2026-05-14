<template>
	<view class="detailLayout">
		<view class="title">
			<view class="tag" v-if="notice.select">
				<uni-tag inverted="true" text="置顶" type="error" />
			</view>
			<view class="font">
				{{notice.title}}
			</view>
		</view>
		<view class="info">
			<view class="item">
				{{notice.author}}
			</view>
			<view class="item">
				<uni-dateformat :date="notice.publish_date" format="yyyy-MM-dd hh:mm:ss"></uni-dateformat>
			</view>
		</view>
		<view class="content">
			<rich-text :nodes="notice.content"></rich-text>
		</view>
		<view class="count">
			阅读数量：{{notice.view_count}}
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		apiGetNoticeDetail
	} from '@/api/apis.js'
	import {
		onLoad
	} from '@dcloudio/uni-app'
	// 数据
	const notice = ref({})
	let noticeId
	onLoad((e) => {
		let {
			name = null
		} = e
		noticeId = e.id
		uni.setNavigationBarTitle({
			title: name
		})
		getNoticeDetail()
	})
	// 调用公告详情接口
	async function getNoticeDetail() {
		let res = await apiGetNoticeDetail({
			id: noticeId
		})
		notice.value = res.data
	}
</script>

<style lang="scss">
	.detailLayout {
		padding: 30rpx;

		.title {
			font-size: 40rpx;
			color: #111;
			line-height: 1.6em;
			padding-bottom: 30rpx;
			display: flex;

			.tag {
				transform: scale(0.8);
				transform-origin: left center;
				flex-shrink: 0;
			}

			.font {
				padding-left: 6rpx;
			}
		}

		.info {
			display: flex;
			align-items: center;
			color: #999;
			font-size: 28rpx;

			.item {
				padding-right: 20rpx;
			}
		}

		.content {
			padding: 50rpx 0;
		}

		.count {
			color: #999;
			font-size: 28rpx;
		}
	}
</style>