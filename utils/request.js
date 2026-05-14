export function request(config={}){
	// 从对象中解构出需要的
	let {
		url,
		header={},
		data={}
	} = config
	// 配置全局地址
	const BASE_URL = 'https://tea.qingnian8.com/api/bizhi'
	url=BASE_URL+url
	header['access-key']='forest790'
	return new Promise((resolve,reject)=>{
		uni.request({
			url,
			data,
			header,
			success: (res) => {
				if(res.data.errCode===0){
					resolve(res.data)
				}else if(res.data.errCode===400){
					// 错误提示按钮
					uni.showModal({
						title:'错误标题',
						content:res.data.errMsg,
						showCancel:false //取消按钮关闭
					})
					reject(res.data)
				}else{
					uni.showToast({
						title:res.data.errMsg,
						icon:"none"
					})
					reject(res.data)
				}
			},
			fail: (err) => {
				reject(err)
			}
		})
	})
}