function noErrAdd(a, b) {
    return (Math.floor(a + b))
}
/**
 * 超大数位的整数
 * 可精确到个位
 */
export class BigNum {
    /**
     * 数字
     */
    num;
    /**
     * 创建
     */
    constructor(n) {
        this.num = [...n]
    }
    /**
     * 格式化该数字
     */
    formatte() {
        let i = 0
        while (true) {//去除超过10的数字
            if (this.num[i] >= 10) {
                let a = this.num[i] - 0
                this.num[i] = a % 10
                let k = ++i
                if (k < this.num.length) {
                    this.num[k] = noErrAdd(this.num[k], Math.floor(a / 10))
                } else {
                    this.num.push(Math.floor(a / 10))
                }
                i--
            }
            i++
            if (i == this.num.length) {
                break
            }
        }
        while (true) {//去除首位的0
            let j = this.num.length
            j--
            if (this.num[j] != 0) {
                return
            }
            this.num.splice(j, 1)
        }
    }
    /**
     * 加法
     * @param {BigNum} another 另一个加数
     */
    add(another) {
        if (this.num.length > another.num.length) {
            for (let i = 0; i < this.num.length; i++) {
                if (i < another.num.length) {
                    this.num[i] = noErrAdd(this.num[i], another.num[i])
                }
            }
        } else {
            for (let i = 0; i < another.num.length; i++) {
                if (i < this.num.length) {
                    this.num[i] = noErrAdd(this.num[i], another.num[i])
                }else{
                    this.num.push(another.num[i])
                }
            }
        }
        this.formatte()
    }
    mul10(){
        this.num.splice(0,0,0)
    }
    /**
     * 乘法
     * 注意小的数字填到another可以提升速度
     * @param {BigNum} another 另一个乘数
     */
    mul(another){
        let r=new BigNum([0])
        let d=new BigNum([...this.num])
        for(let i=0;i<another.num.length;i++){
            for(let j=0;j<another.num[i];j++){
                r.add(d)
            }
            d.mul10()
        }
        this.num=[...r.num]
    }
}