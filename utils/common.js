/**
 * 格式化时间差
 * @param {number|string} timestamp - 传入的时间戳（毫秒或秒）
 * @returns {string|null} 返回格式化后的时间字符串或null
 */
export function formatTimeDiff(timestamp) {
    // 转换为数字类型
    let time = Number(timestamp)
    
    // 判断时间戳是秒还是毫秒（如果是10位数则为秒，13位为毫秒）
    if (String(time).length === 10) {
        time = time * 1000
    }
    
    const now = Date.now()
    const diff = now - time // 时间差（毫秒）
    
    // 如果时间戳大于当前时间，返回null
    if (diff < 0) {
        return null
    }
    
    // 转换为分钟
    const minutes = Math.floor(diff / (1000 * 60))
    
    // 1分钟内（小于1分钟）
    if (minutes < 1) {
        return '1分钟内'
    }
    
    // 1小时内（小于60分钟）
    if (minutes < 60) {
        return `${minutes}分钟前`
    }
    
    // 转换为小时
    const hours = Math.floor(minutes / 60)
    
    // 1天内（小于24小时）
    if (hours < 24) {
        return `${hours}小时前`
    }
    
    // 转换为天数
    const days = Math.floor(hours / 24)
    
    // 1月内（小于30天）
    if (days < 30) {
        return `${days}天前`
    }
    
    // 转换为月数
    const months = Math.floor(days / 30)
    
    // 3月内（小于3个月）
    if (months < 3) {
        return `${months}月前`
    }
    
    // 超过3个月
    return null
}