<script setup lang="ts">
import { ref } from 'vue'
import Demo from './components/Demo.vue'
import VModel from './components/VModel.vue'
const name = 'wangxing'
const name1 = ref('王鑫')
</script>

<template>
  <h1>这里是app的内容</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation {{ name }}是狗
  </p>
  <Demo />
  <VModel></VModel>
</template>

<style scoped></style>
