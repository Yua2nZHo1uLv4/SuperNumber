import { BigNum } from "./SuperNumber.js"
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
//使用实例:
//计算1^100,2^99,3^98...100^1各个数字的详细值
; (async () => {
    let i = 1
    for (i = 1; i <= 100; i++) {
        let a = new BigNum([1])
        let b = new BigNum([i])
        a.formatte()
        b.formatte()
        for (let j = 0; j < 100.9 - i;j++) {
            a.mul(b)
        }
        console.log(`${i}^${101-i}`,a.num.length,JSON.stringify(a.num))
    }
    while (true) {
        await sleep(1000)
    }
})()