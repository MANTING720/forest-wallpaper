	const SYSTEM_INFO = uni.getSystemInfoSync();
	export const getStatusHeight = ()=>SYSTEM_INFO.statusBarHeight || 15;
	export const getTitleBarHeight = ()=>{
		if(uni.getMenuButtonBoundingClientRect){
			let {top,height} = uni.getMenuButtonBoundingClientRect();
			return height + (top-getStatusHeight())*2
		}
		else{
			return 44
		}
	}
	export const navBarHeight = ()=> getStatusHeight()+getTitleBarHeight()