<template>
	<view class="classifyLayout pagecolor">
		<!-- 导航栏 -->
		<custom-nav-bar>分类</custom-nav-bar>
		<view class="content">
			<topic-item v-for='item in classifyList' :key="item._id" :item="item">
				<navigator url="/pages/class-list/class-list"></navigator>
			</topic-item>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import {apiGetTopic} from '@/api/apis.js'

let classifyList = ref([])
// 获取分类列表
	async function getTopic(){
		let res = await apiGetTopic({pageSize:15})
		classifyList.value = res.data
	}
	getTopic()
</script>

<style lang="scss">
.classifyLayout {
	.content {
		padding: 0 30rpx;
		display: grid;
		gap: 15rpx;
		grid-template-columns: repeat(3,1fr);
	}
}
</style>