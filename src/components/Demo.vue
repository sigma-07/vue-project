<template>
  <div class="demo">Demo组件</div>
  <div class="demo">
    <p>普通数据！:{{ name1 }}</p>
    <p>响应数据！:{{ name2 }}</p>
    <p>{{ name3.name }}-{{ name3.age }}</p>
    <p>{{ name4 }}</p>
    <p>{{ name }}{{ age }}</p>
    <!--双向数据绑定v-model-->
    <p><input type="text" v-model="name2" />{{ name2 }}</p>
    <!--单向数据绑定v-band-->
    <p><input type="text" v-band:placeholder="name2" />{{ name2 }}</p>
    <p><input type="text" :placeholder="name" />{{ name2 }}</p>
    <button v-on:click="showInfo">点击我</button>
    <button @click="showInfo2">点击我2</button>
    <ul>
      <!-- v-for = 循环造元素（列表专用）
v-if = 有条件才造元素（销毁重建）
v-show = 元素一直都在，只是藏起来（CSS 隐藏）
核心区分：v-if 删 DOM，v-show 藏 DOM -->
      <li v-for="(item, index) in myList" :key="index">内容如下：{{ index + 1 }}-{{ item }}</li>
      <!-- 专门用来循环遍历数组 / 对象 / 数字，批量渲染 DOM 元素（比如列表、卡片、表格行）。 -->
    </ul>
    <div v-if="isShow">我满足条件才会出现</div>
    <div v-else>不满足条件显示我</div>
    作用
    <!-- 根据条件决定是否渲染 DOM 元素，真渲染，假不渲染。
核心逻辑
条件为 true：创建并显示 DOM 元素
条件为 false：销毁并移除 DOM 元素（DOM 不存在于页面中）
支持搭配 v-else-if / v-else 实现多分支判断 -->
    <div v-show="isShow">我一直都在，只是藏起来了</div>
    <!-- 作用
根据条件控制元素的显示 / 隐藏，DOM 始终存在。
核心逻辑
条件为 true：display: block 显示
条件为 false：display: none 隐藏
DOM 元素一直存在于页面中，只是看不见 -->
  </div>
  <div>
    <button @click="on">显示/隐藏</button>
    <div v-if="isShow">v-if</div>
    <div v-show="isShow">v-show</div>
  </div>
</template>
<style>
.demo {
  color: #000;
  font-size: 15px;
}
</style>
<script lang="ts" setup>
import { reactive, ref, toRef, toRefs } from 'vue'
//ref 把所有的数据变成响应式数据
//reactive 把对象或数组变成
// 普通数据
let name1 = '王星'
name1 = '王鑫'
//响应数据
const name2 = ref('王星')
name2.value = '王鑫'
const name3 = reactive({
  name: '王星',
  age: 80,
})
//toRef把对象的某个属性变成响应式数据
const name4 = toRef(name3, 'name')
//把某一个对象里面的某一个属性变成响应形式
const { name, age } = toRefs(name3)
function showInfo() {
  console.log('点击我')
}
const showInfo2 = () => {
  alert('点击我2')
} //箭头函数
const isShow = ref(true)
const on = () => {
  isShow.value = !isShow.value
}
const myList = reactive(['张三', '李四', '王五'])
</script>
<!-- 1. 基本用法
vue -->
<!-- 完整写法 -->
<!-- <button v-on:click="handleClick">点击</button>
<!-- 简写（常用） -->
<!-- <button @click="handleClick">点击</button> -->
<!-- 2. 常用事件
@click 点击
@input 输入
@change 改变
@submit 表单提交
@keyup.enter 回车
@mouseover / @mouseout 鼠标移入移出
3. 事件修饰符（高频考点）
.stop 阻止冒泡
.prevent 阻止默认行为
.once 只触发一次
.capture 捕获模式触发
.self 只有点击自身才触发
.native 给组件根元素绑定原生 DOM 事件
示例：
vue -->
<!-- 阻止跳转/提交 -->
<!-- <form @submit.prevent="submit"></form> -->

<!-- 阻止冒泡 -->
<!-- <div @click.stop="fn"></div> -->
