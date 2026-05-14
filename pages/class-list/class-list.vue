<template>
	<view class="classList">
		<view class="loadingLayout" v-if="!classList.length &&!isNull">
			<uni-load-more status="loading"></uni-load-more>
		</view>
		<view class="container">
			<view class="item" v-for="item in classList" :key="item._id" @click="toPreview(item)">
				<image :src=item.smallPicurl mode="aspectFill"></image>
			</view>
		</view>
		<view class="loadingLayout" v-if="classList.length || isNull">
			<uni-load-more :status="isNull?'noMore':'loading'"></uni-load-more>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import { apiGetClassList, apiGetHistory } from '../../api/apis';
import {onLoad,onReachBottom} from '@dcloudio/uni-app'

	let classList = ref([])
	let queryParams = {
		pageSize:12,
		pageNum:1
	}
	let isNull = ref(false)
	onLoad((e)=>{
		let {id=null,name=null,type=null} = e
		if(type) queryParams.type=type
		if(id) queryParams.classid=id
		uni.setNavigationBarTitle({
			title:name
		})
		getClassList()//写在这里是因为setup比onLoad执行快
	})
	// 触底加载
	onReachBottom(()=>{
		if(isNull.value) return
		queryParams.pageNum++
		getClassList()
		
	})
	// 跳转预览页
	function toPreview(item){
		uni.navigateTo({
			url:`/pages/preview/preview?id=${item._id}`
		})
	}
	// 获取分类列表
	async function getClassList(){
		let res
		if(queryParams.type) res = await apiGetHistory(queryParams)
		if(queryParams.classid) res = await apiGetClassList(queryParams)
		classList.value =[...classList.value,...res.data] 
		if(queryParams.pageSize>res.data.length) isNull.value=true
		uni.setStorageSync('storageList',classList.value)
	}
	
</script>

<style lang="scss">
.classList {
	.container {
		padding: 5rpx;
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 5rpx;
		.item {
			height: 450rpx;
			image {
				width: 100%;
				height: 100%;
				display: block;
			}
			
		}
	}
}
</style>