<template>
  <div>
    <input type="text" v-model.number="n1" />
    +<input type="text" v-model.number="n2" /> ={{ n1 + n2 }}
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const n1 = ref()
const n2 = ref()
</script>
