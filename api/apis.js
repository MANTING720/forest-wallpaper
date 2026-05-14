// 引入request
import {request} from '@/utils/request.js'
// 获取轮播图接口
export function apiGetBanner(){
	return request({url: '/homeBanner'})
	/* return uni.request({
		url: 'https://tea.qingnian8.com/api/bizhi/homeBanner',
		header: {
			'access-key': 'forest790'
		}
	}) */
}
// 获取每日推荐随机九张图片接口
export function apiGetRecommend(){
	return request({url: '/randomWall'})
}
// 获取公告列表接口
export function apiGetNotice(data={}){
	return request({
		url: '/wallNewsList',
		data
	})
}
// 获取专题精选接口
export function apiGetTopic(data={}){
	return request({
		url: '/classify',
		data
	})
}
// 获取分类列表接口
export function apiGetClassList(data={}){
	return request({
		url: '/wallList',
		data
	})
}
// 获取评分接口
export function apiGetSetupScore(data={}){
	return request({
		url: '/setupScore',
		data
	})
}
// 获取下载接口
export function apiGetDownloadWall(data={}){
	return request({
		url: '/downloadWall',
		data
	})
}

// 获取个人信息接口
export function apiGetUserInfo(data={}){
	return request({
		url: '/userInfo',
		data
	})
}
// 获取我的下载和评分接口
export function apiGetHistory(data={}){
	return request({
		url: '/userWallList',
		data
	})
}
// 获取公告详情api
export function apiGetNoticeDetail(data={}){
	return request({
		url: '/wallNewsDetail',
		data
	})
}
// 获取搜索网络接口
export function apiGetSearch(data={}){
	return request({
		url: '/searchWall',
		data
	})
}